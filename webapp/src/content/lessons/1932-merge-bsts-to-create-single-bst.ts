import type { Lesson } from "../../lib/types";

export const mergeBSTsToCreateSingleBST: Lesson = {
  question: 1932,
  statement:
    "You are given `n` BSTs, each represented by its root. In one operation, pick a leaf of one tree whose value equals the root of another tree and replace that leaf with the other tree (then remove it from the list). After `n − 1` operations, return the root of the single merged BST, or `null` if it is impossible.",
  example: {
    input: "trees = [[2,1],[3,2,5],[5,4]]",
    output: "[3,2,5,1,null,4]",
    explanation: "Leaf 2 of [3,2,5] matches root 2, and leaf 5 matches root 5; the merged tree is a valid BST.",
  },
  tags: ["Tree", "Binary Search Tree", "Hash Table", "Depth-First Search"],
  approaches: [
    {
      id: "merge-then-inorder",
      name: "Merge + inorder check",
      tagline: "Find the one root that is nobody's leaf, graft every matching tree, then check the inorder walk is sorted.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "roots = {tree root value: tree}",
        "leaves = every child value",
        "starts = roots that are not leaves",
        "if len(starts) != 1: return None",
        "root = the only start; remove it from roots",
        "graft(node):",
        "    for each child slot of node:",
        "        if child is a leaf and its value is in roots:",
        "            replace child by that tree; remove from roots",
        "        recurse into the child",
        "inorder(root) -> order",
        "return root if roots empty and order strictly increasing",
      ],
      code: `def can_merge(trees):
    roots = {t.val: t for t in trees}
    leaves = {c.val for t in trees for c in (t.left, t.right) if c}
    starts = [t for t in trees if t.val not in leaves]
    if len(starts) != 1:
        return None
    root = starts.pop()
    del roots[root.val]

    def graft(node):
        if not node:
            return
        for side in ("left", "right"):
            child = getattr(node, side)
            if child and not child.left and not child.right and child.val in roots:
                setattr(node, side, roots.pop(child.val))
            graft(getattr(node, side))

    graft(root)

    order = []
    def inorder(node):
        if node:
            inorder(node.left)
            order.append(node.val)
            inorder(node.right)
    inorder(root)
    return root if not roots and all(a < b for a, b in zip(order, order[1:])) else None`,
      steps: [
        {
          title: "Map root values to trees",
          body:
            "First the bookkeeping: `roots[v]` remembers which tree has root value `v`. Root values are unique across the input, so the lookup is clean.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "tree A",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
              ],
            },
            {
              kind: "tree",
              label: "tree B",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "tree C",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
              ],
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "2", value: "[2,1]" },
                { key: "3", value: "[3,2,5]" },
                { key: "5", value: "[5,4]" },
              ],
            },
          ],
        },
        {
          title: "Every child is a leaf",
          body:
            "A tree can only be grafted where a leaf sits. Each input tree has depth at most 2 - a root plus children - so the leaves are exactly all child values: `{1, 2, 4, 5}`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree A",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L", state: "found" },
              ],
            },
            {
              kind: "tree",
              label: "tree B",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
              ],
            },
            {
              kind: "tree",
              label: "tree C",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "leaves", value: "{1, 2, 4, 5}" }] },
          ],
        },
        {
          title: "Only 3 can be the final root",
          body:
            "The final root is nobody's child. Roots 2 and 5 appear as leaves, so they must be grafted somewhere; 3 does not.\n\nExactly one start remains: `starts = [3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "2", value: "[2,1]", state: "muted" },
                { key: "3", value: "[3,2,5]", state: "found" },
                { key: "5", value: "[5,4]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "starts", value: "[3]" }] },
          ],
        },
        {
          title: "Start from 3",
          body:
            "`root = 3` and it is removed from the map - a tree is never grafted into itself. What remains in `roots` is exactly the set of trees still to attach.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "2", value: "[2,1]" },
                { key: "5", value: "[5,4]" },
              ],
            },
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Leaf 2 matches a root → graft",
          body:
            "The left child 2 is a leaf and `2` is in `roots`, so that leaf is replaced by tree [2,1] and popped from the map.\n\nThe merged tree becomes `[3,2,5,1]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "grafted",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L" },
              ],
            },
            { kind: "hash", label: "roots", entries: [{ key: "5", value: "[5,4]" }] },
          ],
        },
        {
          title: "Leaf 5 matches a root → graft",
          body:
            "The right child 5 is also a leaf and `5` is still in `roots`: tree [5,4] replaces it.\n\nNow `roots` is empty and the merged tree is `[3,2,5,1,null,4]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
              ],
            },
            {
              kind: "tree",
              label: "grafted",
              nodes: [
                { label: "5", state: "found" },
                { label: "4", parent: 0, side: "L" },
              ],
            },
            { kind: "hash", label: "roots", entries: [], emptyHint: "every tree attached" },
          ],
        },
        {
          title: "Inorder: 1 2 3 4 5",
          body:
            "A binary tree is a BST exactly when its inorder walk is strictly increasing. Walking `3(2(1), 5(4))` collects `1, 2, 3, 4, 5` - each value larger than the one before.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "1 < 2 < 3 < 4 < 5",
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "Both conditions hold - every tree was consumed and the inorder is sorted - so the merged root is the answer. Attaching at the wrong leaf would break the sorted order and return `null`.",
          pseudoLine: 12,
          codeLine: 28,
          visual: [
            { kind: "answer", label: "return", value: "[3,2,5,1,null,4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "merge-with-bounds",
      name: "Merge with BST bounds",
      tagline: "Carry an allowed (low, high) interval down the merged tree so an invalid graft is rejected immediately.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "roots = {tree root value: tree}",
        "leaves = every child value",
        "starts = roots that are not leaves",
        "if len(starts) != 1: return None",
        "root = the only start; remove it from roots",
        "stack = [(root, -inf, +inf)]",
        "while stack:",
        "    node, lo, hi = stack.pop()",
        "    if not lo < node.val < hi: return None",
        "    for side, child in node's children:",
        "        if child is a leaf and its value is in roots:",
        "            replace child by that tree; remove from roots",
        "        push (child, tightened bounds)",
        "return root if roots is empty else None",
      ],
      code: `def can_merge(trees):
    roots = {t.val: t for t in trees}
    leaves = {c.val for t in trees for c in (t.left, t.right) if c}
    starts = [t for t in trees if t.val not in leaves]
    if len(starts) != 1:
        return None
    root = starts.pop()
    del roots[root.val]

    stack = [(root, float("-inf"), float("inf"))]
    while stack:
        node, lo, hi = stack.pop()
        if not lo < node.val < hi:
            return None
        for side, nlo, nhi in (("left", lo, node.val), ("right", node.val, hi)):
            child = getattr(node, side)
            if child and not child.left and not child.right and child.val in roots:
                child = roots.pop(child.val)
                setattr(node, side, child)
            if child:
                stack.append((child, nlo, nhi))
    return root if not roots else None`,
      steps: [
        {
          title: "Same root detection",
          body:
            "`2` and `5` are leaves of other trees, so only `3` can be the overall root. It is removed from the map before merging, leaving `{2: [2,1], 5: [5,4]}` to attach.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "2", value: "[2,1]", state: "muted" },
                { key: "3", value: "[3,2,5]", state: "found" },
                { key: "5", value: "[5,4]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "leaves", value: "{1, 2, 4, 5}" }] },
          ],
        },
        {
          title: "Push the root with open bounds",
          body:
            "Each stack entry is `(node, lo, hi)`: the open interval the node's value must fall in. The root starts with the widest possible bounds.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(3, −∞, +∞)" }], topLabel: "top" },
          ],
        },
        {
          title: "3 passes (−∞, +∞)",
          body:
            "`−∞ < 3 < +∞` holds. The children are pushed with tightened bounds: left gets `(−∞, 3)`, right gets `(3, +∞)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "bounds", value: "(−∞, +∞)" },
                { name: "inside", value: "yes", state: "found" },
              ],
            },
            {
              kind: "stack",
              label: "stack (top first)",
              items: [{ value: "(5, 3, +∞)" }, { value: "(2, −∞, 3)" }],
              topLabel: "next",
            },
          ],
        },
        {
          title: "Pop 5: bound (3, +∞)",
          body:
            "`3 < 5 < +∞` holds, so 5 is a legal node. It is a leaf and `5` is in `roots`, so tree [5,4] will replace it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "5" }, { name: "bounds", value: "(3, +∞)" }] },
            { kind: "stack", label: "stack", items: [{ value: "(2, −∞, 3)" }], topLabel: "top" },
          ],
        },
        {
          title: "Graft [5,4] at 5",
          body:
            "The leaf 5 is swapped for the root of tree [5,4] and removed from the map. Its own left child 4 is pushed with bounds `(3, 5)` - it must be bigger than 3 and smaller than 5.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "active" },
              ],
            },
            { kind: "hash", label: "roots", entries: [{ key: "2", value: "[2,1]" }] },
            { kind: "stack", label: "stack (top first)", items: [{ value: "(4, 3, 5)" }, { value: "(2, −∞, 3)" }] },
          ],
        },
        {
          title: "4 passes (3, 5)",
          body:
            "`3 < 4 < 5` holds - 4 sits exactly where a BST wants it. If it had been, say, 6, the bounds test would fail and the whole merge would return `null` right here.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "bounds", value: "(3, 5)" },
                { name: "inside", value: "yes", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(2, −∞, 3)" }] },
          ],
        },
        {
          title: "Pop 2: graft [2,1]",
          body:
            "`−∞ < 2 < 3` holds, and 2 is a leaf that is still in `roots`, so tree [2,1] is attached. Its child 1 is pushed with bounds `(−∞, 2)`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "merged",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 2, side: "L" },
              ],
            },
            { kind: "hash", label: "roots", entries: [], emptyHint: "all trees attached" },
            { kind: "stack", label: "stack", items: [{ value: "(1, −∞, 2)" }] },
          ],
        },
        {
          title: "1 passes (−∞, 2)",
          body:
            "`−∞ < 1 < 2` holds and the stack is now empty. Every node was checked against the interval its ancestors force on it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "bounds", value: "(−∞, 2)" },
                { name: "inside", value: "yes", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "All trees used → return",
          body:
            "The map is empty, so every tree was merged, and no bounds check failed. Return the root whose level order is `[3,2,5,1,null,4]`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "[3,2,5,1,null,4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
