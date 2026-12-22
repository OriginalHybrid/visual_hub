import type { Lesson } from "../../lib/types";

export const balanceABinarySearchTree: Lesson = {
  question: 1382,
  statement:
    "Given the `root` of a binary search tree, return a height-balanced binary search tree with the same values. A tree is height-balanced when, at every node, the depths of its two subtrees differ by at most 1. Any valid answer is accepted.",
  example: {
    input: "root = [1, null, 2, null, 3, null, 4]",
    output: "[2, 1, 3, null, null, null, 4]",
    explanation:
      "One valid answer. The chain 1 → 2 → 3 → 4 becomes a tree of depth 3 - any height-balanced BST with the values 1..4 is accepted.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree", "Divide and Conquer"],
  approaches: [
    {
      id: "inorder-recursive",
      name: "In-order + rebuild",
      tagline: "Read the values in order, then make the middle of each range the root - both halves balance by construction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "inorder(node):",
        "    if node is None: return",
        "    inorder(node.left)",
        "    values.append(node.val)",
        "    inorder(node.right)",
        "build(lo, hi):",
        "    if lo > hi: return None",
        "    mid = (lo + hi) // 2",
        "    node = TreeNode(values[mid])",
        "    node.left = build(lo, mid - 1)",
        "    node.right = build(mid + 1, hi)",
        "    return node",
        "return build(0, len(values) - 1)",
      ],
      code: `def balance_bst(root):
    values = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        node = TreeNode(values[mid])
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node
    return build(0, len(values) - 1)`,
      steps: [
        {
          title: "In-order of a BST is sorted",
          body:
            "A BST keeps smaller values on the left and larger on the right, so an in-order walk (left, node, right) visits the values in ascending order.\n\nThat is the whole trick: we only need the sorted values - then we can rebuild any shape we like.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "a right chain: every node is its parent's right child",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "No left child → visit 1",
          body:
            "At node 1, `node.left` is None, so the recursive call returns immediately. 1 is appended, and the walk moves to the right child 2.\n\nOn this chain every left child is empty, so the visits will simply come out top to bottom.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "1 recorded · next is 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(2)", state: "active" },
                { name: "inorder(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "values", value: "[1]" }] },
          ],
        },
        {
          title: "values = [1, 2, 3, 4]",
          body:
            "The same three lines repeat at 2, 3 and 4: each node has no left child, so each is appended and the walk goes right.\n\nAfter 4's empty right child the recursion unwinds with the full sorted list - exactly the in-order sequence.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(4)", state: "returning" },
                { name: "inorder(3)", state: "waiting" },
                { name: "inorder(2)", state: "waiting" },
                { name: "inorder(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "build(0, 3): mid = 1",
          body:
            "Now rebuild. The midpoint of the whole range becomes the root - that is what keeps both sides equally deep.\n\n`mid = (0 + 3) // 2 = 1`, so `values[1] = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 3",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "mid = 1 → values[1] = 2",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "build(0, 3)", state: "active" }] },
          ],
        },
        {
          title: "2 becomes the root",
          body:
            "`node = TreeNode(values[1])` creates 2. Then the left half `[0..0]` is built first - one value, so it can only become 1.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [{ label: "2", state: "active" }],
              caption: "2 is the root of the rebuilt tree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 0)", state: "active" },
                { name: "build(0, 3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left [0..0]: mid = 0",
          body: "Inside the left call `lo = hi = 0`, so `mid = (0 + 0) // 2 = 0` → `values[0] = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 0",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "mid = 0 → values[0] = 1",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 1: "found" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
          ],
        },
        {
          title: "1 attaches as 2's left child",
          body:
            "Node 1 is created. Its own ranges `[0..-1]` and `[1..0]` are both empty (`lo > hi`), so both children are None and the call returns 1.\n\nThe parent assigns it: `node.left = build(0, 0)` makes 1 the left child of 2.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
              ],
              caption: "2 with its left child 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 0)", state: "returning" },
                { name: "build(0, 3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "2.left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right [2..3]: mid = 2",
          body:
            "Back at the root call, the right half is `[2..3]`: `mid = (2 + 3) // 2 = 2` → `values[2] = 3`.\n\nThere are two values, so the extra one lands on the right - the depths still differ by at most 1.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "2 + 3",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "mid = 2 → values[2] = 3",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
          ],
        },
        {
          title: "3 is 2's right child",
          body:
            "3 is created and attached: `node.right = build(2, 3)` → 2.right = 3. Its left range `[2..1]` is empty, so the next call is the right one `[3..3]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
              caption: "2 with both children, 1 and 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(3, 3)", state: "active" },
                { name: "build(2, 3)", state: "waiting" },
                { name: "build(0, 3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "2.right", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Last value: mid = 3",
          body:
            "`[3..3]`: `mid = (3 + 3) // 2 = 3` → `values[3] = 4`. Both children are empty ranges, so 4 becomes a leaf and is returned to 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 3",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "mid = 3 → values[3] = 4",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "mid", index: 3 }],
              window: { from: 3, to: 3 },
            },
          ],
        },
        {
          title: "Unwind: the balanced tree",
          body:
            "4 returns to 3, 3 returns to 2, 2 returns to the top. Every range was split as evenly as possible, so at every node the two subtrees differ in depth by at most 1.\n\nLevel order: `[2, 1, 3, null, null, null, 4]`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "balanced tree",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 2, side: "R", state: "found" },
              ],
              caption: "depth 2 on both sides of the root",
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 1, 3, null, null, null, 4]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-stacks",
      name: "Iterative stacks",
      tagline: "Both halves - the in-order walk and the rebuild - run with explicit worklists instead of recursion.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values, stack, node = [], [], root",
        "while node or stack:",
        "    while node: stack.append(node); node = node.left",
        "    node = stack.pop()",
        "    values.append(node.val)",
        "    node = node.right",
        "root = TreeNode(values[(len(values) - 1) // 2])",
        "todo = [(root, 0, len(values) - 1)]",
        "while todo:",
        "    node, lo, hi = todo.pop()",
        "    mid = (lo + hi) // 2",
        "    if lo < mid:",
        "        node.left = TreeNode(values[(lo + mid - 1) // 2])",
        "        todo.append((node.left, lo, mid - 1))",
        "    if mid < hi:",
        "        node.right = TreeNode(values[(mid + 1 + hi) // 2])",
        "        todo.append((node.right, mid + 1, hi))",
        "return root",
      ],
      code: `def balance_bst(root):
    values, stack, node = [], [], root
    while node or stack:            # in-order without recursion
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        values.append(node.val)
        node = node.right
    root = TreeNode(values[(len(values) - 1) // 2])
    todo = [(root, 0, len(values) - 1)]
    while todo:                     # rebuild without recursion
        node, lo, hi = todo.pop()
        mid = (lo + hi) // 2
        if lo < mid:
            node.left = TreeNode(values[(lo + mid - 1) // 2])
            todo.append((node.left, lo, mid - 1))
        if mid < hi:
            node.right = TreeNode(values[(mid + 1 + hi) // 2])
            todo.append((node.right, mid + 1, hi))
    return root`,
      steps: [
        {
          title: "Walk left with an explicit stack",
          body:
            "Recursion keeps its own stack of pending calls; here we manage it ourselves. `node` starts at the root and the stack is empty.\n\nRule: push while you can still go left, then pop one node and visit it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "the input tree - a right chain",
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "node", value: "1" }] },
          ],
        },
        {
          title: "Push 1 - it has no left child",
          body:
            "`while node` pushes 1, then `node = node.left` is None and the inner loop ends. Stack: [1], node: None.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "the input tree - a right chain",
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Pop 1 and record it",
          body:
            "`node = stack.pop()` returns 1, `values.append(1)` records it, and `node = node.right` moves to 2. Stack is empty again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "1 recorded · next is 2",
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "values", value: "[1]" }, { name: "node", value: "2" }] },
          ],
        },
        {
          title: "Repeat → values = [1, 2, 3, 4]",
          body:
            "2, 3 and 4 each have no left child: each is pushed, popped, appended, and followed right. When 4's right child is None and the stack is empty, the outer loop ends.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "values", values: [1, 2, 3, 4] },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Seed the worklist: root = values[1]",
          body:
            "Same midpoint rule, different machinery. `(len(values) - 1) // 2 = (4 - 1) // 2 = 1`, so 2 is the root.\n\nThe worklist holds `(node, lo, hi)` tuples - each one is a subtree still waiting to be filled.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "root index",
              left: "4 − 1",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "values[1] = 2",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 1: "active" },
              pointers: [{ name: "root", index: 1 }],
            },
            { kind: "vars", items: [{ name: "todo", value: "[(2, 0, 3)]" }] },
          ],
        },
        {
          title: "Pop (2, 0, 3): mid = 1",
          body:
            "Each tuple says which node and which value range belong to it. `mid = (0 + 3) // 2 = 1` is the node's own rank - already used.\n\nLeft range `[0..0]` and right range `[2..3]` are the two children to create.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 3",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "left [0..0] · right [2..3]",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 1: "found" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "todo", value: "[]" }] },
          ],
        },
        {
          title: "Left child: 1 = values[0]",
          body:
            "`lo < mid` is True: the left child is `values[(lo + mid - 1) // 2] = values[0] = 1`, and `(1, 0, 0)` is pushed for later.\n\nOne tuple in, one child out - the worklist grows by exactly one.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "left index",
              left: "(0 + 1) − 1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "values[0] = 1",
            },
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "active" },
              ],
              caption: "1 is being attached as 2's left child",
            },
            { kind: "vars", items: [{ name: "todo", value: "[(1, 0, 0)]" }] },
          ],
        },
        {
          title: "Right child: 3 = values[2]",
          body:
            "`mid < hi` is True as well: right child is `values[(mid + 1 + hi) // 2] = values[(2 + 3) // 2] = values[2] = 3`, pushed as `(3, 2, 3)`.\n\nIt was pushed last, so LIFO pops it first.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "right index",
              left: "2 + 3",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "values[2] = 3",
            },
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
              caption: "3 is being attached as 2's right child",
            },
            { kind: "vars", items: [{ name: "todo", value: "[(1, 0, 0), (3, 2, 3)]" }] },
          ],
        },
        {
          title: "Pop (3, 2, 3): mid = 2",
          body:
            "The right tuple was pushed last, so LIFO pops it first: `mid = (2 + 3) // 2 = 2` → 3's rank. `lo < mid` is False (no left child), `mid < hi` is True - one more child on the right.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "2 + 3",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "right [3..3] remains",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "todo", value: "[(1, 0, 0)]" }] },
          ],
        },
        {
          title: "4 becomes 3's right child",
          body:
            "`mid < hi` still holds for `(3, 2, 3)`: `values[(3 + 3) // 2] = values[3] = 4` is attached on the right and `(4, 3, 3)` is pushed.\n\nWhen it pops, its range is a single value again - nothing more is created.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "tree built so far",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 2, side: "R", state: "active" },
              ],
              caption: "4 is being attached as 3's right child",
            },
            { kind: "vars", items: [{ name: "todo", value: "[(1, 0, 0), (4, 3, 3)]" }] },
          ],
        },
        {
          title: "Two single-value pops",
          body:
            "The worklist still holds `(4, 3, 3)` and `(1, 0, 0)`. Each pops with `lo = mid = hi`, so neither branch fires and nothing is created.\n\nWorklist empty - the rebuild is done.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 3",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "lo = mid = hi → no children",
            },
            { kind: "vars", items: [{ name: "todo", value: "[(4, 3, 3), (1, 0, 0)] → []" }] },
          ],
        },
        {
          title: "Return root 2",
          body:
            "Worklist empty, every value used once: return the tree rooted at 2. No recursion anywhere - the two lists replaced the call stack.\n\nSame O(n) time and O(n) space, but the depth of the tree can no longer overflow Python's recursion limit.",
          pseudoLine: 18,
          codeLine: 21,
          visual: [
            {
              kind: "tree",
              label: "balanced tree",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 2, side: "R", state: "found" },
              ],
              caption: "depth 2 on both sides of the root",
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 1, 3, null, null, null, 4]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "vine-rotations",
      name: "Vine + rotations",
      tagline: "Rotate the tree into a sorted right spine, then fold it back up into a perfect shape - no value array at all.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "pseudo.right = root; tail, n = pseudo, 0",
        "while tail.right:               # 1) flatten into a right vine",
        "    if tail.right.left: rotate right",
        "    else: tail = tail.right; n += 1",
        "m = largest 2^h - 1 that is <= n",
        "compress(n - m)                 # 2) rotate pairs left",
        "while m > 1:",
        "    m //= 2",
        "    compress(m)",
        "return pseudo.right",
        "compress(count):",
        "    scanner = pseudo",
        "    for _ in range(count):",
        "        child = scanner.right",
        "        scanner.right = child.right",
        "        child.right = scanner.left",
        "        scanner.left = child",
      ],
      code: `def balance_bst(root):
    pseudo = TreeNode(0)
    pseudo.right = root
    tail, n = pseudo, 0
    while tail.right:               # 1) flatten into a right vine
        if tail.right.left:
            temp = tail.right
            tail.right = temp.left
            temp.left = tail.right.right
            tail.right.right = temp
        else:
            tail = tail.right
            n += 1
    m = 1
    while m * 2 <= n + 1:            # largest 2^h - 1 <= n
        m *= 2
    m -= 1
    def compress(count):            # 2) rotate pairs left
        scanner = pseudo
        for _ in range(count):
            child = scanner.right
            scanner.right = child.right
            scanner = scanner.right
            child.right = scanner.left
            scanner.left = child
    compress(n - m)
    while m > 1:
        m //= 2
        compress(m)
    return pseudo.right`,
      steps: [
        {
          title: "Rotations keep the in-order order",
          body:
            "A rotation moves a node up or down without changing the in-order sequence. So we can reshape the tree freely - its sorted order survives.\n\nThe plan: rotate everything into one right-pointing vine, then fold the vine into a balanced tree with measured rotations. No array of values is ever built.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "input tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "a right chain: every node is its parent's right child",
            },
          ],
        },
        {
          title: "Flatten to a vine: 1 → 2 → 3 → 4",
          body:
            "While a node has a left child, rotate it to the right; otherwise advance `tail` and count it. This input is already a right chain, so nothing rotates - `tail` walks all four nodes and `n = 4`.\n\nOn a bushy tree the rotations would run first, but the result is always a right spine in sorted order.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "vine (right spine)",
              nodes: [1, 2, 3, 4],
              states: { 3: "active" },
              pointers: [{ name: "tail", index: 3 }],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "m = largest 2^h − 1 ≤ 4",
          body:
            "A perfect tree with h levels holds `2^h - 1` nodes. Double `m` while `m * 2 <= n + 1`: 1 → 2 (2 ≤ 5) → 4 (4 ≤ 5), and 8 > 5 stops. Then `m = 4 - 1 = 3`.\n\nThe extra `n - m = 1` node is compressed first; afterwards each round halves m and compresses again.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "doubling", value: "1 → 2 → 4  (8 > 5 stops)" },
                { name: "n", value: "4" },
              ],
            },
            { kind: "calc", label: "m", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "compress(1): rotate 1 under 2",
          body:
            "A compression left-rotates pairs along the vine: `child = 1`, then `pseudo.right = child.right = 2`, and 1 hangs below 2 as its left child.\n\nThe vine becomes 2 → 3 → 4, with `2.left = 1`.",
          pseudoLine: 17,
          codeLine: 25,
          visual: [
            {
              kind: "list",
              label: "vine (right spine)",
              nodes: [2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "2.left", value: "1", state: "new" }] },
          ],
        },
        {
          title: "m = 3 // 2 = 1",
          body:
            "The loop `while m > 1` halves m and compresses again: `m = 3 // 2 = 1`, one more compression of 1 pair.",
          pseudoLine: 8,
          codeLine: 28,
          visual: [
            { kind: "calc", left: "3", op: "//", right: "2", result: "1" },
            {
              kind: "list",
              label: "vine (right spine)",
              nodes: [2, 3, 4],
            },
            { kind: "vars", items: [{ name: "2.left", value: "1" }] },
          ],
        },
        {
          title: "compress(1): rotate 2 under 3",
          body:
            "Rotate again: `child = 2`, `pseudo.right = 3`, and 2 becomes 3's left child - carrying 1 with it.\n\nThe vine is now 3 → 4, and `m = 1` ends the loop.",
          pseudoLine: 17,
          codeLine: 25,
          visual: [
            {
              kind: "list",
              label: "vine (right spine)",
              nodes: [3, 4],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "3.left", value: "2", state: "new" },
                { name: "2.left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return the balanced tree",
          body:
            "The right spine is now the root path: 3 on top, 2 on its left (with 1 below), 4 on its right. Every rotation was O(1) and nothing was copied.\n\nLevel order: `[3, 2, 4, 1]` - a different valid answer than the array version.",
          pseudoLine: 10,
          codeLine: 30,
          visual: [
            {
              kind: "tree",
              label: "balanced tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "4", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L", state: "found" },
              ],
              caption: "3 on top · 2 and 1 on the left · 4 on the right",
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 2, 4, 1]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
