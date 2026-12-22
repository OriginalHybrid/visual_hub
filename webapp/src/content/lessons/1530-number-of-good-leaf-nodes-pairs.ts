import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** The example tree [1,2,3,null,4] as tree-widget nodes (nulls skipped). */
const TREE_NODES: TreeNodeSpec[] = [
  { label: "1" },
  { label: "2", parent: 0, side: "L" },
  { label: "3", parent: 0, side: "R" },
  { label: "4", parent: 1, side: "R" },
];

/** The example tree with per-node states (node order: 1, 2, 3, 4). */
const treeAt = (states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  TREE_NODES.map((node, i) => ({ ...node, state: states[i] }));

export const numberOfGoodLeafNodesPairs: Lesson = {
  question: 1530,
  statement:
    "Given the `root` of a binary tree and an integer `distance`, return the number of pairs of leaf nodes whose shortest path is at most `distance` edges long. Each pair of leaves counts once, and a leaf never pairs with itself.",
  example: {
    input: "root = [1,2,3,null,4], distance = 3",
    output: "1",
    explanation: "The only good pair is 4 and 3: the path 4 → 2 → 1 → 3 has 3 edges, and 3 ≤ 3.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "leaf-paths",
      name: "All leaf paths + shared prefix",
      tagline: "List every root-to-leaf path, then measure each pair using their longest shared prefix.",
      time: "O(L² · h)",
      space: "O(L · h)",
      pseudocode: [
        "from itertools import combinations",
        "paths = []                     # every root-to-leaf path",
        "walk(node, path):",
        "    if node is None: return",
        "    path = path + [node]",
        "    if node is a leaf: paths.append(path); return",
        "    walk(node.left, path); walk(node.right, path)",
        "walk(root, [])",
        "total = 0",
        "for a, b in combinations(paths, 2):",
        "    common = length of the shared prefix of a and b",
        "    if len(a) + len(b) - 2*common <= distance:",
        "        total += 1",
        "return total",
      ],
      code: `from itertools import combinations

def count_pairs(root, distance):
    paths = []

    def walk(node, path):
        if not node:
            return
        path = path + [node.val]
        if not node.left and not node.right:
            paths.append(path)
            return
        walk(node.left, path)
        walk(node.right, path)

    walk(root, [])
    total = 0
    for a, b in combinations(paths, 2):
        common = 0
        while common < min(len(a), len(b)) and a[common] == b[common]:
            common += 1
        if len(a) + len(b) - 2 * common <= distance:
            total += 1
    return total`,
      steps: [
        {
          title: "Walk down, collect leaf paths",
          body:
            "The path between two leaves climbs to their lowest common ancestor and descends again, so its length is `len(a) + len(b) - 2 * common`, where `common` is how many nodes the two root-to-leaf paths share.\n\nFirst job: collect every root-to-leaf path. `walk` carries the current path down and saves a snapshot at each leaf.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              caption: "root 1 · left child 2 · right child 3 · 4 hangs off 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1)", args: "path = []", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "paths", value: "[]" },
                { name: "distance", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Leaf 4: save [1, 2, 4]",
          body:
            "The walk reaches 4 through 1 → 2. Node 4 has no children, so `paths.append([1, 2, 4])` runs and this branch returns.\n\nThe saved path is the full route from the root - not just the edge to the parent.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 0: "visited", 1: "visited", 3: "active" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4)", args: "path = [1, 2]", state: "active" },
                { name: "walk(2)", args: "path = [1]", state: "waiting" },
                { name: "walk(1)", args: "path = []", state: "waiting" },
              ],
            },
            { kind: "array", label: "saved path", values: [1, 2, 4], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Leaf 3: save [1, 3]",
          body:
            "Back at the root, the right branch ends at leaf 3 - the second and last path is `[1, 3]`.\n\nNow `paths = [[1, 2, 4], [1, 3]]`, so the comparing can start.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 0: "visited", 2: "active", 3: "visited" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3)", args: "path = [1]", state: "active" },
                { name: "walk(1)", args: "path = []", state: "waiting" },
              ],
            },
            { kind: "array", label: "saved path", values: [1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "One pair to compare",
          body:
            "`combinations(paths, 2)` yields exactly one unordered pair: `a = [1, 2, 4]` and `b = [1, 3]`.\n\nFor each pair we look for the shared prefix - the part of the route both leaves travel together.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "array", label: "a", values: [1, 2, 4] },
            { kind: "array", label: "b", values: [1, 3] },
            { kind: "vars", items: [{ name: "pairs left", value: "1" }] },
          ],
        },
        {
          title: "Shared prefix: 1 node",
          body:
            "`a[0] == b[0] == 1`, so `common` becomes 1. Then `a[1] = 2` but `b[1] = 3` - the routes split right below the root, and the prefix stops.\n\n`common = 1` means the two leaves share exactly the root.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "array", label: "a", values: [1, 2, 4], states: { 0: "found", 1: "muted", 2: "muted" } },
            { kind: "array", label: "b", values: [1, 3], states: { 0: "found", 1: "muted" } },
            { kind: "vars", items: [{ name: "common", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Join the paths: 3 + 2",
          body:
            "Walking both paths down costs 3 edges on the left and 2 on the right: `3 + 2 = 5` edges in total.\n\nBut the shared part was walked twice - once going down to `a`, once going down to `b`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "array", label: "a", values: [1, 2, 4], states: { 0: "found", 1: "active", 2: "active" } },
            { kind: "array", label: "b", values: [1, 3], states: { 0: "found", 1: "active" } },
            { kind: "calc", label: "len(a) + len(b)", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Remove the overlap: 5 − 2 = 3",
          body:
            "The shared prefix has 1 node, so `2 * common = 2` edges are counted twice. `5 - 2 = 3` is the true shortest path 4 → 2 → 1 → 3.\n\n`3 <= distance = 3`, so the pair is good and `total` becomes 1.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              label: "distance between the leaves",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ distance 3 → good pair",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return total = 1",
          body:
            "No more pairs to check, so the answer is 1.\n\nThe cost: every leaf pair is compared over full paths - O(L² · h) for L leaves at depth up to h. The next approach stops carrying whole paths around.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 3: "visited" }),
            },
            { kind: "answer", label: "return", value: "1", sub: "one good pair: leaf 4 ↔ leaf 3" },
          ],
        },
      ],
    },
    {
      id: "postorder-depths",
      name: "Post-order leaf depths",
      tagline: "Each call returns how far its leaves are from it, and counts cross-subtree pairs on the way up.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "dfs(node):",
        "    if node is None: return []",
        "    if node is a leaf: return [0]",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    for dl in left, dr in right:",
        "        if dl + dr + 2 <= distance: total += 1",
        "    return [d + 1 for d in left + right]",
        "dfs(root)",
        "return total",
      ],
      code: `def count_pairs(root, distance):
    total = 0

    def dfs(node):
        nonlocal total
        if not node:
            return []
        if not node.left and not node.right:
            return [0]
        left = dfs(node.left)
        right = dfs(node.right)
        for dl in left:
            for dr in right:
                if dl + dr + 2 <= distance:
                    total += 1
        return [d + 1 for d in left + right]

    dfs(root)
    return total`,
      steps: [
        {
          title: "Depths bubble up",
          body:
            "Each `dfs` call returns a list: for every leaf below this node, how many edges away it is. A leaf returns `[0]` - zero edges to itself.\n\nWhen a node has leaves on both sides, a pair spanning the node has length `dl + dr + 2`: two edges to reach the children plus one arm inside each side. The node counts those pairs and passes the merged, shifted list upward.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              caption: "root 1 · left child 2 · right child 3 · 4 hangs off 2",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "distance", value: "3" }] },
          ],
        },
        {
          title: "Leaf 4 returns [0]",
          body:
            "`dfs(2)` first asks its left child - `None` - then its right child 4. Node 4 is a leaf, so it returns `[0]` immediately.\n\nThe call stack now holds three nested calls.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 0: "visited", 1: "visited", 3: "active" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", state: "active" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 2: no cross pairs",
          body:
            "Back in `dfs(2)`: `left = []` from the missing child and `right = [0]` from leaf 4. The double loop over `left` runs zero times - there is no leaf on the left to pair with.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 1: "active", 3: "visited" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[]" },
                { name: "right", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Node 2 returns [1]",
          body:
            "The list is shifted by one before returning: `[d + 1 for d in [] + [0]] = [1]`.\n\nOne leaf, one edge below node 2 - exactly what its parent needs to know.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 1: "active", 3: "visited" }) },
            { kind: "vars", items: [{ name: "dfs(2) returns", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "Leaf 3 returns [0]",
          body: "The root's right child is a leaf too: `dfs(3)` returns `[0]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 0: "visited", 2: "active", 3: "visited" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: left [1], right [0]",
          body:
            "`dfs(1)` now holds both results: `left = [1]` from node 2 and `right = [0]` from node 3.\n\nThe only cross pair is depth 1 on the left with depth 0 on the right.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active", 1: "visited", 2: "visited", 3: "visited" }),
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[1]" },
                { name: "right", value: "[0]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check the pair: 1 + 0 + 2",
          body:
            "`dl + dr + 2 = 1 + 0 + 2 = 3`: leaf 4 is 1 edge below node 2, leaf 3 is 0 edges below node 3, and the route adds 2 edges between nodes 2 and 3 through the root.\n\n`3 <= distance = 3`, so the pair counts.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0 + 2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ distance 3 → total += 1",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Root returns [2, 1]",
          body:
            "The root merges and shifts: `[d + 1 for d in [1] + [0]] = [2, 1]` - leaves 2 and 1 edges below the root.\n\nNothing above the root consumes it, but the counting is done.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active", 1: "visited", 2: "visited", 3: "visited" }),
            },
            { kind: "vars", items: [{ name: "dfs(1) returns", value: "[2, 1]", state: "found" }] },
          ],
        },
        {
          title: "Answer: 1",
          body:
            "Every pair of leaves is examined exactly once - at the node where their paths meet - so the cross products cost O(L²) overall. No path lists are stored, only the depth lists travelling up the recursion.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "counted at the lowest common ancestor of 4 and 3" },
          ],
        },
      ],
    },
    {
      id: "depth-buckets",
      name: "Depth buckets + running sums",
      tagline: "Keep only counts per depth (never deeper than distance) and grow the allowed radius with one running sum.",
      time: "O(n · distance)",
      space: "O(h · distance)",
      pseudocode: [
        "total = 0",
        "dfs(node):",
        "    if node is None: return [0] * distance",
        "    if node is a leaf: counts[0] = 1; return counts",
        "    left, right = dfs(node.left), dfs(node.right)",
        "    running = 0",
        "    for limit in 0 .. distance-2:",
        "        running += right[limit]          # right leaves within limit",
        "        total += running * left[distance - 2 - limit]",
        "    return [0] + [left[d] + right[d] for d in 0 .. distance-2]",
        "dfs(root)",
        "return total",
      ],
      code: `def count_pairs(root, distance):
    total = 0

    def dfs(node):
        nonlocal total
        if not node:
            return [0] * distance
        if not node.left and not node.right:
            counts = [0] * distance
            counts[0] = 1
            return counts
        left, right = dfs(node.left), dfs(node.right)
        running = 0
        for limit in range(distance - 1):
            running += right[limit]
            total += running * left[distance - 2 - limit]
        return [0] + [l + r for l, r in zip(left, right)][:-1]

    dfs(root)
    return total`,
      steps: [
        {
          title: "Counts instead of lists",
          body:
            "A leaf pair only matters if its path is at most `distance`. So a node never needs to remember leaves deeper than `distance - 1` edges - and since `distance` is small, a fixed-size array of counts per depth is enough.\n\n`counts[d]` = how many leaves sit exactly d edges below this node.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              caption: "root 1 · left child 2 · right child 3 · 4 hangs off 2",
            },
            {
              kind: "vars",
              items: [
                { name: "distance", value: "3" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Leaf 4 → [1, 0, 0]",
          body:
            "A leaf has exactly one leaf - itself - at depth 0: `counts[0] = 1`, the other buckets stay 0.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 1: "visited", 3: "active" }) },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", state: "active" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "0", value: "1", state: "new" },
                { key: "1", value: "0" },
                { key: "2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Node 2: combine left and right",
          body:
            "`left = [0, 0, 0]` (no left child) and `right = [1, 0, 0]` (leaf 4). For each radius `limit`, `running` adds one more right depth, and every left leaf at depth `distance - 2 - limit` can pair with all of them.\n\nlimit 0: running = 1, left[1] = 0 → +0. limit 1: running = 1, left[0] = 0 → +0.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "0" },
                { key: "2", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "0" },
                { key: "2", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "running", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Node 2 returns [0, 1, 0]",
          body:
            "Shift the merged counts up one: `[0] + [left[d] + right[d] ...][:-1]` = `[0, 1, 0]` - one leaf, one edge below node 2.\n\nThe last bucket is dropped: depth `distance - 1` could never reach a leaf outside this subtree.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "tree", label: "the tree", nodes: treeAt({ 1: "active", 3: "visited" }) },
            {
              kind: "hash",
              label: "dfs(2) returns",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Leaf 3 → [1, 0, 0]",
          body: "The root's right child is a leaf, so it returns the same single bucket as leaf 4.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "active", 3: "visited" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root, limit 0: 1 × 1 = 1 pair",
          body:
            "At the root `left = [0, 1, 0]` and `right = [1, 0, 0]`. limit 0: `running = right[0] = 1`, and `left[distance - 2 - 0] = left[1] = 1` → one leaf at depth 1 pairs with one leaf at depth 0.\n\n`1 × 1 = 1` pair so far.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "0" },
              ],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "0" },
                { key: "2", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdict: "match", verdictText: "1 pair" },
          ],
        },
        {
          title: "Root, limit 1: adds nothing",
          body:
            "`running` grows to `right[0] + right[1] = 1`, but now the left depth is `distance - 2 - 1 = 0` and `left[0] = 0`.\n\n`1 × 0 = 0` more pairs - total stays 1.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "adds nothing · total stays 1",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return total = 1",
          body:
            "Each node does O(distance) work when combining and keeps an array of size `distance`, so the whole tree costs O(n · distance) time. The answer is 1 - the same pair 4 ↔ 3.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(n · distance) time · O(h · distance) space" },
          ],
        },
      ],
    },
  ],
};
