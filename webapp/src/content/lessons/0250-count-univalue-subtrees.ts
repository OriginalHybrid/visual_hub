import type { Lesson } from "../../lib/types";

export const countUnivalueSubtrees: Lesson = {
  question: 250,
  statement:
    "Given the `root` of a binary tree, return the number of uni-value subtrees. A uni-value subtree is a subtree in which every node has the same value - the subtree must include all of a node's descendants.",
  example: {
    input: "root = [5,1,5,5,5,null,5]",
    output: "4",
    explanation:
      "The tree has value 5 at the root, 1 as its left child, 5 as its right child, 5 and 5 below the 1, and a 5 below the right 5. The three leaves with value 5 and the right child of the root (5 with its 5 child) are uni-value - 4 subtrees.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "check-every-subtree",
      name: "Check every subtree",
      tagline: "For each node, walk its whole subtree and verify every value equals the node's value.",
      time: "O(n²) worst case",
      space: "O(h)",
      pseudocode: [
        "def count(node):",
        "    if node is None: return 0",
        "    total = count(node.left) + count(node.right)",
        "    if is_unival(node, node.val): total += 1",
        "    return total",
        "",
        "def is_unival(node, value):",
        "    if node is None: return True",
        "    if node.val != value: return False",
        "    return is_unival(node.left, value) and is_unival(node.right, value)",
      ],
      code: `def count_unival_subtrees(root):
    if not root:
        return 0
    total = count_unival_subtrees(root.left) + count_unival_subtrees(root.right)
    if is_unival(root, root.val):
        total += 1
    return total


def is_unival(node, value):
    if not node:
        return True
    if node.val != value:
        return False
    return is_unival(node.left, value) and is_unival(node.right, value)`,
      steps: [
        {
          title: "Count children, then check the node",
          body:
            "A subtree is uni-value when every node in it equals its root's value. The most literal solution: count the left and right subtrees recursively, then run a separate full check on the current subtree and add 1 if it passes.\n\nThe tree is the level-order list `[5,1,5,5,5,null,5]`: root 5, its children 1 and 5, the children of 1 are 5 and 5, and the right 5 has a right child 5 (its left child is null).",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              caption: "0 root 5 · 1, 2 its children · 3, 4 children of 1 · 5 = null · 6 right child of 2",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Leaf 5: empty children are uni-value",
          body:
            "The recursion goes all the way down first. Node 3 is a leaf with value 5: `is_unival(5, 5)` checks `5 == 5`, then asks its children - both are `None`, and `is_unival(None, ...)` returns `True` from the base case.\n\nBoth children pass, so this leaf is uni-value and `total` grows from 0 to 1.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "active" },
              caption: "node 3 = a leaf with value 5 (the leftmost node)",
            },
            {
              kind: "vars",
              label: "is_unival(5, 5)",
              items: [
                { name: "node.val", value: "5" },
                { name: "left", value: "None → True" },
                { name: "right", value: "None → True" },
                { name: "is_unival", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Leaf 5 again: total 2",
          body:
            "Node 4 is the other child of 1 and also a leaf with value 5. Same check - both children are `None` → `True`.\n\n`total = 1 + 1 = 2` for the whole left subtree of the root.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "found", 4: "active" },
              caption: "node 4 = the second leaf below 1",
            },
            {
              kind: "vars",
              label: "is_unival(5, 5)",
              items: [
                { name: "left", value: "None → True" },
                { name: "right", value: "None → True" },
                { name: "is_unival", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Node 1: 5 ≠ 1 → not uni-value",
          body:
            "Now node 1 itself: `is_unival(1, 1)` compares its value with the value 1 (fine), then checks the children. The left child is 5, and `5 != 1` → `False` immediately.\n\nNo increment: `total` stays 2. The check is done before deciding anything, and the mismatch rejects the whole subtree.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 1: "active", 3: "found", 4: "found" },
              caption: "node 1 with its two children 5 and 5 (indices 3 and 4)",
            },
            {
              kind: "vars",
              label: "is_unival(1, 1)",
              items: [
                { name: "node.val", value: "1" },
                { name: "left.val", value: "5" },
                { name: "5 == 1", value: "False", state: "muted" },
                { name: "is_unival", value: "False", state: "muted" },
              ],
            },
            { kind: "vars", label: "count", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Leaf 6: total 3",
          body:
            "The right subtree of the root starts with node 2, whose left child is null and whose right child is the leaf 6. The leaf is reached first: children `None` and `None` → both `True`, so it is uni-value.\n\n`total = 2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 2: "active", 3: "found", 4: "found", 6: "active" },
              caption: "node 6 = the rightmost leaf · index 5 is null",
            },
            {
              kind: "vars",
              label: "is_unival(5, 5)",
              items: [
                { name: "left", value: "None → True" },
                { name: "right", value: "None → True" },
                { name: "is_unival", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Node 5 right of root: right child is 5",
          body:
            "Back at node 2: its children are `(True, 0)` for the missing left child and `(True, 1)` for leaf 6. Now `is_unival(5, 5)` runs: left child `None` passes automatically, right child is 5 and `5 == 5` → `True`.\n\nSo this 5-subtree is uni-value too: `total` grows from 3 to 4.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 2: "active", 6: "found", 3: "found", 4: "found" },
              caption: "node 2 = right child of root · node 6 = right child of 2",
            },
            {
              kind: "vars",
              label: "is_unival(5, 5)",
              items: [
                { name: "left", value: "None → True" },
                { name: "right.val", value: "5" },
                { name: "5 == 5", value: "True", state: "found" },
                { name: "is_unival", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "total += 1", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Root 5: left child 1 fails",
          body:
            "Finally `is_unival(5, 5)` at the root: the root itself matches, but the left child is 1 and `1 != 5` → `False`. The root's own subtree contains a 1, so it is not uni-value.\n\nNo increment: the final total is 4.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "active", 1: "compare", 2: "found", 3: "found", 4: "found", 6: "found" },
              caption: "root 5 vs left child 1 - the only mismatch that matters here",
            },
            {
              kind: "vars",
              label: "is_unival(5, 5)",
              items: [
                { name: "node.val", value: "5" },
                { name: "left.val", value: "1" },
                { name: "1 == 5", value: "False", state: "muted" },
                { name: "is_unival", value: "False", state: "muted" },
              ],
            },
            { kind: "vars", label: "count", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The four uni-value subtrees are the three leaves and node 2. Every node ran a full subtree check, so on a skewed tree this costs O(n²) - the next approach fixes that.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "found", 6: "found" },
              caption: "found: nodes 2, 3, 4 and 6 - each root of a uni-value subtree",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) worst case · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "post-order",
      name: "Bottom-up post-order",
      tagline: "Children report (is_uni, count) first; the parent reuses those answers instead of rescanning.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "# same(node, child, uni) = child is None or (uni and node.val == child.val)",
        "def dfs(node):",
        "    if node is None: return (True, 0)",
        "    left_uni,  left_count  = dfs(node.left)      # children first",
        "    right_uni, right_count = dfs(node.right)",
        "    count = left_count + right_count",
        "    if same(node, node.left, left_uni) and same(node, node.right, right_uni):",
        "        return (True, count + 1)                 # the whole subtree is uni-value",
        "    return (False, count)",
        "return dfs(root)[1]",
      ],
      code: `def count_unival_subtrees(root):
    def same(node, child, child_uni):
        return not child or (child_uni and node.val == child.val)

    def dfs(node):
        if not node:
            return True, 0
        left_uni, left_count = dfs(node.left)
        right_uni, right_count = dfs(node.right)
        count = left_count + right_count
        if same(node, node.left, left_uni) and same(node, node.right, right_uni):
            count += 1
            return True, count
        return False, count

    return dfs(root)[1]`,
      steps: [
        {
          title: "Let every subtree report upward",
          body:
            "Instead of rescanning each subtree, make every call return two things: is this subtree uni-value, and how many uni-value subtrees does it contain? A parent is uni-value exactly when both children are uni-value **and** their values equal the parent's - so the children must answer first.\n\nThat is a post-order: left subtree, right subtree, then the node itself.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "active" },
              caption: "0 root 5 · 1, 2 its children · 3, 4 children of 1 · 5 = null · 6 right child of 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node = 5 (root)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "returns", value: "(is_uni, count)" }] },
          ],
        },
        {
          title: "Empty child: (True, 0)",
          body:
            "The first call to finish is the simplest one: `dfs(None)` for a missing child. An empty subtree is trivially uni-value and contains nothing, so the base case returns `(True, 0)`.\n\nThis is why leaves succeed: both of their children get this answer.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "active" },
              caption: "node 3 is a leaf - both children are null",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = None", state: "returning" },
                { name: "dfs", args: "node = 5 (idx 3)", state: "waiting" },
                { name: "dfs", args: "node = 1", state: "waiting" },
                { name: "dfs", args: "node = 5 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "(True, 0)", state: "found" }] },
          ],
        },
        {
          title: "Leaf 3: count 0 + 0",
          body:
            "Back in the leaf at node 3, both child calls returned `(True, 0)`. First combine the counts: `0 + 0 = 0`.\n\nNothing is decided yet - the uni-value check comes next.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "active" },
              caption: "node 3 = leaf with value 5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = 5 (idx 3)", state: "active" },
                { name: "dfs", args: "node = 1", state: "waiting" },
                { name: "dfs", args: "node = 5 (root)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "children returned",
              items: [
                { name: "left_uni, left_count", value: "(True, 0)" },
                { name: "right_uni, right_count", value: "(True, 0)" },
              ],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Leaf 3 is uni-value → (True, 1)",
          body:
            "`same(node, node.left, True)`: the left child is `None` → `True`. `same(node, node.right, True)`: also `None` → `True`.\n\nBoth checks pass, so `count += 1` → 1 and the call returns `(True, 1)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "found" },
              caption: "node 3 is the first confirmed uni-value subtree",
            },
            {
              kind: "vars",
              label: "same() checks",
              items: [
                { name: "left", value: "None → True" },
                { name: "right", value: "None → True" },
                { name: "count", value: "0 + 1 = 1" },
                { name: "returns", value: "(True, 1)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Leaf 4 → (True, 1)",
          body:
            "The sibling leaf at node 4 does the identical work: children `(True, 0)` and `(True, 0)`, `count = 0`, both `same()` checks pass → `(True, 1)`.\n\nNode 1 now has both child answers: counts `1 + 1 = 2` waiting for it.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 3: "found", 4: "found" },
              caption: "nodes 3 and 4 are both done",
            },
            {
              kind: "vars",
              label: "same() checks",
              items: [
                { name: "left", value: "None → True" },
                { name: "right", value: "None → True" },
                { name: "returns", value: "(True, 1)", state: "found" },
              ],
            },
            { kind: "calc", label: "counts from both leaves", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Node 1: count 1 + 1",
          body:
            "The call at node 1 resumes with `left = (True, 1)` and `right = (True, 1)`. Combine the counts first: `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 1: "active", 3: "found", 4: "found" },
              caption: "node 1 with its finished children",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = 1", state: "active" },
                { name: "dfs", args: "node = 5 (root)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "children returned",
              items: [
                { name: "left_uni, left_count", value: "(True, 1)" },
                { name: "right_uni, right_count", value: "(True, 1)" },
              ],
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Node 1: 5 ≠ 1 → (False, 2)",
          body:
            "Now the parent check. `same(1, left child 5, True)` compares `1 == 5` → `False`, so the combined condition fails.\n\nNode 1 returns `(False, 2)`: its subtree is not uni-value, but the two leaves inside it still count. The root will need this flag.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "muted", 1: "active", 3: "found", 4: "found" },
              caption: "node 1 fails because a child holds 5",
            },
            {
              kind: "vars",
              label: "same() checks",
              items: [
                { name: "node.val", value: "1" },
                { name: "left.val", value: "5" },
                { name: "1 == 5", value: "False", state: "muted" },
                { name: "returns", value: "(False, 2)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Leaf 6 → (True, 1)",
          body:
            "The root's right subtree: node 2 has no left child, and its right child is the leaf 6. The leaf combines `0 + 0 = 0`, passes both `same()` checks → `(True, 1)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 2: "active", 3: "found", 4: "found", 6: "found" },
              caption: "node 6 = right child of node 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = 5 (idx 6)", state: "active" },
                { name: "dfs", args: "node = 5 (idx 2)", state: "waiting" },
                { name: "dfs", args: "node = 5 (root)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "returns", value: "(True, 1)", state: "found" }] },
          ],
        },
        {
          title: "Node 2: 5 == 5 → (True, 2)",
          body:
            "Node 2 has `left = (True, 0)` (no child) and `right = (True, 1)`. Combine: `0 + 1 = 1`.\n\nThen the check: left is `None` → `True`; right is 5 and `5 == 5` → `True`. Both pass → `count = 2` and it returns `(True, 2)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 2: "found", 3: "found", 4: "found", 6: "found" },
              caption: "node 2 with its right child 6 - both value 5",
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              label: "same() checks",
              items: [
                { name: "left", value: "None → True" },
                { name: "right.val", value: "5" },
                { name: "5 == 5", value: "True", state: "found" },
                { name: "returns", value: "(True, 2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root: 2 + 2 then reject",
          body:
            "The root receives `left = (False, 2)` and `right = (True, 2)`. First the counts: `2 + 2 = 4`.\n\nThen the check: the left child exists but `left_uni` is `False`, so `same()` is `False` → the root itself is not uni-value and returns `(False, 4)`. The count is already complete.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "active", 1: "muted", 2: "found", 3: "found", 4: "found", 6: "found" },
              caption: "root 5: left subtree not uni-value, right subtree uni-value",
            },
            {
              kind: "vars",
              label: "children returned",
              items: [
                { name: "left_uni, left_count", value: "(False, 2)" },
                { name: "right_uni, right_count", value: "(True, 2)" },
              ],
            },
            { kind: "calc", label: "count", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", label: "return", items: [{ name: "returns", value: "(False, 4)" }] },
          ],
        },
        {
          title: "Return dfs(root)[1] = 4",
          body:
            "`dfs(root)` is `(False, 4)` - the root's subtree is not uni-value, but it contains 4 uni-value subtrees. Index `[1]` takes the count.\n\nEvery node is visited once by `dfs`, and `same()` is O(1), so the whole run is O(n).",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 5, 5, 5, "null", 5],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "found", 6: "found" },
              caption: "4 uni-value subtrees: nodes 2, 3, 4 and 6",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
