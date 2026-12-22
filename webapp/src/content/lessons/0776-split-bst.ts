import type { Lesson } from "../../lib/types";

export const splitBST: Lesson = {
  question: 776,
  statement:
    "Given the `root` of a binary search tree and an integer `target`, split the tree into two BSTs: one containing every node with value `<= target`, the other every node with value `> target`. Preserve as much of the original structure as possible and return the two roots as `[smaller, greater]`.",
  example: {
    input: "root = [4,2,6,1,3,5,7], target = 2",
    output: "[[2,1],[4,3,6,null,null,5,7]]",
    explanation:
      "2 and its left child 1 form the smaller tree. In the greater tree 4 keeps 3 (was 2's right child) on the left, while 6 with 5 and 7 is untouched.",
  },
  tags: ["Tree", "Binary Search Tree", "Recursion"],
  approaches: [
    {
      id: "flatten-rebuild",
      name: "Rebuild from a value list",
      tagline: "Ignore the shape: read the values, split them by target, and build two fresh BSTs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = inorder(root)              # sorted ascending",
        "small = [v for v in values if v <= target]",
        "big   = [v for v in values if v > target]",
        "return build(small), build(big)",
        "",
        "build(values):                      # values are sorted",
        "    if empty: return None",
        "    mid = len(values) // 2",
        "    node = TreeNode(values[mid])",
        "    node.left, node.right = build(left half), build(right half)",
        "    return node",
      ],
      code: `def split_bst(root, target):
    values = inorder(root)
    small = [v for v in values if v <= target]
    big = [v for v in values if v > target]
    return build(small), build(big)

def inorder(node):
    if node is None:
        return []
    return inorder(node.left) + [node.val] + inorder(node.right)

def build(values):
    if not values:
        return None
    mid = len(values) // 2
    node = TreeNode(values[mid])
    node.left = build(values[:mid])
    node.right = build(values[mid + 1:])
    return node`,
      steps: [
        {
          title: "Inorder of a BST is sorted",
          body:
            "The easy way out: ignore the tree shape, read the values in inorder - for a BST that is sorted: `[1, 2, 3, 4, 5, 6, 7]` - then split the list and rebuild.\n\nIt returns a correct pair of BSTs, but not the original structure.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "inorder(root)",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              caption: "left subtree first, then the node, then the right subtree",
            },
            { kind: "vars", items: [{ name: "target", value: "2" }] },
          ],
        },
        {
          title: "Split at the target: ≤ 2 vs > 2",
          body:
            "Filter the sorted list: `1, 2` are ≤ 2 (small), `3, 4, 5, 6, 7` are > 2 (big).\n\nBoundary check: `2 ≤ 2` is True and the next value `3 > 2` is True - the cut sits right after index 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdictText: "first value above target" },
            {
              kind: "vars",
              items: [
                { name: "small", value: "[1, 2]" },
                { name: "big", value: "[3, 4, 5, 6, 7]" },
              ],
            },
          ],
        },
        {
          title: "Small: mid = 2 // 2 = 1",
          body:
            "`build` takes the middle element as root so the tree stays balanced. For `[1, 2]`: `len = 2`, `mid = 2 // 2 = 1`, so the root is `values[1] = 2`.\n\nThe left slice `[1]` is still to be built.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "small values", values: [1, 2], pointers: [{ name: "mid", index: 1, tone: "mint" }] },
            { kind: "calc", left: "len([1, 2])", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "root", value: "values[1] = 2", state: "new" }] },
          ],
        },
        {
          title: "Small tree: [1] hangs left of 2",
          body:
            "The left slice `[1]` builds a leaf 1 and attaches it as 2's left child. The right slice is empty, so the small tree is just `[2, 1]` - a valid BST with all values ≤ 2.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "small tree (level order)",
              values: [2, 1],
              indexLabels: ["root", "L"],
              states: { 0: "found", 1: "found" },
              caption: "2 at the root, 1 on the left - 1 < 2 keeps the BST property",
            },
          ],
        },
        {
          title: "Big: mid = 5 // 2 = 2 → root 5",
          body:
            "For `[3, 4, 5, 6, 7]`: `len = 5`, `mid = 5 // 2 = 2`, so the root is `values[2] = 5`.\n\nThe left slice `[3, 4]` and the right slice `[6, 7]` are built recursively.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "big values", values: [3, 4, 5, 6, 7], pointers: [{ name: "mid", index: 2, tone: "mint" }] },
            { kind: "calc", left: "len([3, 4, 5, 6, 7])", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "root", value: "values[2] = 5", state: "new" }] },
          ],
        },
        {
          title: "Big children: 4(3) and 7(6)",
          body:
            "`[3, 4]` gives root 4 with left child 3; `[6, 7]` gives root 7 with left child 6. Level order of the big tree: `[5, 4, 7, 3, null, 6]`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "big tree (level order)",
              values: [5, 4, 7, 3, "null", 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return both roots",
          body:
            "The result is `([2, 1], [5, 4, 7, 3, null, 6])` - two valid BSTs, all small values on the left of the split and all big ones on the right.\n\nBut the expected answer keeps the original shape: `[[2, 1], [4, 3, 6, null, null, 5, 7]]`. Rebuilding is easy to write and throws that structure away.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "small", values: [2, 1], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "big", values: [5, 4, 7, 3, "null", 6], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[[2,1],[5,4,7,3,null,6]]", sub: "valid BSTs, but the shape changed" },
          ],
        },
      ],
    },
    {
      id: "recursive-split",
      name: "Recursive split",
      tagline: "Compare each node with the target, recurse into the one child that can cross the boundary, and reattach.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "split(node):",
        "    if node is None: return None, None",
        "    if node.val <= target:",
        "        small, big = split(node.right)",
        "        node.right = small",
        "        return node, big",
        "    else:",
        "        small, big = split(node.left)",
        "        node.left = big",
        "        return small, node",
      ],
      code: `def split_bst(root, target):
    if root is None:
        return None, None
    if root.val <= target:
        small, big = split_bst(root.right, target)
        root.right = small
        return root, big
    else:
        small, big = split_bst(root.left, target)
        root.left = big
        return small, root`,
      steps: [
        {
          title: "split(4): compare 4 with 2",
          body:
            "Call `split` on the root. First compute the comparison: `4 <= 2` is False.\n\nNothing is decided yet - the result of the comparison picks the branch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "split(4)", state: "active" }],
            },
            { kind: "calc", left: "4", op: "≤", right: "2", result: "False", verdictText: "4 belongs to the greater tree" },
          ],
        },
        {
          title: "4 > 2 → recurse into the left child",
          body:
            "4 goes to the greater tree, but its **left subtree** may still contain values ≤ 2 - so it must be split too. Call `split(4.left = 2)` and wait for its answer.\n\nOnly one child is ever recursed into: the one on the boundary side.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "split(2)", state: "active" },
                { name: "split(4)", args: "waiting for the small part of 2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "split(2): compare 2 with 2",
          body: "Compute the comparison for the next node: `2 <= 2` is True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdictText: "2 belongs to the smaller tree" },
          ],
        },
        {
          title: "2 ≤ 2 → recurse into the right child",
          body:
            "2 stays in the smaller tree, but its right subtree (3) may contain values > 2 that must leave. Note what is **not** touched: 2's left subtree is entirely < 2, so 1 rides along untouched.\n\nCall `split(2.right = 3)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "muted", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "split(3)", state: "active" },
                { name: "split(2)", args: "waiting for the big part of 3", state: "waiting" },
                { name: "split(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "split(3): compare 3 with 2",
          body: "Compute: `3 <= 2` is False - 3 belongs to the greater tree.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False", verdictText: "3 belongs to the greater tree" },
          ],
        },
        {
          title: "3 > 2 → split(None) returns (None, None)",
          body:
            "3's left child is `None`, so the recursive call hits the base case: nothing smaller below 3, nothing greater either - `(None, None)`.\n\nThe empty tree splits into two empty trees.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 4: "active" },
              caption: "3's left child is empty - nothing to split below it",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "split(None)", args: "returns (None, None)", state: "returning" },
                { name: "split(3)", state: "waiting" },
                { name: "split(2)", state: "waiting" },
                { name: "split(4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind 3: return (None, 3)",
          body:
            "Back in `split(3)`: `small, big = (None, None)`, so `3.left = big = None` (it already was). Return `small, node = (None, 3)`.\n\n3 is entirely in the greater tree.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "split(3)", args: "returns (None, 3)", state: "returning" },
                { name: "split(2)", state: "waiting" },
                { name: "split(4)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "small", value: "None", state: "muted" },
                { name: "big", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind 2: 2.right = None → return (2, 3)",
          body:
            "`split(2)` now has `small, big = (None, 3)`. It reattaches: `2.right = small = None` - the 2 → 3 link is cut. Then it returns `(2, 3)`.\n\n2 keeps its left child 1, so the smaller tree already looks like `[2, 1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "found", 3: "found", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "cut", tone: "muted" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "split(2)", args: "returns (2, 3)", state: "returning" },
                { name: "split(4)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "small", value: "2", state: "found" }, { name: "big", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Unwind 4: 4.left = 3 → return (2, 4)",
          body:
            "`split(4)` receives `(2, 3)` and reattaches the big part of the left subtree: `4.left = 3`. Then it returns `(2, 4)`.\n\n4's right side - 6 with 5 and 7 - was never visited: every value there is already > 4 > 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "muted", 4: "found", 2: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "split(4)", args: "returns (2, 4)", state: "returning" }],
            },
          ],
        },
        {
          title: "Answer: [2, 1] and [4, 3, 6, null, null, 5, 7]",
          body:
            "The recursion only ever followed one path - 4 → 2 → 3 - and repaired the links on the way back up. Everything off the path stayed attached where it was.\n\nBoth trees are BSTs: all values in the left one are ≤ 2, all values in the right one are > 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "smaller tree",
              values: [2, 1],
              indexLabels: ["root", "L"],
              states: { 0: "found", 1: "found" },
              caption: "small tree: 2 keeps its left child 1 - every value ≤ 2",
            },
            {
              kind: "array",
              label: "greater tree",
              values: [4, 3, 6, "null", "null", 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
              caption: "big tree: 4 with left 3; 6 with 5 and 7 untouched - every value > 2",
            },
            { kind: "answer", label: "return", value: "[[2,1],[4,3,6,null,null,5,7]]", sub: "O(h) time · O(h) stack space" },
          ],
        },
      ],
    },
    {
      id: "iterative-two-tails",
      name: "Iterative split",
      tagline: "Walk one path with a tail pointer for each side - every node is spliced onto its chain, no recursion.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "small_head = small_tail = Node(0)      # dummies",
        "big_head = big_tail = Node(0)",
        "node = root",
        "while node:",
        "    if node.val <= target:",
        "        small_tail.right = node; small_tail = node; node = node.right",
        "    else:",
        "        big_tail.left = node; big_tail = node; node = node.left",
        "small_tail.right = None",
        "big_tail.left = None",
        "return small_head.right, big_head.right",
      ],
      code: `def split_bst(root, target):
    small_head = small_tail = TreeNode(0)
    big_head = big_tail = TreeNode(0)
    node = root
    while node:
        if node.val <= target:
            small_tail.right = node
            small_tail = node
            node = node.right
        else:
            big_tail.left = node
            big_tail = node
            node = node.left
    small_tail.right = None
    big_tail.left = None
    return small_head.right, big_head.right`,
      steps: [
        {
          title: "Two chains with dummy heads",
          body:
            "Same idea as the recursion, but with pointers instead of a call stack: walk down the boundary path and splice each node onto the tail of its chain - small nodes via `right`, big nodes via `left`.\n\nThe dummies make the first splice identical to every other one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "small chain", value: "dummy" },
                { name: "big chain", value: "dummy" },
              ],
            },
          ],
        },
        {
          title: "node = 4: is 4 ≤ 2?",
          body: "Compute the comparison at the root: `4 <= 2` is False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "2", result: "False", verdictText: "goes to the big chain" },
          ],
        },
        {
          title: "4 joins the big chain → descend left",
          body:
            "`big_tail.left = 4`, the tail becomes 4, and `node` moves to `4.left = 2`.\n\nThe big chain is `dummy → left 4` so far.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "big chain", value: "dummy → 4", state: "new" }, { name: "small chain", value: "dummy" }] },
          ],
        },
        {
          title: "node = 2: is 2 ≤ 2?",
          body: "Compute: `2 <= 2` is True - 2 belongs to the smaller tree.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "2", result: "True", verdictText: "goes to the small chain" },
          ],
        },
        {
          title: "2 joins the small chain → descend right",
          body:
            "`small_tail.right = 2`, tail becomes 2, and `node` moves to `2.right = 3`.\n\n2 brings its left child 1 with it - the small chain already holds the whole `[2, 1]` tree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "found", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "vars", items: [{ name: "small chain", value: "dummy → 2 (with 1)", state: "new" }, { name: "big chain", value: "dummy → 4" }] },
          ],
        },
        {
          title: "node = 3: is 3 ≤ 2?",
          body: "Compute: `3 <= 2` is False - 3 must leave the small tree.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False", verdictText: "goes to the big chain" },
          ],
        },
        {
          title: "3 joins the big chain - 4.left is overwritten",
          body:
            "`big_tail` is 4, so `4.left = 3` **replaces** the old 4 → 2 link - that overwrite is the detach. Tail becomes 3, and `node` moves to `3.left = None`, ending the loop.\n\nWithout the splice, 2 would still be reachable from 4.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 4: "visited" },
              connectors: [{ from: 0, to: 4, label: "4.left = 3", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "big chain", value: "dummy → 4 → left 3", state: "new" }, { name: "node", value: "None" }] },
          ],
        },
        {
          title: "Close the tails: 2.right = None",
          body:
            "2's right pointer still points at 3, which now lives in the other tree. `small_tail.right = None` cuts it; `big_tail.left` (3's left) is already None.\n\nResult: the two chains are now clean, separate trees.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3, 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "found", 3: "found", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "cut", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "small_tail.right", value: "3 → None" },
                { name: "big_tail.left", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Return the two trees",
          body:
            "`small_head.right` is 2 and `big_head.right` is 4 - the same pair as the recursive version, with no call stack at all.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "smaller tree",
              values: [2, 1],
              indexLabels: ["root", "L"],
              states: { 0: "found", 1: "found" },
              caption: "small tree: 2 with left child 1 - every value ≤ 2",
            },
            {
              kind: "array",
              label: "greater tree",
              values: [4, 3, 6, "null", "null", 5, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found" },
              caption: "big tree: 4 with left 3; 6 with 5 and 7 untouched - every value > 2",
            },
            { kind: "answer", label: "return", value: "[[2,1],[4,3,6,null,null,5,7]]", sub: "O(h) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
