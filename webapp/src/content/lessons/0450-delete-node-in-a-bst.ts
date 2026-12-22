import type { Lesson } from "../../lib/types";

export const deleteNodeInBST: Lesson = {
  question: 450,
  statement:
    "Given the root of a binary search tree and a `key`, delete the node whose value equals `key` and return the new root. If the key is absent, return the tree unchanged. The result must still be a valid BST - any valid shape is accepted.",
  example: {
    input: "root = [5, 3, 6, 2, 4, null, 7], key = 3",
    output: "[5, 4, 6, 2, null, null, 7]",
    explanation: "Node 3 is replaced by its inorder successor 4, and the duplicate 4 is removed from 3's right subtree.",
  },
  tags: ["Tree", "Binary Search Tree", "Binary Tree", "Recursion"],
  approaches: [
    {
      id: "rebuild",
      name: "Flatten, remove, rebuild",
      tagline: "A BST is fully described by its sorted values - delete one and rebuild a balanced tree.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = inorder(root)          # sorted",
        "remove key from values",
        "return build_balanced(values)",
        "build(lo, hi):",
        "    if lo >= hi: return None",
        "    mid = (lo + hi) // 2",
        "    node = TreeNode(values[mid])",
        "    node.left = build(lo, mid)",
        "    node.right = build(mid + 1, hi)",
        "    return node",
      ],
      code: `def delete_node(root, key):
    values = []

    def inorder(node):
        if node:
            inorder(node.left)
            values.append(node.val)
            inorder(node.right)

    inorder(root)
    if key in values:
        values.remove(key)

    def build(lo, hi):
        if lo >= hi:
            return None
        mid = (lo + hi) // 2
        node = TreeNode(values[mid])
        node.left = build(lo, mid)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(values))`,
      steps: [
        {
          title: "A BST is a sorted list in disguise",
          body:
            "Inorder traversal of a BST visits values in sorted order, so the tree and the list `[2, 3, 4, 5, 6, 7]` carry the same information. Deleting the key from the list and rebuilding is the most literal solution.\n\nThe example tree `[5, 3, 6, 2, 4, null, 7]`: 5 is the root, with left subtree 3(2, 4) and right subtree 6(null, 7).",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "active" },
              caption: "index 0 = 5 (root) · 1 = 3 (5.left) · 2 = 6 (5.right) · 3 = 2 · 4 = 4 · 6 = 7",
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Leftmost first: 2, then 3",
          body:
            "Inorder goes as far left as possible: 5 → 3 → 2, so 2 is visited first, then its parent 3. Both are appended in that order.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 1: "visited", 3: "found" },
              caption: "2 and 3 visited · the walk is done with 3's left side",
            },
            { kind: "array", label: "values (inorder so far)", values: [2, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "Then 4, then 5",
          body:
            "After 3's left subtree, 3's right child 4 is visited, and only then does the walk return to the root 5. That is why the list is sorted - everything left of a node comes before it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "found" },
            },
            { kind: "array", label: "values (inorder so far)", values: [2, 3, 4, 5], states: { 3: "found" } },
          ],
        },
        {
          title: "Finally 6, then 7",
          body:
            "The right subtree is visited in the same pattern: 6, then 7. Final list: `[2, 3, 4, 5, 6, 7]` - perfectly sorted, as promised.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "found" },
            },
            {
              kind: "array",
              label: "values",
              values: [2, 3, 4, 5, 6, 7],
              states: { 5: "found" },
              caption: "inorder of a BST is always sorted",
            },
          ],
        },
        {
          title: "Remove 3 from the list",
          body:
            "The key exists, so drop it: `[2, 4, 5, 6, 7]`. Nothing else needs to change - any BST built from these values is a correct answer.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "3 is gone · 5 values remain",
            },
          ],
        },
        {
          title: "Middle index: (0 + 5) // 2 = 2",
          body:
            "To rebuild, always take the middle value: `mid = (0 + 5) // 2 = 2`, and `values[2] = 5`. Half the values sit left of it and half right - that keeps the new tree balanced.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "0 + 5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "5 becomes the new root",
          body:
            "`TreeNode(values[2])` creates node 5 as the root of the rebuilt tree. Its left half `[2, 4]` and right half `[6, 7]` are built recursively - we are literally growing a fresh tree.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "rebuilt tree (growing)",
              values: [5],
              states: { 0: "active" },
              caption: "new root: the middle value",
            },
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
          ],
        },
        {
          title: "Left half (0, 2): mid = 1 → 4",
          body:
            "`build(0, 2)` covers `[2, 4]`. `mid = (0 + 2) // 2 = 1` → 4 becomes the left child of 5.\n\nThe recursion keeps halving, so the depth stays logarithmic.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 2: "muted", 1: "active", 0: "compare" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "0 + 2", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "rebuilt tree",
              values: [5, 4],
              states: { 0: "visited", 1: "found" },
              caption: "4 = 5.left",
            },
          ],
        },
        {
          title: "Left of that (0, 1): mid = 0 → 2",
          body:
            "`build(0, 1)` covers `[2]`. `mid = 0` → 2 becomes 4's left child. The following calls `build(0, 0)` and `build(1, 1)` are empty ranges, so they return `None`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "mid", index: 0 }],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "0 + 1", op: "//", right: "2", result: "0" },
            {
              kind: "array",
              label: "rebuilt tree",
              values: [5, 4, "null", 2],
              states: { 1: "visited", 3: "found" },
              caption: "2 = 4.left",
            },
          ],
        },
        {
          title: "Right half (3, 5): mid = 4 → 7",
          body:
            "`build(3, 5)` covers `[6, 7]`. `mid = (3 + 5) // 2 = 4` → 7 becomes 5's right child.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare", 4: "active" },
              pointers: [{ name: "mid", index: 4 }],
            },
            { kind: "calc", label: "mid = (lo + hi) // 2", left: "3 + 5", op: "//", right: "2", result: "4" },
            {
              kind: "array",
              label: "rebuilt tree",
              values: [5, 4, 7, 2],
              states: { 2: "found" },
              caption: "7 = 5.right",
            },
          ],
        },
        {
          title: "Right of that (3, 4): mid = 3 → 6",
          body:
            "`build(3, 4)` covers `[6]` → 6 becomes 7's left child.\n\nThe final tree `[5, 4, 7, 2, null, 6, null]` is a valid BST - but the shape changed completely. LeetCode accepts any valid BST.",
          pseudoLine: 8,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Pay for the simplicity",
            text: "Flattening and rebuilding touches every node: O(n) time and O(n) extra space, even though only one node had to go.",
          },
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 4, 5, 6, 7],
              states: { 3: "active", 4: "muted" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "array",
              label: "rebuilt tree",
              values: [5, 4, 7, 2, "null", 6],
              states: { 5: "found" },
              caption: "6 = 7.left",
            },
            {
              kind: "answer",
              label: "return",
              value: "[5, 4, 7, 2, null, 6, null]",
              sub: "a valid BST - shape not preserved",
            },
          ],
        },
      ],
    },
    {
      id: "recursive-successor",
      name: "Recursive successor swap",
      tagline: "Search for the key; when it has two children, copy the smallest value of the right subtree and delete the duplicate.",
      time: "O(h)",
      space: "O(h) call stack",
      pseudocode: [
        "if not root: return None",
        "if key < root.val: root.left = delete(root.left, key)",
        "elif key > root.val: root.right = delete(root.right, key)",
        "else:",
        "    if not root.left: return root.right",
        "    if not root.right: return root.left",
        "    successor = min node of root.right",
        "    root.val = successor.val",
        "    root.right = delete(root.right, successor.val)",
        "return root",
      ],
      code: `def delete_node(root, key):
    if not root:
        return None
    if key < root.val:
        root.left = delete_node(root.left, key)
    elif key > root.val:
        root.right = delete_node(root.right, key)
    else:
        if not root.left:
            return root.right
        if not root.right:
            return root.left
        successor = root.right
        while successor.left:
            successor = successor.left
        root.val = successor.val
        root.right = delete_node(root.right, successor.val)
    return root`,
      steps: [
        {
          title: "Search: 3 < 5 → go left",
          body:
            "Deleting starts like any BST lookup. Compare the key with the current node: `3 < 5`, so the node to delete can only be in the left subtree - recurse there.\n\nThe comparison happens before any move, and the same rule is reused at every level.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "root", index: 0 }],
              caption: "index 0 = 5 (root) · 1 = 3 (5.left) · 2 = 6 (5.right) · 3 = 2 · 4 = 4 · 6 = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "3" },
                { name: "root.val", value: "5" },
                { name: "3 < 5", value: "yes → left", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Found 3: it has two children",
          body:
            "The recursion lands on 3 and `key == root.val`. First the easy exits are checked: `root.left` is 2 (exists), `root.right` is 4 (exists) - neither early return fires.\n\nSo the node cannot simply be bypassed: both subtrees must survive.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "visited", 1: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "root", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "root.left", value: "2 (exists)" },
                { name: "root.right", value: "4 (exists)" },
                { name: "verdict", value: "two children", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Successor hunt starts at 4",
          body:
            "The inorder successor is the smallest value greater than 3 - the leftmost node of the right subtree. Start with `successor = root.right = 4`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 1: "visited", 4: "active" },
              pointers: [{ name: "successor", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "right", tone: "accent" }],
            },
            { kind: "vars", items: [{ name: "successor", value: "4" }] },
          ],
        },
        {
          title: "4.left is None → 4 is the successor",
          body:
            "The `while` asks for `successor.left` first: it is `None`, so the loop never runs and `successor` stays 4.\n\nNothing in the right subtree is smaller than 4 - the leftmost node is by definition the minimum.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 1: "visited", 4: "found" },
              pointers: [{ name: "successor", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "successor", value: "4" },
                { name: "successor.left", value: "None" },
                { name: "verdict", value: "stop the walk", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Copy 4 into the node",
          body:
            "Overwrite the node's value: the node at index 1 becomes 4. The BST order still holds - 4 is larger than everything on the left (2) and smaller than everything else on the right (6, 7).\n\nBut now 4 appears twice: the duplicate lives at index 4.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, 4, "null", 7],
              states: { 1: "found", 4: "compare" },
              caption: "two 4s now - the old one must be removed",
            },
            {
              kind: "vars",
              items: [
                { name: "root.val", value: "4 (was 3)" },
                { name: "duplicate at", value: "index 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Delete the duplicate from the right subtree",
          body:
            "Recurse into `root.right` looking for 4. That node is a leaf, so inside the recursive call `if not root.left` fires and returns `root.right`, which is `None`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, 4, "null", 7],
              states: { 1: "visited", 4: "active" },
              pointers: [{ name: "searching", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "delete_node", args: "root=4 (leaf), key=4", state: "active" },
                { name: "delete_node", args: "root=4, key=3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Splice it out: right child becomes None",
          body:
            "The returned `None` is assigned to `root.right` (index 1's right slot), so the duplicate disappears.\n\nFinal tree: `[5, 4, 6, 2, null, null, 7]`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, "null", "null", 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 6: "found" },
              caption: "index 4 is empty again",
            },
            {
              kind: "answer",
              label: "return",
              value: "[5, 4, 6, 2, null, null, 7]",
              sub: "O(h) time · O(h) stack",
            },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative splice",
      tagline: "Walk down with a parent pointer, then splice the successor into place - no call stack at all.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "parent, node = None, root",
        "while node and node.val != key:",
        "    parent = node",
        "    node = node.left if key < node.val else node.right",
        "if not node: return root",
        "if node.left and node.right:",
        "    succ_parent, succ = node, node.right",
        "    while succ.left:",
        "        succ_parent, succ = succ, succ.left",
        "    node.val = succ.val",
        "    node, parent = succ, succ_parent",
        "child = node.left or node.right",
        "if not parent: return child",
        "if parent.left is node: parent.left = child",
        "else: parent.right = child",
        "return root",
      ],
      code: `def delete_node(root, key):
    parent, node = None, root
    while node and node.val != key:
        parent = node
        node = node.left if key < node.val else node.right
    if not node:
        return root
    if node.left and node.right:
        succ_parent, succ = node, node.right
        while succ.left:
            succ_parent, succ = succ, succ.left
        node.val = succ.val
        node, parent = succ, succ_parent
    child = node.left or node.right
    if not parent:
        return child
    if parent.left is node:
        parent.left = child
    else:
        parent.right = child
    return root`,
      steps: [
        {
          title: "Two pointers: parent and node",
          body:
            "The recursive version uses the call stack to remember the parent of each node. Iterating does the same job with two variables: `parent` trails one step behind `node`.\n\nStart at the root with `parent = None`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              caption: "index 0 = 5 (root) · 1 = 3 · 2 = 6 · 3 = 2 · 4 = 4 · 6 = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "3" },
                { name: "parent", value: "None" },
                { name: "node", value: "5" },
              ],
            },
          ],
        },
        {
          title: "3 < 5 → step left",
          body:
            "The loop condition holds: `node` is 5 and `5 != 3`. To choose a direction, compute `3 < 5` → true → go left.\n\n`parent` becomes 5 and `node` becomes 3, its left child.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "parent", index: 0 },
                { name: "node", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3 < 5", value: "yes → left", state: "found" },
                { name: "parent", value: "5" },
                { name: "node", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Found 3: it has two children",
          body:
            "`node.val == key`, so the search stops. Check the children: `node.left` is 2 and `node.right` is 4 - both exist, so a successor is needed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 0: "visited", 1: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "2 (exists)" },
                { name: "node.right", value: "4 (exists)" },
                { name: "verdict", value: "two children", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Successor walk: succ = 4, no left child",
          body:
            "Start at `node.right = 4`, remembering its parent. Check `succ.left`: it is `None`, so the walk stops immediately - 4 is the leftmost node of the right subtree.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "null", 7],
              states: { 1: "visited", 4: "found" },
              pointers: [{ name: "succ", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "right then left while possible", tone: "accent" }],
            },
            {
              kind: "vars",
              items: [
                { name: "succ", value: "4" },
                { name: "succ.left", value: "None" },
                { name: "verdict", value: "4 is the successor", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Copy 4 up; remember the duplicate",
          body:
            "`node.val = 4` - the node at index 1 now holds 4. The stale 4 at index 4 must still be spliced out, so `node` and `parent` are re-pointed at it.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, 4, "null", 7],
              states: { 1: "found", 4: "compare" },
              caption: "index 1 holds 4, index 4 still holds 4",
            },
          ],
        },
        {
          title: "Re-point: node = duplicate, parent = its parent",
          body:
            "`node, parent = succ, succ_parent` → `node` is the duplicate 4 and `parent` is the node we just updated (also holding 4 now).\n\nFrom here on this is an ordinary one-child deletion.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, 4, "null", 7],
              states: { 1: "visited", 4: "active" },
              pointers: [
                { name: "parent", index: 1 },
                { name: "node", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "4 (index 1)" },
                { name: "node", value: "4 (index 4, duplicate)" },
              ],
            },
          ],
        },
        {
          title: "child = node.left or node.right = None",
          body:
            "Compute the replacement child before touching any pointer: both children of the duplicate are `None`, so `child = None`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, 4, "null", 7],
              states: { 4: "active" },
              pointers: [{ name: "node", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "None" },
                { name: "node.right", value: "None" },
                { name: "child", value: "None", state: "active" },
              ],
            },
          ],
        },
        {
          title: "parent.right is node → set it to child",
          body:
            "Compare the pointers: the duplicate is `parent.right` - it was the right child of the original 3 - so that link is replaced by `child = None`. If the successor had been deeper, the duplicate could have been a left child instead; the code checks both cases.\n\nFinal tree: `[5, 4, 6, 2, null, null, 7]`.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, "null", "null", 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 6: "found" },
              caption: "the duplicate slot at index 4 is gone",
            },
            {
              kind: "vars",
              items: [
                { name: "parent.right is node", value: "True", state: "found" },
                { name: "child", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "`parent` was not `None`, so the original root is returned. The whole path 5 → 3 → 4 took `O(h)` steps, and no stack was ever allocated.\n\n`O(h)` time · `O(1)` extra space - the best of the three.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 4, 6, 2, "null", "null", 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[5, 4, 6, 2, null, null, 7]",
              sub: "O(h) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
