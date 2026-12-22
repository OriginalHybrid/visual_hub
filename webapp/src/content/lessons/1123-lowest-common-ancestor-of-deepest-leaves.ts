import type { Lesson } from "../../lib/types";

export const lcaOfDeepestLeaves: Lesson = {
  question: 1123,
  statement:
    "Given the `root` of a binary tree, return the lowest common ancestor of all of its deepest leaves. A leaf is a node with no children, and the lowest common ancestor (LCA) of a set of nodes is the deepest node whose subtree contains every one of them.",
  example: {
    input: "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4]",
    output: "[2, 7, 4]",
    explanation:
      "The deepest leaves are 7 and 4. Their lowest common ancestor is node 2, whose subtree serializes to [2, 7, 4].",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-paths",
      name: "Collect leaf paths",
      tagline: "Record the root-to-leaf path of every leaf, keep the deepest ones, and intersect them.",
      time: "O(n·h)",
      space: "O(n·h)",
      pseudocode: [
        "leaves = []                  # (level, path) for every leaf",
        "walk(node, path):",
        "    if node is None: return",
        "    path = path + [node]",
        "    if node is a leaf: leaves.append((len(path), path))",
        "    walk(node.left, path); walk(node.right, path)",
        "walk(root, [])",
        "deepest = max level among leaves",
        "common = path of the first deepest leaf",
        "for each deepest path p:",
        "    common = longest common prefix(common, p)",
        "return common[-1]",
      ],
      code: `def lca_deepest_leaves(root):
    leaves = []                                  # (level, path) per leaf
    def walk(node, path):
        if node is None:
            return
        path = path + [node]
        if not node.left and not node.right:
            leaves.append((len(path), path))
        walk(node.left, path)
        walk(node.right, path)
    walk(root, [])
    deepest = max(d for d, _ in leaves)
    common = next(p for d, p in leaves if d == deepest)
    for d, p in leaves:
        if d == deepest:
            i = 0
            while i < len(common) and common[i] is p[i]:
                i += 1
            common = common[:i]
    return common[-1]`,
      steps: [
        {
          title: "Walk every root-to-leaf path",
          body:
            "The most literal reading of the problem: a deepest leaf is a leaf on the longest path, and the LCA of several nodes is the last node their paths share. So first record the path to every leaf.\n\nThe tree below is drawn as a binary tree - each child hangs under its parent on the left or right. Start `walk(3, [])`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(3)", args: "path = []", state: "active" }],
            },
          ],
        },
        {
          title: "6 is a leaf → record level 3",
          body:
            "The walk goes 3 → 5 → 6. Both children of 6 are missing (`·`), so 6 is a leaf: its path is `[3, 5, 6]`, its level is `len(path) = 3`, and it is recorded as `(3, [3, 5, 6])`.\n\nOnly leaves are recorded - 3 and 5 keep walking instead.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(6)", args: "path = [3, 5, 6]", state: "active" },
                { name: "walk(5)", args: "waiting on left", state: "waiting" },
                { name: "walk(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 5, 6]" },
                { name: "level", value: "len = 3", state: "found" },
              ],
            },
            { kind: "hash", label: "leaves (level, path)", entries: [{ key: "leaf 6", value: "(3, [3, 5, 6])", state: "new" }] },
          ],
        },
        {
          title: "Leaves 7 and 4 sit one level deeper",
          body:
            "Continuing from 2: both of its children are leaves. 7 records `(4, [3, 5, 2, 7])` and 4 records `(4, [3, 5, 2, 4])` - one level deeper than 6.\n\nDeeper is exactly what we are hunting for, so these two are the current deepest candidates.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "active" },
                { label: "4", parent: 4, side: "R", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "leaves (level, path)",
              entries: [
                { key: "leaf 6", value: "(3, [3, 5, 6])" },
                { key: "leaf 7", value: "(4, [3, 5, 2, 7])", state: "new" },
                { key: "leaf 4", value: "(4, [3, 5, 2, 4])", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: 0 and 8 at level 3",
          body:
            "The right side of the root adds `(3, [3, 1, 0])` and `(3, [3, 1, 8])`. All five leaves are now recorded.\n\nOnly leaves at the maximum level can be deepest - the level-3 entries are already out of the race.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L", state: "active" },
                { label: "8", parent: 2, side: "R", state: "active" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "leaves (level, path)",
              entries: [
                { key: "leaf 6", value: "(3, [3, 5, 6])", state: "muted" },
                { key: "leaf 7", value: "(4, [3, 5, 2, 7])" },
                { key: "leaf 4", value: "(4, [3, 5, 2, 4])" },
                { key: "leaf 0", value: "(3, [3, 1, 0])", state: "new" },
                { key: "leaf 8", value: "(3, [3, 1, 8])", state: "new" },
              ],
            },
          ],
        },
        {
          title: "deepest = max(3, 4, 4, 3, 3) = 4",
          body:
            "Scan the recorded levels and take the maximum: `max(3, 4, 4, 3, 3) = 4`. Leaves 7 and 4 are the deepest leaves.\n\nThis is the depth definition from the statement, with the root counted as level 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "level of each recorded leaf",
              values: [3, 4, 4, 3, 3],
              indexLabels: ["6", "7", "4", "0", "8"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              caption: "max = 4 → leaves 7 and 4",
            },
            {
              kind: "hash",
              label: "leaves (level, path)",
              entries: [
                { key: "leaf 6", value: "(3, [3, 5, 6])", state: "muted" },
                { key: "leaf 7", value: "(4, [3, 5, 2, 7])", state: "found" },
                { key: "leaf 4", value: "(4, [3, 5, 2, 4])", state: "found" },
                { key: "leaf 0", value: "(3, [3, 1, 0])", state: "muted" },
                { key: "leaf 8", value: "(3, [3, 1, 8])", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "deepest", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Intersect [3,5,2,7] with [3,5,2,4]",
          body:
            "Take the first deepest path as `common` and compare it element by element with the other: 3 = 3, 5 = 5, 2 = 2, then 7 ≠ 4 - the loop stops at `i = 3`.\n\nEverything after the first mismatch can no longer be shared by both leaves.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "path to 7",
              values: [3, 5, 2, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "array",
              label: "path to 4",
              values: [3, 5, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            { kind: "calc", label: "element i = 3", left: "7", op: "≠", right: "4", result: "stop at i = 3" },
            { kind: "vars", items: [{ name: "common", value: "[3, 5, 2]" }] },
          ],
        },
        {
          title: "common[:3] = [3,5,2] → return 2",
          body:
            "Truncate to the shared prefix `[3, 5, 2]`. Its last node is the lowest common ancestor: node 2, the deepest node whose subtree contains both 7 and 4.\n\nThat subtree serializes to `[2, 7, 4]`, exactly the expected output.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "common prefix",
              values: [3, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "node 2 · subtree [2, 7, 4]" },
          ],
        },
      ],
    },
    {
      id: "height-then-lca",
      name: "Height first, then LCA",
      tagline: "Measure the tree once, then only descend where nodes can still reach the deepest level.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "height(node):",
        "    if node is None: return 0",
        "    return 1 + max(height(left), height(right))",
        "target = height(root)            # level of the deepest leaves",
        "lca(node, depth):",
        "    if node is None or depth == target: return node",
        "    left = lca(node.left, depth + 1)",
        "    right = lca(node.right, depth + 1)",
        "    if left and right: return node",
        "    return left or right",
        "return lca(root, 1)",
      ],
      code: `def lca_deepest_leaves(root):
    def height(node):                    # nodes on the longest path below
        if node is None:
            return 0
        return 1 + max(height(node.left), height(node.right))
    target = height(root)                # level of the deepest leaves
    def lca(node, depth):
        if node is None or depth == target:
            return node
        left = lca(node.left, depth + 1)
        right = lca(node.right, depth + 1)
        if left and right:
            return node
        return left or right
    return lca(root, 1)`,
      steps: [
        {
          title: "Pass 1: how tall is the tree?",
          body:
            "Two passes, each simple. First measure the height: `height(3) = 1 + max(height(5), height(1))` - one for the node itself plus the taller child.\n\nRecursion dives to the leaves first, so the numbers come back bottom-up.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "height(3)", args: "1 + max(height(5), height(1))", state: "active" }],
            },
          ],
        },
        {
          title: "Left side: height(5) = 3",
          body:
            "Under 5, the left child 6 is a leaf (height 1), while 2 has two leaf children (height 2). Compute the max first: `max(1, 2) = 2`, then add 1 for node 5 itself: `1 + 2 = 3`.\n\n6 alone is not enough to make this side tall - 2 is.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "compare" },
                { label: "4", parent: 4, side: "R", state: "compare" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(5)", args: "left 1 · right 2", state: "active" },
                { name: "height(3)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(5)", left: "1", op: "+", right: "max(1, 2)", result: "3" },
          ],
        },
        {
          title: "Right side: 2 → target = 4",
          body:
            "Under 1 both children are leaves: `1 + max(1, 1) = 2`. Now the root combines its two sides: `1 + max(3, 2) = 4`, so `target = 4` - the deepest leaves sit on level 4.\n\nDepth is counted the same way from now on: the root starts at depth 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L", state: "visited" },
                { label: "8", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "height(1)", left: "1", op: "+", right: "max(1, 1)", result: "2" },
            { kind: "calc", label: "target = height(3)", left: "1", op: "+", right: "max(3, 2)", result: "4", verdict: "match", verdictText: "deepest leaves on level 4" },
            { kind: "vars", items: [{ name: "target", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Pass 2: lca(3, depth 1)",
          body:
            "Now find the LCA of everything sitting on level `target`. At a node that is not deep enough, recurse into both children with `depth + 1`.\n\nCheck first: `depth 1 == target 4`? No - so both children are explored.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lca(3, 1)", args: "depth 1 ≠ target 4", state: "active" }],
            },
            { kind: "calc", label: "is this deep enough?", left: "1", op: "≠", right: "4", result: "recurse" },
          ],
        },
        {
          title: "Node 2: both children are on level 4",
          body:
            "Follow the left branch to 2 at depth 3. Its children 7 and 4 are called with `3 + 1 = 4` - equal to target - so each returns itself. Both sides returned a node, meaning the deepest leaves live in both subtrees: node 2 is their LCA.\n\nMeanwhile 6, called at depth 3, is a leaf that is not deep enough: its children are None, so it returns None.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(2, 3)", args: "left 7 · right 4", state: "active" },
                { name: "lca(5, 2)", args: "waiting on left", state: "waiting" },
                { name: "lca(3, 1)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "calc", label: "child depth", left: "3 + 1", op: "=", right: "4", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "7", state: "found" },
                { name: "right", value: "4", state: "found" },
                { name: "return", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 5 → 2, 1 → None, root → 2",
          body:
            "At 5 the results are `left = None` and `right = 2`, so `return left or right` gives 2. At 1 both sides are None (0 and 8 are leaves on level 3), so it returns None. At the root `left = 2`, `right = None` → 2 again.\n\nWhen only one side is non-None, that side holds every deepest leaf and is passed upward unchanged.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lca(3, 1)", args: "left 2 · right None → 2", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "found" },
                { name: "right", value: "None", state: "muted" },
                { name: "return", value: "left or right = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return node 2",
          body:
            "The root call returns node 2 - the deepest node whose subtree contains all deepest leaves. Time `O(n)`, stack space `O(h)`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "node 2 · subtree [2, 7, 4]" },
          ],
        },
      ],
    },
    {
      id: "depth-pair",
      name: "Depth pair in one pass",
      tagline: "Each call returns (height, LCA of its deepest leaves) - a tie promotes the current node.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "dfs(node):",
        "    if node is None: return (0, None)",
        "    d1, lca1 = dfs(node.left)",
        "    d2, lca2 = dfs(node.right)",
        "    if d1 > d2: return (d1 + 1, lca1)",
        "    if d2 > d1: return (d2 + 1, lca2)",
        "    return (d1 + 1, node)          # tie - node is the LCA",
        "return dfs(root)[1]",
      ],
      code: `def lca_deepest_leaves(root):
    def dfs(node):
        if node is None:
            return 0, None
        d1, lca1 = dfs(node.left)
        d2, lca2 = dfs(node.right)
        if d1 > d2:
            return d1 + 1, lca1
        if d2 > d1:
            return d2 + 1, lca2
        return d1 + 1, node
    return dfs(root)[1]`,
      steps: [
        {
          title: "One return value: (height, LCA)",
          body:
            "The two-pass version walks the tree twice. Instead, every call can return a pair: the height of its subtree and the LCA of its deepest leaves. A parent then only compares its children's heights.\n\nStart `dfs(3)`: it immediately recurses down the left side, all the way to the leaves.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "returns (height, lca)", state: "active" }],
            },
            { kind: "vars", label: "contract", items: [{ name: "returns", value: "(height, lca)" }] },
          ],
        },
        {
          title: "Leaves 7 and 4 return (1, self)",
          body:
            "At a leaf both children are None → `(0, None)` twice → the depths tie → `(0 + 1, node)`. So 7 returns `(1, 7)` and 4 returns `(1, 4)`.\n\nA leaf is its own deepest leaf, so it is its own LCA.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "active" },
                { label: "4", parent: 4, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "children depths", left: "0", op: "vs", right: "0", result: "tie" },
            {
              kind: "vars",
              items: [
                { name: "7 returns", value: "(1, 7)", state: "found" },
                { name: "4 returns", value: "(1, 4)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 2: 1 vs 1 → tie → (2, 2)",
          body:
            "Node 2 receives `(1, 7)` and `(1, 4)`. The heights are equal, so the deepest leaves are split across both children: the LCA must be 2 itself. Return `(1 + 1, 2) = (2, 2)`.\n\nA tie always promotes the current node.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "vs", right: "1", result: "tie" },
            {
              kind: "vars",
              items: [
                { name: "d1, lca1", value: "(1, 7)" },
                { name: "d2, lca2", value: "(1, 4)" },
                { name: "return", value: "(2, 2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 5: 1 vs 2 → right wins → (3, 2)",
          body:
            "Back at 5: the left call returned `(1, 6)` and the right returned `(2, 2)`. Compute the comparison first: `1 < 2` - the right subtree is deeper.\n\nSo keep the right pair and add one level: `(2 + 1, 2) = (3, 2)`. Leaf 6 is forgotten - it is not among the deepest.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "right wins" },
            {
              kind: "vars",
              items: [
                { name: "d1, lca1", value: "(1, 6)", state: "muted" },
                { name: "d2, lca2", value: "(2, 2)" },
                { name: "return", value: "(3, 2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 1: 1 vs 1 → tie → (2, 1)",
          body:
            "The right subtree of the root has two leaf children 0 and 8, each returning `(1, self)`. Again a tie → `(1 + 1, 1) = (2, 1)`.\n\nNow the root's children have pairs `(3, 2)` and `(2, 1)`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R", state: "found" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "1", op: "vs", right: "1", result: "tie" },
            {
              kind: "vars",
              items: [
                { name: "5 returns", value: "(3, 2)" },
                { name: "1 returns", value: "(2, 1)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root: 3 vs 2 → left wins → (4, 2)",
          body:
            "Compare the incoming heights: `3 > 2`, so the deepest leaves all live on the left. Return `(3 + 1, 2) = (4, 2)`.\n\nNote that LCA 2 travelled upward unchanged through 5 and 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "left wins" },
            {
              kind: "vars",
              items: [
                { name: "d1, lca1", value: "(3, 2)" },
                { name: "d2, lca2", value: "(2, 1)", state: "muted" },
                { name: "return", value: "(4, 2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read the LCA: 2",
          body:
            "`dfs(root)[1]` is the second half of the pair: node 2. Every node was visited exactly once - `O(n)` time, `O(h)` space for the call stack.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why a tie means the current node",
            text: "If both children have the same deepest height, the deepest leaves exist on both sides, so no descendant can contain all of them - only the current node can.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "subtree [2, 7, 4] · O(n) time, O(h) space" },
          ],
        },
      ],
    },
  ],
};
