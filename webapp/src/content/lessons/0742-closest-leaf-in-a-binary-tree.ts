import type { Lesson } from "../../lib/types";

export const closestLeafInABinaryTree: Lesson = {
  question: 742,
  statement:
    "Given the `root` of a binary tree where every value is unique and a target value `k`, return the value of the leaf nearest to the node whose value is `k`. Distance is the number of edges travelled, and the path may go up through parents as well as down through children. A leaf is a node with no children. If `k` itself is a leaf, the answer is `k`.",
  example: {
    input: "root = [1,3,2], k = 1",
    output: "2",
    explanation: "3 and 2 are both one edge from 1; 2 is the expected answer (either is accepted). For root = [1], k = 1 the answer is 1.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "every-leaf",
      name: "Every leaf, measure the path",
      tagline: "List all leaves, climb from each leaf and from k to the root, keep the closest.",
      time: "O(n · h)",
      space: "O(n)",
      pseudocode: [
        "collect every node with its parent",
        "record the distance from k up to the root in from_k",
        "best = (infinity, -1)",
        "for every leaf:",
        "    climb from the leaf until a node in from_k is met",
        "    best = min(best, (edges climbed + from_k[node], leaf value))",
        "return the value of the best leaf",
      ],
      code: `def find_closest_leaf(root, k):
    parent, nodes = {root: None}, [root]
    for node in nodes:
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                nodes.append(child)

    start = next(n for n in nodes if n.val == k)
    from_k, d = {}, 0
    while start:
        from_k[start] = d
        start, d = parent[start], d + 1

    best = (float('inf'), -1)
    for leaf in nodes:
        if leaf.left or leaf.right:
            continue
        d, node = 0, leaf
        while node not in from_k:
            node, d = parent[node], d + 1
        best = min(best, (d + from_k[node], leaf.val))
    return best[1]`,
      steps: [
        {
          title: "Every node and its parent",
          body:
            "Without parent links a tree can only be walked downward - but the nearest leaf may sit above `k`. One BFS collects every node and records who its parent is.\n\nThe list `nodes` doubles as the BFS queue: `for node in nodes` keeps appending children while iterating.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Distances from k up to the root",
          body:
            "Starting at the node whose value is `k`, climb parent by parent and record the distance: `from_k = {1: 0}` here, because `k = 1` is the root. `d` counts the edges climbed.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "hash", label: "from_k", entries: [{ key: "1", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "d", value: "0" }] },
          ],
        },
        {
          title: "Leaf 3: climb to 1",
          body:
            "For each leaf, climb until the path hits a node already in `from_k` - that node is the meeting point. Leaf 3 climbs one edge to 1: `d = 1`, and `from_k[1] = 0`.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "leaf", index: 1 }],
            },
            { kind: "hash", label: "parent", entries: [{ key: "3", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "d (climbed)", value: "1" }] },
          ],
        },
        {
          title: "Leaf 3: 1 + 0 = 1",
          body:
            "Distance = edges climbed + recorded distance to k: `1 + 0 = 1`. The tuple `(distance, value)` is compared with `best`, which starts at infinity.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdictText: "climbed + from_k[1]" },
            { kind: "vars", items: [{ name: "best", value: "(1, 3)", state: "new" }] },
          ],
        },
        {
          title: "Leaf 2: also 1 - tie",
          body:
            "Leaf 2 climbs to 1 as well: another distance 1. `min((1, 3), (1, 2)) = (1, 2)` - a tuple compares distance first, then value, so the tie goes to 2, the expected output.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "visited", 2: "found" },
              pointers: [{ name: "leaf", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdictText: "same distance as leaf 3" },
            { kind: "vars", items: [{ name: "best", value: "(1, 2)", state: "found" }] },
          ],
        },
        {
          title: "Single node: k is already a leaf",
          body:
            "For `root = [1], k = 1`: `from_k = {1: 0}` and the only leaf is 1. The climb loop never runs - `d + from_k[1] = 0 + 0 = 0` - so `best = (0, 1)`.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1],
              indexLabels: ["root"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "from_k", entries: [{ key: "1", value: "0", state: "found" }] },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdict: "match", verdictText: "k is the leaf" },
          ],
        },
        {
          title: "Return 2",
          body: "Every leaf was measured; `best[1] = 2` is returned.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n · h) time · O(n) space" }],
        },
      ],
    },
    {
      id: "ancestors-and-subtrees",
      name: "Ancestors + subtrees",
      tagline: "Find the closest leaf below k, then climb the ancestors and look into each sibling subtree.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "path = nodes from the root down to k",
        "closest(node) = (distance, value) of the nearest leaf below node",
        "best = closest(k)",
        "for each ancestor index i of k, from the parent upward:",
        "    sibling = the child of path[i] that is not on the path",
        "    d, v = closest(sibling)",
        "    best = min(best, (distance k→path[i] + 1 + d, v))",
        "return best value",
      ],
      code: `def find_closest_leaf(root, k):
    def path_to(node):
        if not node:
            return []
        if node.val == k:
            return [node]
        down = path_to(node.left) or path_to(node.right)
        return [node] + down if down else []

    path = path_to(root)

    def closest(node):
        if not node:
            return float('inf'), -1
        if not node.left and not node.right:
            return 0, node.val
        return min((d + 1, v) for d, v in (closest(node.left), closest(node.right)))

    best = closest(path[-1])
    for i in range(len(path) - 2, -1, -1):
        sibling = path[i].left if path[i + 1] is path[i].right else path[i].right
        d, v = closest(sibling)
        best = min(best, (len(path) - i + d, v))
    return best[1]`,
      steps: [
        {
          title: "Path from the root to k",
          body:
            "`path_to` returns the nodes from the root down to the node whose value is `k`: here `[1, 2]`.\n\nWhy this tree? The lesson example `[1, 3, 2]` has `k` at the root, so nothing is above it. This deeper tree shows what the climb is for.",
          pseudoLine: 1,
          codeLine: 10,
          note: {
            kind: "notice",
            title: "Why trace a deeper tree",
            text: "root = [1,2,3,4,null,null,null,5,null,6], k = 2 - the nearest leaf is above k, which the tiny example cannot show. LeetCode's expected answer here is 3.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 0: "active", 1: "active", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
              caption: "path = [1, 2]",
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "path", value: "1 → 2" }] },
          ],
        },
        {
          title: "Closest leaf below 2",
          body:
            "From 2 the only branch is 4 → 5 → 6, so the nearest leaf under 2 is 6 at distance 3: `closest(6) = 0`, `closest(5) = 1`, `closest(4) = 2`, `closest(2) = 3`.\n\n`closest` returns `(distance, value)` and `min` keeps the nearest of the two children.",
          pseudoLine: 2,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 1: "active", 3: "visited", 7: "visited", 9: "found", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
              caption: "2 → 4 → 5 → 6: the only way down",
            },
            {
              kind: "hash",
              label: "closest(node)",
              entries: [
                { key: "6", value: "(0, 6)", state: "new" },
                { key: "5", value: "(1, 6)" },
                { key: "4", value: "(2, 6)" },
                { key: "2", value: "(3, 6)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = (3, 6) for now",
          body: "That is the current best: leaf 6, three edges down.",
          pseudoLine: 3,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 9: "found", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "(3, 6)" }] },
          ],
        },
        {
          title: "Climb to the parent 1",
          body:
            "The loop visits every ancestor: for `i = 0` the ancestor is 1, which is `len(path) - 1 - i = 1` edge from k.",
          pseudoLine: 4,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 0: "active", 1: "visited", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "distance k→1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The sibling is 3",
          body:
            "The child of 1 on the path is 2, so the other child is 3. Its subtree is the only place above k where a closer leaf can hide.",
          pseudoLine: 5,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 0: "active", 1: "visited", 2: "compare", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
            },
            { kind: "vars", items: [{ name: "sibling", value: "3" }] },
          ],
        },
        {
          title: "closest(3) = (0, 3)",
          body: "3 has no children, so it is itself a leaf: distance 0.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 2: "found", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
            },
            { kind: "vars", items: [{ name: "closest(3)", value: "(0, 3)" }] },
          ],
        },
        {
          title: "Candidate 1 + 1 + 0 = 2 wins",
          body:
            "Distance k→1 = 1, 1→3 = 1, 3→leaf = 0: candidate 2. `min((3, 6), (2, 3)) = (2, 3)` - the leaf above is nearer, even though it sits on the other side of the root.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, "null", "null", "null", 5, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LLR", "LLLL"],
              states: { 3: "muted", 9: "muted", 2: "found", 4: "muted", 5: "muted", 6: "muted", 8: "muted" },
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "0", result: "2", verdictText: "2 < 3 → new best" },
            { kind: "vars", items: [{ name: "best", value: "(2, 3)", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "No ancestors are left, so `best[1] = 3` is returned. It beats the downward-only answer 6 - which is exactly why a subtree-only search is not enough.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
    {
      id: "graph-bfs",
      name: "Tree → graph, BFS",
      tagline: "Give every edge both directions, then breadth-first search from k - the first leaf reached is the nearest.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "walk the tree: for every parent-child edge add both directions to graph",
        "a node is a leaf if it has no children - collect its value",
        "queue = [k], seen = {k}",
        "while queue:",
        "    value = pop the front",
        "    if value is a leaf: return value      # BFS → the first leaf popped is the nearest",
        "    for each unvisited neighbor: mark it and push it",
      ],
      code: `from collections import defaultdict, deque

def find_closest_leaf(root, k):
    graph, leaves = defaultdict(list), set()
    stack = [root]
    while stack:
        node = stack.pop()
        if not node.left and not node.right:
            leaves.add(node.val)
        for child in (node.right, node.left):
            if child:
                graph[node.val].append(child.val)
                graph[child.val].append(node.val)
                stack.append(child)

    queue, seen = deque([k]), {k}
    while queue:
        value = queue.popleft()
        if value in leaves:
            return value
        for neighbor in graph[value]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append(neighbor)`,
      steps: [
        {
          title: "Tree → undirected graph",
          body:
            "Parents and children become equal neighbors: each edge is stored in both directions. Leaves are collected separately.\n\nThe example tree gives `1 ↔ 2`, `1 ↔ 3` and leaves `{2, 3}`. The order of neighbors does not matter - 2 and 3 tie at distance 1.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, 2],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "2, 3", state: "new" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "leaves",
              entries: [
                { key: "2", value: "leaf" },
                { key: "3", value: "leaf" },
              ],
            },
          ],
        },
        {
          title: "Start BFS at k = 1",
          body:
            "Distance 0: the queue holds only 1, and `seen` makes sure no node is ever visited twice.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["1"],
              pointers: [{ name: "front", index: 0 }],
              caption: "FIFO: popleft takes the oldest entry",
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Pop 1: is it a leaf?",
          body:
            "`leaves = {2, 3}` and `1 in leaves` is False - 1 has children, so keep walking. Nothing has been enqueued yet.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            { kind: "hash", label: "leaves", entries: [{ key: "2", value: "leaf" }, { key: "3", value: "leaf" }] },
            {
              kind: "vars",
              items: [
                { name: "value", value: "1" },
                { name: "1 in leaves", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push the neighbors 2 and 3",
          body:
            "Both are unvisited, so they enter the queue at distance 1. They tie as nearest leaves and LeetCode accepts either - the expected output is 2, so 2 sits at the front.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["2", "3"],
              pointers: [{ name: "front", index: 0 }],
              states: { 0: "active", 1: "compare" },
              caption: "distance 1 for both",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 not in seen", value: "True" },
                { name: "3 not in seen", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: it is a leaf → return 2",
          body:
            "`2 in leaves` is True. BFS pops in distance order, so the first leaf popped is guaranteed nearest - 3 never has to be looked at.\n\nIf the tree were just `[1]`, the root itself would be a leaf and BFS would return it at distance 0.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "queue (left over)",
              values: ["3"],
              states: { 0: "muted" },
              caption: "never popped",
            },
            {
              kind: "hash",
              label: "leaves",
              entries: [
                { key: "2", value: "leaf", state: "found" },
                { key: "3", value: "leaf" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
