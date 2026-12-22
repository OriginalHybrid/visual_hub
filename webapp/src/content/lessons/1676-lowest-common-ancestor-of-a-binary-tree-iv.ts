import type { Lesson } from "../../lib/types";

export const lcaOfABinaryTreeIV: Lesson = {
  question: 1676,
  statement:
    "Given the `root` of a binary tree and an array of `TreeNode` objects `nodes`, return the lowest common ancestor (LCA) of all the nodes in `nodes`. Every node in `nodes` exists in the tree, values are unique, and a node counts as a descendant of itself.",
  example: {
    input: "root = [3,5,1,6,2,0,8,null,null,7,4], nodes = [4,7]",
    output: "2",
    explanation: "4 and 7 are both children of 2, so 2 is their lowest common ancestor.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree", "Hash Table"],
  approaches: [
    {
      id: "parents-and-paths",
      name: "Parent map + paths",
      tagline: "Record every parent, climb from each target to the root, and keep the first shared ancestor.",
      time: "O(n + k·h)",
      space: "O(n)",
      pseudocode: [
        "parent = {root: None}; queue = [root]",
        "while queue:",
        "    node = queue.pop(0)",
        "    for child in (node.left, node.right):",
        "        if child: parent[child] = node; queue.append(child)",
        "common = path(nodes[0])       # node -> root",
        "for target in nodes[1:]:",
        "    seen = set(path(target))",
        "    common = [n for n in common if n in seen]",
        "return common[0]            # deepest shared node",
      ],
      code: `def lowestCommonAncestor(root, nodes):
    parent, queue = {root: None}, [root]
    while queue:
        node = queue.pop(0)
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                queue.append(child)
    def path(node):
        chain = []
        while node:
            chain.append(node)
            node = parent[node]
        return chain
    common = path(nodes[0])
    for target in nodes[1:]:
        seen = set(path(target))
        common = [n for n in common if n in seen]
    return common[0]`,
      steps: [
        {
          title: "Map every node to its parent",
          body:
            "If we know each node's parent, any node can climb to the root. The LCA of a group is then simply the **first node shared by all of their root paths**.\n\nStart a level-order walk at the root 3 with `parent[3] = None`. The two targets 4 and 7 are highlighted in the tree.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 9: "compare", 10: "compare" },
              pointers: [{ name: "root", index: 0 }],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); · marks a missing node",
            },
            { kind: "hash", label: "parent", entries: [{ key: "3", value: "None", state: "muted" }] },
            { kind: "vars", items: [{ name: "nodes", value: "[4, 7]" }, { name: "queue", value: "[3]" }] },
          ],
        },
        {
          title: "Pop 3 → record 5 and 1",
          body:
            "`3` leaves the queue and its children enter: `parent[5] = 3` and `parent[1] = 3`. From now on anything below 5 can climb through 5 to 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "active", 2: "active", 9: "compare", 10: "compare" },
              connectors: [
                { from: 0, to: 1, tone: "amber" },
                { from: 0, to: 2, tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "None", state: "muted" },
                { key: "5", value: "3", state: "new" },
                { key: "1", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[5, 1]" }] },
          ],
        },
        {
          title: "Pop 5 → record 6 and 2",
          body:
            "Next is `5`. Its children are `6` and `2`, so `parent[6] = 5` and `parent[2] = 5`.\n\nNode 2 matters most: it sits directly above both targets.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 3: "active", 4: "active", 9: "compare", 10: "compare" },
              connectors: [
                { from: 1, to: 3, tone: "amber" },
                { from: 1, to: 4, tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "None", state: "muted" },
                { key: "5", value: "3" },
                { key: "1", value: "3" },
                { key: "6", value: "5", state: "new" },
                { key: "2", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1, 6, 2]" }] },
          ],
        },
        {
          title: "Pop 1 → record 0 and 8",
          body:
            "`1` is next in line. Both children exist - `0` and `8` - so they get parent 1 and join the queue.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 2: "visited", 5: "active", 6: "active", 9: "compare", 10: "compare" },
              connectors: [
                { from: 2, to: 5, tone: "amber" },
                { from: 2, to: 6, tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "5", value: "3" },
                { key: "1", value: "3" },
                { key: "6", value: "5" },
                { key: "2", value: "5" },
                { key: "0", value: "1", state: "new" },
                { key: "8", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[6, 2, 0, 8]" }] },
          ],
        },
        {
          title: "Pop 6 → leaf, nothing to record",
          body:
            "`6` has no children, so the inner loop does nothing and the queue simply shrinks.\n\nLeaves are harmless here - they only matter later as targets.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 3: "visited", 9: "compare", 10: "compare" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 0, 8]" }, { name: "children of 6", value: "None, None" }] },
          ],
        },
        {
          title: "Pop 2 → record 7 and 4",
          body:
            "`2` has exactly the two children we care about: `parent[7] = 2` and `parent[4] = 2`.\n\nEvery node that has a parent now knows it. The entries left in the queue (0, 8, 7, 4) are all leaves.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 4: "visited", 9: "active", 10: "active" },
              connectors: [
                { from: 4, to: 9, tone: "amber" },
                { from: 4, to: 10, tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "parent (complete)",
              entries: [
                { key: "5", value: "3" },
                { key: "1", value: "3" },
                { key: "6", value: "5" },
                { key: "2", value: "5" },
                { key: "0", value: "1" },
                { key: "8", value: "1" },
                { key: "7", value: "2", state: "new" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Path of 4: [4, 2, 5, 3]",
          body:
            "Take the first target and climb: `4 → 2 → 5 → 3`, stopping at the root. This list `common` holds the candidate ancestors, ordered **deepest first**.\n\nThe arrows in the tree follow the same edges upward.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 4: "visited", 10: "active" },
              connectors: [
                { from: 10, to: 4, label: "parent", tone: "amber" },
                { from: 4, to: 1, tone: "amber" },
                { from: 1, to: 0, tone: "amber" },
              ],
            },
            { kind: "list", label: "common (deepest first)", nodes: [4, 2, 5, 3], pointers: [{ name: "LCA?", index: 0 }] },
          ],
        },
        {
          title: "Path of 7: [7, 2, 5, 3]",
          body:
            "Repeat for `7`: climb `7 → 2 → 5 → 3` and turn the chain into a set for fast membership tests.\n\nCompare the two chains - they meet again at 2.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 4: "visited", 9: "active" },
              connectors: [
                { from: 9, to: 4, tone: "amber" },
                { from: 4, to: 1, tone: "amber" },
                { from: 1, to: 0, tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "{7, 2, 5, 3}", state: "new" }] },
          ],
        },
        {
          title: "Keep only shared ancestors: 2, 5, 3",
          body:
            "Filter `common = [4, 2, 5, 3]` by membership in `seen`: 4 is dropped, while 2, 5 and 3 survive.\n\nBecause the list is deepest-first, the **first survivor is the LCA**.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "list", label: "common after filtering", nodes: [2, 5, 3], states: { 0: "found", 1: "visited", 2: "visited" } },
            { kind: "vars", items: [{ name: "dropped", value: "4", state: "muted" }, { name: "common", value: "[2, 5, 3]", state: "new" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`common[0]` is `2` - the lowest node that is an ancestor of every target. That is the answer.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 4: "found", 9: "found", 10: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "LCA of 4 and 7" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Each subtree reports the one target (or LCA) it contains; when both sides report, the current node is the LCA.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "targets = set(nodes)",
        "dfs(node):",
        "    if node is None or node in targets: return node",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    if left and right: return node",
        "    return left or right",
        "return dfs(root)",
      ],
      code: `def lowestCommonAncestor(root, nodes):
    targets = set(nodes)
    def dfs(node):
        if not node or node in targets:
            return node
        left = dfs(node.left)
        right = dfs(node.right)
        if left and right:
            return node
        return left or right
    return dfs(root)`,
      steps: [
        {
          title: "Targets = {4, 7}, call dfs(3)",
          body:
            "The key idea: a subtree only ever needs to report **one** thing - either a single target it found, or an LCA already resolved inside it.\n\nPut the targets in a set for O(1) checks, then start at the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 9: "compare", 10: "compare" },
            },
            { kind: "hash", label: "targets", entries: [{ key: "4", value: "set" }, { key: "7", value: "set" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3)", args: "node = 3", state: "active" }] },
          ],
        },
        {
          title: "3 is not a target → search left",
          body:
            "`3` is not in `targets`, so both children must be searched. The left call `dfs(5)` becomes current while `dfs(3)` waits for its result.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "active", 9: "compare", 10: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "node = 5", state: "active" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 is not a target → left to 6",
          body:
            "Same rule one level down: `dfs(5)` recurses into its left child 6 before anything is returned.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 3: "active", 9: "compare", 10: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "node = 6", state: "active" },
                { name: "dfs(5)", args: "waiting on left", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 is a leaf → return None",
          body:
            "At `6` both children are `None`, so `left` and `right` are both `None`. The `if left and right` test fails and the function returns `left or right` = `None`.\n\nA subtree with no target reports nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 3: "visited", 9: "compare", 10: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "returns None", state: "returning" },
                { name: "dfs(5)", args: "waiting on left", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in 5 → try right child 2",
          body:
            "The left call came back empty, so `dfs(5)` moves on to `right = dfs(node.right)`. Now `dfs(2)` explores the subtree that actually contains both targets.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 4: "active", 9: "compare", 10: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "node = 2", state: "active" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2's left child 7 is a target → return 7",
          body:
            "`dfs(7)` hits the base case immediately: `node in targets`, so it returns the node itself without looking at children.\n\nThis is the first half of the answer bubbling up.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "found", 4: "visited", 10: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "7 is a target", state: "returning" },
                { name: "dfs(2)", args: "waiting on left", state: "waiting" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2's right child 4 is a target → return 4",
          body:
            "`left = 7` is stored, and the right call `dfs(4)` returns `4` the same way. Now node 2 holds **two** non-empty results.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "found", 10: "found", 4: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "4 is a target", state: "returning" },
                { name: "dfs(2)", args: "waiting on right", state: "waiting" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Both sides returned → 2 is the LCA",
          body:
            "`left = 7` and `right = 4` are both truthy, so the targets were found in **different** subtrees of 2 - the lowest node that can join them is 2 itself. Return `node`.\n\nOnce resolved, the pair is reported upward as one value.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 4: "found", 9: "found", 10: "found" },
              connectors: [
                { from: 4, to: 9, label: "7", tone: "mint" },
                { from: 4, to: 10, label: "4", tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "left = 7, right = 4 → return 2", state: "returning" },
                { name: "dfs(5)", args: "waiting on right", state: "waiting" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 only got 2 back → pass it up",
          body:
            "In `dfs(5)`: `left` is `None` (node 6 had nothing) and `right` is `2`. Only one side is non-empty, so return `left or right` = `2`.\n\nNo new LCA is created here - 2 is simply forwarded.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 1: "found", 4: "found", 9: "found", 10: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "left = None, right = 2 → return 2", state: "returning" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right subtree of 3: dfs(1) finds no target",
          body:
            "`dfs(3)` now searches its right side. Nodes 0 and 8 are leaves and neither is a target, so `dfs(1)` returns `None`.\n\nOne side of the root is empty - the answer must live entirely on the left.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 2: "muted", 5: "muted", 6: "muted", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "no target below → None", state: "returning" },
                { name: "dfs(3)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: left = 2, right = None → return 2",
          body:
            "At the root, `left = 2` and `right = None`. Only one side is non-empty, so return it: `2`.\n\nEvery node was visited at most once - O(n) time and O(h) stack space.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 4: "found", 9: "found", 10: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "dfs(root) resolved the whole group" },
          ],
        },
      ],
    },
    {
      id: "iterative-postorder",
      name: "Iterative post-order",
      tagline: "Same bottom-up logic with an explicit stack and a results table - no recursion limit on deep trees.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "targets = set(nodes); res = {}",
        "stack = [(root, False)]",
        "while stack:",
        "    node, done = stack.pop()",
        "    if done:",
        "        left, right = res[node.left], res[node.right]",
        "        res[node] = node if left and right else (left or right)",
        "    elif node in targets: res[node] = node",
        "    else: push (node, True), (node.right), (node.left)",
        "return res[root]",
      ],
      code: `def lowestCommonAncestor(root, nodes):
    targets = set(nodes)
    res = {}
    stack = [(root, False)]
    while stack:
        node, done = stack.pop()
        if not node:
            continue
        if done:
            left, right = res.get(node.left), res.get(node.right)
            res[node] = node if left and right else (left or right)
        elif node in targets:
            res[node] = node
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return res[root]`,
      steps: [
        {
          title: "Push the root with a done flag",
          body:
            "Recursion can overflow on a skewed tree of 10⁴ nodes in Python, so do the same DFS by hand. Each stack entry is `(node, done)`: process the node twice - first to schedule its children, then to combine their results.\n\nStart with `(3, False)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 9: "compare", 10: "compare" },
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "(3, False)", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "res", entries: [], emptyHint: "no subtree results yet" },
          ],
        },
        {
          title: "Pop 3 → schedule 5 and 1",
          body:
            "`(3, False)` is popped. Since it is neither done nor a target, push `(3, True)` first, then the right child, then the left. LIFO order means the left child is processed first, and the done marker waits below both children.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "active", 2: "compare", 9: "compare", 10: "compare" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(3, True)", state: "muted" }, { value: "(1, False)" }, { value: "(5, False)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 5 → schedule 6 and 2",
          body:
            "The same expansion for `5`: push its done marker, then `(2, False)`, then `(6, False)`. Now 6 is on top.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 3: "active", 4: "compare", 9: "compare", 10: "compare" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, True)", state: "muted" },
                { value: "(1, False)" },
                { value: "(5, True)", state: "muted" },
                { value: "(2, False)" },
                { value: "(6, False)", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "6 is a leaf → res[6] = None",
          body:
            "`(6, False)` pushes `(6, True)` plus two `None` children. The `None` entries are skipped by the `continue`, then `(6, True)` pops: both children have no result, so `res[6] = None`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 3: "visited", 9: "compare", 10: "compare" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, True)", state: "muted" },
                { value: "(1, False)" },
                { value: "(5, True)", state: "muted" },
                { value: "(2, False)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "hash", label: "res", entries: [{ key: "6", value: "None", state: "new" }] },
          ],
        },
        {
          title: "Pop 2 → schedule 7 and 4",
          body:
            "Expand `2` the same way. Both of its children are targets, so the next two pops will resolve quickly.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 4: "active", 9: "compare", 10: "compare" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(3, True)", state: "muted" },
                { value: "(1, False)" },
                { value: "(5, True)", state: "muted" },
                { value: "(2, True)", state: "muted" },
                { value: "(4, False)" },
                { value: "(7, False)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "hash", label: "res", entries: [{ key: "6", value: "None" }] },
          ],
        },
        {
          title: "7 is a target → res[7] = 7",
          body:
            "Target nodes short-circuit: store the node itself and push nothing. `(7, False)` is done in one line.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "found", 4: "visited", 10: "compare" },
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4 is a target → res[4] = 4",
          body:
            "Same for `(4, False)`: `res[4] = 4`. The stack now has `(2, True)` on top - node 2's children are both resolved.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "found", 10: "found", 4: "visited" },
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7" },
                { key: "4", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Post-process 2: both sides hit → res[2] = 2",
          body:
            "`(2, True)` pops. `left = res[7] = 7` and `right = res[4] = 4` are both set, so the answer for this subtree is the node itself: `res[2] = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 4: "found", 9: "found", 10: "found" },
              connectors: [
                { from: 4, to: 9, label: "7", tone: "mint" },
                { from: 4, to: 10, label: "4", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7" },
                { key: "4", value: "4" },
                { key: "2", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Post-process 5: right hit only → res[5] = 2",
          body:
            "`(5, True)` pops: `left = res[6] = None`, `right = res[2] = 2`. Only one side is set, so `res[5] = 2` - no new LCA, just forwarding.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7" },
                { key: "4", value: "4" },
                { key: "2", value: "2" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → schedule 0 and 8",
          body:
            "Now the right subtree of the root: `(1, False)` expands into `(1, True)`, `(8, False)` and `(0, False)`. Both children are leaves with no targets, so `res[0]` and `res[8]` become `None`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 2: "active", 5: "visited", 6: "visited", 4: "found" },
            },
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7" },
                { key: "4", value: "4" },
                { key: "2", value: "2" },
                { key: "5", value: "2" },
                { key: "0", value: "None", state: "new" },
                { key: "8", value: "None", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Post-process 1: no hit → res[1] = None",
          body:
            "`(1, True)` pops with `left = res[0] = None` and `right = res[8] = None`, so `res[1] = None`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "res",
              entries: [
                { key: "6", value: "None" },
                { key: "7", value: "7" },
                { key: "4", value: "4" },
                { key: "2", value: "2" },
                { key: "5", value: "2" },
                { key: "0", value: "None" },
                { key: "8", value: "None" },
                { key: "1", value: "None", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Post-process 3: left 2, right None → 2",
          body:
            "Finally `(3, True)` pops: `left = res[5] = 2`, `right = res[1] = None`. Return the only non-empty side, `2`.\n\nThe tree was traversed once with no recursion, so deep skewed trees are safe.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 4: "found", 9: "found", 10: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "res[root] after one iterative post-order pass" },
          ],
        },
      ],
    },
  ],
};
