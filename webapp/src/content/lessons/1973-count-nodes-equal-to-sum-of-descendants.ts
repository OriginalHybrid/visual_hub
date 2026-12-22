import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** The example tree [10, 3, 4, 2, 1] as level-order values. */
const EXAMPLE_TREE = [10, 3, 4, 2, 1];

/** Turn a level-order list ("null" = missing node) into tree nodes, carrying over array states. */
const treeNodes = (levels: (string | number)[], states: Record<number, CellState> = {}): TreeNodeSpec[] => {
  const nodes: TreeNodeSpec[] = [];
  const nodeAt: number[] = [];
  levels.forEach((value, i) => {
    if (value === "null") return;
    const node: TreeNodeSpec = { label: String(value) };
    if (i > 0) {
      node.parent = nodeAt[(i - 1) >> 1];
      node.side = i % 2 ? "L" : "R";
    }
    const state = states[i];
    if (state) node.state = state;
    nodeAt[i] = nodes.length;
    nodes.push(node);
  });
  return nodes;
};

export const countNodesEqualToSumOfDescendants: Lesson = {
  question: 1973,
  statement:
    "Given the `root` of a binary tree, return the number of nodes whose value equals the sum of their descendants. A descendant of a node is any node on a path from it down to a leaf - so a node's descendant sum is the sum of its left and right subtrees, and a leaf's descendant sum is 0.",
  example: {
    input: "root = [10, 3, 4, 2, 1]",
    output: "2",
    explanation:
      "Node 10: 3 + 4 + 2 + 1 = 10. Node 3: 2 + 1 = 3. Nodes 4, 2 and 1 have descendant sum 0, which never equals their value.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every node, re-walk its whole subtree to measure the descendants - no memory between checks.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "count = 0",
        "check(node):",
        "    if node is None: return",
        "    total = subtree_sum(node.left) + subtree_sum(node.right)",
        "    if node.val == total: count += 1",
        "    check(node.left); check(node.right)",
        "subtree_sum(node):",
        "    if node is None: return 0",
        "    return node.val + subtree_sum(node.left) + subtree_sum(node.right)",
      ],
      code: `def equal_to_descendants(root):
    count = 0

    def subtree_sum(node):
        if node is None:
            return 0
        return node.val + subtree_sum(node.left) + subtree_sum(node.right)

    def check(node):
        nonlocal count
        if node is None:
            return
        total = subtree_sum(node.left) + subtree_sum(node.right)
        if node.val == total:
            count += 1
        check(node.left)
        check(node.right)

    check(root)
    return count`,
      steps: [
        {
          title: "Every node gets its own check",
          body:
            "For each node we ask one question: does `node.val` equal the sum of **all** nodes below it? The descendants of a node are exactly its left subtree plus its right subtree, so a helper `subtree_sum` adds up a whole subtree.\n\nThe catch: that helper is called fresh for every node - nothing is remembered between checks.",
          pseudoLine: 2,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "active" }),
              pointers: [{ name: "root", node: 0 }],
              caption: "root 10 · left 3, right 4 · 3's children 2 and 1",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "rule", value: "val == sum of descendants" },
              ],
            },
          ],
        },
        {
          title: "Root 10 · walk the left subtree",
          body:
            "`check(10)` needs the sum of the left subtree first. `subtree_sum(3)` visits 3, then 2, then 1 and adds them: `3 + 2 + 1 = 6`.\n\nThat is three nodes walked just to produce one number.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "active", 3: "visited", 4: "visited" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(3)", state: "active" },
                { name: "check(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "+", right: "1", result: "6", verdictText: "all descendants of 3" },
          ],
        },
        {
          title: "Root 10 · walk the right subtree",
          body:
            "Now the right child: `subtree_sum(4)`. Node 4 has no children, so the walk is trivial - it returns 4.\n\nBoth halves of the root's descendants are now measured.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "visited", 2: "active", 3: "visited", 4: "visited" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(4)", state: "active" },
                { name: "check(10)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "subtree_sum(4)", value: "4" }] },
          ],
        },
        {
          title: "Add the halves: 6 + 4",
          body:
            "The descendant sum of the root is the two subtree sums added together: `6 + 4 = 10`.\n\nCompute it first - only then can it be compared with the node's value.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "compare", 2: "compare", 3: "compare", 4: "compare" }),
            },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10", verdictText: "descendants of the root" },
          ],
        },
        {
          title: "10 == 10 → count = 1",
          body:
            "`node.val == total` is `10 == 10` - true, so `count` becomes 1.\n\nThen `check` recurses into both children and the entire measuring process starts over for each of them.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "found" }),
            },
            { kind: "calc", left: "10", op: "=", right: "10", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Node 3 · 2 + 1",
          body:
            "For node 3 the descendants are its two leaves: `subtree_sum(2) = 2` and `subtree_sum(1) = 1`. Add them: `2 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "active", 3: "compare", 4: "compare" }),
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "descendants of 3" },
          ],
        },
        {
          title: "3 == 3 → count = 2",
          body:
            "`3 == 3` is true as well, so `count` becomes 2. Both children of the root have been checked now.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "visited", 1: "found" }),
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Leaves only: 0 + 0 = 0",
          body:
            "What is left are node 4 and the leaves 2 and 1. A missing child contributes 0, so each of them computes `0 + 0 = 0`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 2: "active", 3: "active", 4: "active" }),
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdictText: "no children → 0 descendants" },
          ],
        },
        {
          title: "0 never matches → return 2",
          body:
            "`4 != 0`, `2 != 0`, `1 != 0` - no more nodes qualify, so `count = 2` is returned.\n\nAnd the wasted work? Nodes 2 and 1 were summed for node 3 and again for node 10. On a skewed tree that repeats at every level, which is why this is O(n²) in the worst case.",
          pseudoLine: 5,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "Each node's subtree is re-walked by every ancestor, so a chain of n nodes costs about n²/2 additions.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 2: "out", 3: "out", 4: "out" }),
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
            { kind: "answer", label: "return", value: "2", sub: "nodes 10 and 3 match" },
          ],
        },
      ],
    },
    {
      id: "postorder-dict",
      name: "Post-order + sums dict",
      tagline: "Finish children first with an explicit stack, store each subtree sum in a dict, and check a node when it finishes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = 0; sub = {}",
        "stack = [(root, False)]",
        "while stack:",
        "    node, done = stack.pop()",
        "    if not done:",
        "        push (node, True), right, left",
        "    else:                      # both children finished",
        "        left, right = sub values (0 if missing)",
        "        if node.val == left + right: count += 1",
        "        sub[node] = node.val + left + right",
        "return count",
      ],
      code: `def equal_to_descendants(root):
    count = 0
    sub = {}
    stack = [(root, False)]
    while stack:
        node, done = stack.pop()
        if not done:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
        else:
            left = sub.get(node.left, 0)
            right = sub.get(node.right, 0)
            if node.val == left + right:
                count += 1
            sub[node] = node.val + left + right
    return count`,
      steps: [
        {
          title: "Finish children before parents",
          body:
            "A node's descendant sum needs both subtree sums - and those are only final after both children are processed. Post-order does exactly that.\n\nTrick: push `(node, False)` to expand it later; when it pops again as `(node, True)` both children are done and their sums sit in the `sub` dict.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "active" }),
              caption: "root 10 · left 3, right 4 · 3's children 2 and 1",
            },
            { kind: "stack", label: "stack", items: [{ value: "(10, False)", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "sub", entries: [], emptyHint: "filled when a node finishes" },
          ],
        },
        {
          title: "Expand 10, then 3",
          body:
            "Pop `(10, False)`: push its marker `(10, True)`, then the right child, then the left child - so the left child pops first. Pop `(3, False)` and do the same: marker, then 1, then 2.\n\nThe top of the stack is now `(2, False)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "compare" }),
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(2, False)", state: "active" },
                { value: "(1, False)" },
                { value: "(3, True)" },
                { value: "(4, False)" },
                { value: "(10, True)" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Leaf 2 finishes: 0 + 0",
          body:
            "`(2, True)` pops - it is a leaf, so `sub.get` finds nothing on either side and both reads give 0. Compute `0 + 0 = 0`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 3: "active" }),
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, False)", state: "active" }, { value: "(3, True)" }, { value: "(4, False)" }, { value: "(10, True)" }],
              topLabel: "top",
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdictText: "no children → descendants 0" },
          ],
        },
        {
          title: "0 != 2 and 0 != 1 → store",
          body:
            "For 2 the comparison `2 == 0` is false - no count - and `sub[2] = 2 + 0 = 2`. Leaf 1 then repeats the same pattern: no count, `sub[1] = 1`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 3: "found", 4: "found" }),
            },
            { kind: "calc", left: "0", op: "=", right: "2", result: "False", verdictText: "0 ≠ 2 (and 0 ≠ 1)" },
            {
              kind: "hash",
              label: "sub · node → subtree sum",
              entries: [
                { key: "node 2", value: "2", state: "new" },
                { key: "node 1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 3: left = 2, right = 1",
          body:
            "`(3, True)` pops. Both children are finished, so the dict lookups return `left = 2` and `right = 1`.\n\nAdd them: `2 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "active" }),
            },
            {
              kind: "hash",
              label: "sub · node → subtree sum",
              entries: [
                { key: "node 2", value: "2" },
                { key: "node 1", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "3 == 3 → count = 1",
          body: "The node's value equals its descendant sum, so `count` becomes 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "found" }),
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Store 3's subtree total",
          body:
            "The parent will need the whole subtree, not just the descendants: `sub[3] = 3 + 3 = 6` - the node's value plus its descendant sum.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdictText: "node 3 + descendants 3" },
            {
              kind: "hash",
              label: "sub · node → subtree sum",
              entries: [
                { key: "node 2", value: "2" },
                { key: "node 1", value: "1" },
                { key: "node 3", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 4: 0 + 0 = 0 ≠ 4",
          body:
            "Node 4 is a leaf: `left = right = 0`, so `0 + 0 = 0`. Since `4 != 0` there is no count, and `sub[4] = 4` is stored for the root.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 2: "found" }),
            },
            { kind: "calc", left: "0", op: "=", right: "4", result: "False", verdictText: "0 ≠ 4 → no count" },
            {
              kind: "hash",
              label: "sub · node → subtree sum",
              entries: [
                { key: "node 2", value: "2" },
                { key: "node 1", value: "1" },
                { key: "node 3", value: "6" },
                { key: "node 4", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 6 + 4",
          body:
            "Finally `(10, True)` pops: `left = sub[3] = 6` and `right = sub[4] = 4`. Add: `6 + 4 = 10`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "active" }),
            },
            {
              kind: "hash",
              label: "sub · node → subtree sum",
              entries: [
                { key: "node 3", value: "6" },
                { key: "node 4", value: "4" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10" },
          ],
        },
        {
          title: "10 == 10 → count = 2",
          body:
            "The root matches too, so `count` becomes 2. Its own subtree total is `10 + 10 = 20` - there is no parent above it, so nothing else needs it.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "10", op: "=", right: "10", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }, { name: "sub[10]", value: "10 + 10 = 20", state: "new" }] },
          ],
        },
        {
          title: "Stack empty → return 2",
          body:
            "Every node finished exactly once and the stack is empty: `return count` gives 2.\n\nO(n) time - but the dict keeps one entry per node, so this trades the quadratic re-walking for O(n) space.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "sub · final",
              entries: [
                { key: "node 2", value: "2" },
                { key: "node 1", value: "1" },
                { key: "node 4", value: "4" },
                { key: "node 3", value: "6" },
                { key: "node 10", value: "20", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dfs",
      name: "Bottom-up DFS",
      tagline: "One recursion that returns each subtree sum upward - check the node, then hand its total to the parent.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "count = 0",
        "dfs(node):                    # returns the subtree sum",
        "    if node is None: return 0",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    if node.val == left + right: count += 1",
        "    return node.val + left + right",
        "dfs(root)",
        "return count",
      ],
      code: `def equal_to_descendants(root):
    count = 0

    def dfs(node):
        nonlocal count
        if node is None:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        if node.val == left + right:
            count += 1
        return node.val + left + right

    dfs(root)
    return count`,
      steps: [
        {
          title: "One pass, sums flow upward",
          body:
            "`dfs(node)` returns the sum of the whole subtree rooted at `node`. A parent receives both children's sums as return values - no re-walking, no dict.\n\nWhenever `node.val == left + right`, the node's value equals its descendants, so `count` grows by one.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "active" }),
              caption: "root 10 · left 3, right 4 · 3's children 2 and 1",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(10)", state: "active" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Descend to leaf 2",
          body:
            "`dfs(10)` asks for `dfs(3)` first, and `dfs(3)` asks for `dfs(2)` - left child before right. Frames pile up until a leaf is reached.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "visited", 1: "visited", 3: "active" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", state: "active" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 2: 0 + 0",
          body:
            "Both children of 2 are `None`, so the base case returns 0 twice. Compute the descendant sum: `0 + 0 = 0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(None)", args: "returns 0", state: "returning" },
                { name: "dfs(None)", args: "returns 0", state: "returning" },
                { name: "dfs(2)", state: "active" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdictText: "descendants of 2" },
          ],
        },
        {
          title: "0 != 2 → returns 2",
          body:
            "The comparison `2 == 0` is false, so `count` stays 0. The return value is the subtree total: `2 + 0 + 0 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 3: "found" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns 2", state: "returning" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "leaf total = its value" },
          ],
        },
        {
          title: "Leaf 1 returns 1",
          body:
            "The same three lines run for the right child of 3: `0 + 0 = 0`, `1 != 0`, so it returns `1 + 0 + 0 = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 4: "found" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returns 1", state: "returning" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 3: 2 + 1",
          body:
            "Now `dfs(3)` has both results in hand: `left = 2`, `right = 1`. Add them: `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "active", 3: "found", 4: "found" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", state: "active" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "descendants of 3" },
          ],
        },
        {
          title: "3 == 3 → count = 1",
          body: "Node 3 equals its descendant sum, so `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 1: "found" }),
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 3 + 3 = 6",
          body:
            "`dfs(3)` returns its subtree total to the root's call: `node.val + left + right = 3 + 3 = 6`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns 6", state: "returning" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdictText: "node 3 + descendants 3" },
          ],
        },
        {
          title: "Node 4: 0 + 0 ≠ 4",
          body:
            "The right child of the root: both children are `None`, `0 + 0 = 0`, and `4 != 0` - no count. It returns `4 + 0 + 0 = 4`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 2: "active" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "returns 4", state: "returning" },
                { name: "dfs(10)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdictText: "0 ≠ 4 → no count" },
          ],
        },
        {
          title: "Root: 6 + 4",
          body:
            "Back at the root with `left = 6` and `right = 4`. Add: `6 + 4 = 10`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "active", 1: "visited", 2: "visited" }),
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6", state: "active" },
                { name: "right", value: "4", state: "active" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "4", result: "10" },
          ],
        },
        {
          title: "10 == 10 → count = 2",
          body: "The root matches as well - the two matching nodes are 10 and 3. `count` becomes 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeNodes(EXAMPLE_TREE, { 0: "found", 1: "found" }),
            },
            { kind: "calc", left: "10", op: "=", right: "10", result: "True", verdict: "match", verdictText: "value = descendants" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "dfs(root) = 20 → return 2",
          body:
            "The top call returns the whole tree's sum, `10 + 10 = 20`, but the function's result is `count`: 2.\n\nEvery node was visited once - O(n) time - and the recursion holds at most one root-to-leaf path - O(h) space.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(10)", args: "returns 20", state: "done" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
