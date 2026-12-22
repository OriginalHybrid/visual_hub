import type { Lesson } from "../../lib/types";

const EDGES = [
  [1, 2],
  [1, 3],
  [1, 7],
  [2, 4],
  [2, 6],
  [3, 5],
];

export const frogPositionAfterTSeconds: Lesson = {
  question: 1377,
  statement:
    "An undirected tree has `n` vertices numbered `1..n`, and a frog starts at vertex 1 at second 0. Every second it jumps to one of its unvisited neighbours, chosen uniformly at random, or stays put if there is none. `edges[i] = [a, b]` is an edge of the tree. Return the probability that the frog is at `target` after exactly `t` seconds.",
  example: {
    input: "n = 7, edges = [[1,2],[1,3],[1,7],[2,4],[2,6],[3,5]], t = 2, target = 4",
    output: "0.16667",
    explanation: "The only way to 4 is 1 → 2 → 4: P = 1/3 (pick 2) · 1/2 (pick 4) = 1/6.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Graph", "Probability"],
  approaches: [
    {
      id: "level-simulation",
      name: "Level-by-level simulation",
      tagline: "Keep every possible position with its probability and spread the mass one second at a time.",
      time: "O(n + t · leaves)",
      space: "O(n)",
      pseudocode: [
        "tree = adjacency lists from edges",
        "level = [(1, 0, 1.0)]      # node, parent, probability",
        "repeat t times:",
        "    nxt = []",
        "    for node, parent, p in level:",
        "        kids = neighbours except parent",
        "        if kids is empty:",
        "            nxt.append((node, parent, p))    # frog stays",
        "        for c in kids:",
        "            nxt.append((c, node, p / len(kids)))",
        "    level = nxt",
        "return sum of p for entries whose node == target",
      ],
      code: `def frog_position(n, edges, t, target):
    tree = [[] for _ in range(n + 1)]
    for u, v in edges:
        tree[u].append(v)
        tree[v].append(u)

    level = [(1, 0, 1.0)]        # node, parent, probability
    for _ in range(t):
        nxt = []
        for node, parent, p in level:
            kids = [c for c in tree[node] if c != parent]
            if not kids:
                nxt.append((node, parent, p))   # stuck: stay
            for c in kids:
                nxt.append((c, node, p / len(kids)))
        level = nxt
    return sum(p for node, _, p in level if node == target)`,
      steps: [
        {
          title: "The frog starts at 1",
          body:
            "In a tree the frog can never come back: after moving from `parent` to `node`, the only visited neighbour is `parent`. So one entry is a triple `(node, parent, probability)`.\n\n`level` begins with the frog at 1 with probability 1.0.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "edges", rows: EDGES, caption: "6 edges over 7 vertices - a tree" },
            { kind: "vars", items: [{ name: "level", value: "[(1, 0, 1.0)]" }] },
          ],
        },
        {
          title: "Second 1: vertex 1 has 3 options",
          body: "Neighbours of 1 are 2, 3 and 7; the parent 0 is not among them, so `kids = [2, 3, 7]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "1", value: "→ 2, 3, 7", state: "active" },
                { key: "2", value: "→ 4, 6" },
                { key: "3", value: "→ 5" },
              ],
            },
          ],
        },
        {
          title: "Each choice: 1.0 ÷ 3 = 1/3",
          body:
            "The frog picks uniformly, so every child receives `p / len(kids) = 1.0 / 3 = 1/3`.\n\nThree children → three entries pushed into `nxt`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1.0", op: "÷", right: "3", result: "1/3" },
            { kind: "vars", items: [{ name: "nxt", value: "[(2,1,1/3), (3,1,1/3), (7,1,1/3)]", state: "new" }] },
          ],
        },
        {
          title: "level = nxt after second 1",
          body: "The old level is replaced, and the second and last second begins with three possible positions.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "level", value: "[(2,1,1/3), (3,1,1/3), (7,1,1/3)]" },
                { name: "seconds left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second 2: vertex 2 splits in two",
          body: "Take `(2, 1, 1/3)`: neighbours of 2 are 1, 4 and 6; dropping the parent 1 leaves `kids = [4, 6]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "→ 4, 6", state: "active" },
                { key: "3", value: "→ 5" },
                { key: "7", value: "leaf" },
              ],
            },
          ],
        },
        {
          title: "1/3 ÷ 2 = 1/6 each",
          body: "Both children of 2 share the probability equally: `1/3 ÷ 2 = 1/6`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1/3", op: "÷", right: "2", result: "1/6" },
            { kind: "vars", items: [{ name: "nxt", value: "[(4,2,1/6), (6,2,1/6)]", state: "new" }] },
          ],
        },
        {
          title: "Vertex 3 passes 1/3 to 5",
          body: "`(3, 1, 1/3)` has a single child, 5, so the whole probability moves down: `1/3 ÷ 1 = 1/3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1/3", op: "÷", right: "1", result: "1/3" },
            { kind: "hash", label: "tree", entries: [{ key: "3", value: "→ 5", state: "active" }] },
          ],
        },
        {
          title: "Vertex 7 is a leaf → it stays",
          body:
            "`(7, 1, 1/3)` has no children, so the frog has nowhere to jump and keeps the same position with the same probability: `nxt.append((7, 1, 1/3))`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "tree", entries: [{ key: "7", value: "leaf", state: "muted" }] },
            { kind: "vars", items: [{ name: "stuck", value: "7 keeps 1/3", state: "muted" }] },
          ],
        },
        {
          title: "After t = 2: where can it be?",
          body:
            "`level = [(4,2,1/6), (6,2,1/6), (5,3,1/3), (7,1,1/3)]`. The probabilities sum to `1/6 + 1/6 + 1/3 + 1/3 = 1` - none was lost.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              label: "level",
              items: [
                { name: "P(4)", value: "1/6", state: "found" },
                { name: "P(6)", value: "1/6" },
                { name: "P(5)", value: "1/3" },
                { name: "P(7)", value: "1/3" },
              ],
            },
          ],
        },
        {
          title: "Return P(4) = 1/6",
          body:
            "Sum the probabilities of entries whose node is the target: only `(4, 2, 1/6)` qualifies.\n\nIf `t` were larger than 2 the frog would be stuck at 4 and the answer would still be 1/6.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "1/6", sub: "≈ 0.16667" }],
        },
      ],
    },
    {
      id: "dfs-pruning",
      name: "DFS with pruning",
      tagline: "Recurse with the path probability; settle the target the moment it is reached and skip everything else.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "tree = adjacency lists from edges",
        "def dfs(node, parent, left, prob):",
        "    kids = neighbours except parent",
        "    if left == 0 or kids is empty:",
        "        return prob if node == target else 0.0",
        "    if node == target:",
        "        return 0.0        # the frog would leave",
        "    return sum(dfs(c, node, left - 1, prob / len(kids)) for c in kids)",
        "return dfs(1, 0, t, 1.0)",
      ],
      code: `def frog_position(n, edges, t, target):
    tree = [[] for _ in range(n + 1)]
    for u, v in edges:
        tree[u].append(v)
        tree[v].append(u)

    def dfs(node, parent, left, prob):
        kids = [c for c in tree[node] if c != parent]
        if left == 0 or not kids:
            return prob if node == target else 0.0
        if node == target:
            return 0.0
        return sum(dfs(c, node, left - 1, prob / len(kids)) for c in kids)

    return dfs(1, 0, t, 1.0)`,
      steps: [
        {
          title: "Build the adjacency lists",
          body: "Each edge is stored in both directions, so `tree[node]` lists all neighbours - parent included.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "edges", rows: EDGES },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "1", value: "→ 2, 3, 7", state: "new" },
                { key: "2", value: "→ 1, 4, 6" },
                { key: "3", value: "→ 1, 5" },
              ],
            },
          ],
        },
        {
          title: "Call dfs(1, 0, 2, 1.0)",
          body:
            "`dfs(node, parent, left, prob)`: where we are, where we came from, seconds left, and the probability of having followed this path.\n\nEach branch returns its share of the probability mass that ends at the target.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "parent 0 · left 2 · p 1.0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(1): kids = [2, 3, 7]",
          body: "Neighbours of 1 minus the parent 0 - three choices, exactly like the simulation.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [{ kind: "hash", label: "tree", entries: [{ key: "1", value: "→ 2, 3, 7", state: "active" }] }],
        },
        {
          title: "Branch: each child gets 1.0 ÷ 3",
          body:
            "`left = 2 > 0` and 1 is not the target, so every child is called with `prob / len(kids) = 1.0 / 3 = 1/3` and one second less.\n\nFirst: `dfs(2, 1, 1, 1/3)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1.0", op: "÷", right: "3", result: "1/3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "parent 1 · left 1 · p 1/3", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): kids = [4, 6]",
          body: "Neighbours 1, 4 and 6 minus the parent 1 leaves two children.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [{ kind: "hash", label: "tree", entries: [{ key: "2", value: "→ 4, 6", state: "active" }] }],
        },
        {
          title: "1/3 ÷ 2 = 1/6 per child",
          body: "Both children of 2 are called with `1/3 ÷ 2 = 1/6`. First: `dfs(4, 2, 0, 1/6)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1/3", op: "÷", right: "2", result: "1/6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "parent 2 · left 0 · p 1/6", state: "active" },
                { name: "dfs(2)", args: "waiting", state: "waiting" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): left = 0 → return 1/6",
          body:
            "No time is left, so the frog must be exactly here. `node == target` is true, so the branch returns its `prob`: 1/6.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "left 0 · 4 == target → 1/6", state: "returning" },
                { name: "dfs(2)", args: "waiting", state: "waiting" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1/6", state: "found" }] },
          ],
        },
        {
          title: "dfs(6): left = 0, not target → 0.0",
          body: "Same check, opposite answer: `node == target` is false for 6, so this branch contributes 0.0.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "left 0 · 6 != target → 0.0", state: "returning" },
                { name: "dfs(2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "0.0", state: "muted" }] },
          ],
        },
        {
          title: "dfs(2) returns 1/6 + 0 = 1/6",
          body: "The generator adds the values returned by both children: `1/6 + 0 = 1/6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "→ returns 1/6", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1/6", op: "+", right: "0", result: "1/6" },
          ],
        },
        {
          title: "dfs(3) and dfs(7) contribute 0",
          body:
            "`dfs(3)` goes to 5 with left 0 - not the target - and returns 0. `dfs(7)` is a leaf reached with left 1, so it also returns 0 because 7 is not the target.\n\n`1/6 + 0 + 0 = 1/6`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "leaf · 7 != target → 0.0", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1) returns 1/6",
          body:
            "The root sums `1/6 + 0 + 0`, so the probability that the frog is at 4 after 2 seconds is 1/6 ≈ 0.16667.\n\nA branch is abandoned as soon as the target is settled - in the worst case the DFS still visits every node, `O(n)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "1/6", sub: "≈ 0.16667" }],
        },
      ],
    },
    {
      id: "path-product",
      name: "Path product",
      tagline: "The frog can only reach the target along one path - multiply 1/children at each step and check the timing.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "tree = adjacency lists from edges",
        "parent, depth = [0] * (n + 1), [0] * (n + 1)",
        "stack = [1]",
        "while stack:",
        "    node = stack.pop()",
        "    for c in tree[node]:",
        "        if c != parent[node]:",
        "            parent[c], depth[c] = node, depth[node] + 1",
        "            stack.append(c)",
        "kids = len(tree[target]) - (target != 1)",
        "if depth[target] > t or (depth[target] < t and kids > 0):",
        "    return 0.0",
        "prob, node = 1.0, target",
        "while node != 1:",
        "    node = parent[node]",
        "    prob /= len(tree[node]) - (node != 1)",
        "return prob",
      ],
      code: `def frog_position(n, edges, t, target):
    tree = [[] for _ in range(n + 1)]
    for u, v in edges:
        tree[u].append(v)
        tree[v].append(u)

    parent, depth, stack = [0] * (n + 1), [0] * (n + 1), [1]
    while stack:
        node = stack.pop()
        for c in tree[node]:
            if c != parent[node]:
                parent[c], depth[c] = node, depth[node] + 1
                stack.append(c)

    kids = len(tree[target]) - (target != 1)
    if depth[target] > t or (depth[target] < t and kids > 0):
        return 0.0
    prob, node = 1.0, target
    while node != 1:
        node = parent[node]
        prob /= len(tree[node]) - (node != 1)
    return prob`,
      steps: [
        {
          title: "Initialise parent, depth and stack",
          body:
            "Instead of carrying probabilities, root the tree once. `parent[v]` and `depth[v]` are filled by a DFS starting at vertex 1.\n\nIndex 0 is a sentinel: vertex 0 does not exist.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "index = vertex · value = parent (all unknown so far)",
            },
            { kind: "vars", items: [{ name: "stack", value: "[1]" }] },
          ],
        },
        {
          title: "DFS fills parent and depth",
          body:
            "From 1 the DFS reaches 2, 3 and 7 at depth 1; from 3 it reaches 5 at depth 2; from 2 it reaches 4 and 6 at depth 2.\n\nEvery vertex has exactly one parent because the graph is a tree.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 1, 1, 2, 3, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "active" },
              caption: "parent[4] = 2",
            },
            {
              kind: "array",
              label: "depth",
              values: [0, 0, 1, 1, 2, 2, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "found" },
              caption: "depth[4] = 2 edges below the root",
            },
          ],
        },
        {
          title: "Timing gate: depth[4] = 2, kids = 0",
          body:
            "The frog needs one second per edge, so 4 is reachable only at t = 2: `2 > 2` is false. The second test `2 < 2 and kids > 0` is false as well, because kids = `len(tree[4]) − 1 = 1 − 1 = 0`.\n\nHad t been 1 the answer would be 0. Had t been 20, `d < t` would be true - but 4 is a leaf, so the frog would be stuck there and the probability would still be 1/6.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "depth[target] > t", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "kids", value: "len(tree[4]) − 1 = 0" },
                { name: "depth[4] < t", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Walk up 4 → 2: divide by 2",
          body:
            "The last jump was 2 → 4. Vertex 2 has 2 children (4 and 6), so the frog chose 4 with probability 1/2: `prob = 1.0 / 2 = 1/2`.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "tree", entries: [{ key: "2", value: "→ 4, 6", state: "active" }] },
            { kind: "calc", left: "1.0", op: "÷", right: "2", result: "1/2" },
          ],
        },
        {
          title: "Walk up 2 → 1: divide by 3",
          body:
            "The previous jump was 1 → 2, and the root has 3 children (2, 3, 7): that choice had probability 1/3.\n\n`prob = 1/2 ÷ 3 = 1/6`.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "tree", entries: [{ key: "1", value: "→ 2, 3, 7", state: "active" }] },
            { kind: "calc", left: "1/2", op: "÷", right: "3", result: "1/6" },
          ],
        },
        {
          title: "node = 1 → return 1/6",
          body:
            "The walk stops at the root - there is no jump above it. The probability is the product of `1/children` along the unique path: `(1/3) · (1/2) = 1/6 ≈ 0.16667`.\n\nFor the second official example (t = 1, target = 7) the same formula gives `1/3`, because 7 is a leaf and the frog is stuck there after its single jump.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "1/6", sub: "≈ 0.16667" }],
        },
      ],
    },
  ],
};
