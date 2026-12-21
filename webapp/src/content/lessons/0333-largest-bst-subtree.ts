import type { Lesson } from "../../lib/types";

export const largestBSTSubtree: Lesson = {
  question: 333,
  statement:
    "Given the `root` of a binary tree, return the number of nodes in its largest subtree that is also a binary search tree. A subtree is a node together with all of its descendants.",
  example: {
    input: "root = [10,5,15,1,8,null,7]",
    output: "3",
    explanation:
      "The subtree rooted at 5 contains [5, 1, 8] and is a BST - the largest one. Node 15 fails because 7 < 15 sits in its right subtree, and that same 7 also disqualifies the whole tree.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "check-every-subtree",
      name: "Check every subtree",
      tagline: "For each node, validate its subtree with ancestor bounds and count its nodes - keep the biggest valid one.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def size(node):                # number of nodes in the subtree",
        "    return 0 if node is None else 1 + size(left) + size(right)",
        "def is_bst(node, low, high):    # every value must be in (low, high)",
        "    if node is None: return True",
        "    if not (low < node.val < high): return False",
        "    return is_bst(left, low, node.val) and is_bst(right, node.val, high)",
        "def walk(node):                # try every node as the subtree root",
        "    if node is None: return",
        "    if is_bst(node, -inf, +inf):",
        "        best = max(best, size(node))",
        "    walk(node.left); walk(node.right)",
        "walk(root)",
        "return best",
      ],
      code: `def largest_bst_subtree(root):
    best = 0
    def size(node):
        return 0 if not node else 1 + size(node.left) + size(node.right)
    def is_bst(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return is_bst(node.left, low, node.val) and is_bst(node.right, node.val, high)
    def walk(node):
        nonlocal best
        if node:
            if is_bst(node, float("-inf"), float("inf")):
                best = max(best, size(node))
            walk(node.left)
            walk(node.right)
    walk(root)
    return best`,
      steps: [
        {
          title: "Every node is a candidate",
          body:
            "A subtree is a node plus all of its descendants. The plan is literal: for each node, check whether its subtree is a BST, and if it is, count its nodes. Keep the maximum.\n\nThe tree `[10,5,15,1,8,null,7]` in level order: 10 on top, 5 and 15 below it, and 1, 8, 7 as leaves (7 hangs under 15).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); a dot marks a missing node",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Check 10 with (-∞, +∞)",
          body:
            "`is_bst` carries the open interval every node must fit in. The root starts with no restriction: compute `-∞ < 10 < +∞` → true.\n\nPassing does not finish the job - the descendants must be checked with tighter bounds.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "-∞" }, { name: "high", value: "+∞" }] },
            {
              kind: "calc",
              label: "range check",
              left: "10",
              op: "∈",
              right: "(-∞, +∞)",
              result: "True",
              verdict: "match",
              verdictText: "fits - now check the descendants",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "is_bst(10)", args: "low = -∞ · high = +∞", state: "active" }] },
          ],
        },
        {
          title: "Descend left: 5, then 8",
          body:
            "For the left child the upper bound becomes 10: `5 ∈ (-∞, 10)`. Then 1 gets `(-∞, 5)` and 8 gets `(5, 10)`. At 8: compute `5 < 8 < 10` → true.\n\nEvery node on the left passes so far.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", label: "bounds at 8", items: [{ name: "low", value: "5" }, { name: "high", value: "10" }] },
            {
              kind: "calc",
              left: "8",
              op: "∈",
              right: "(5, 10)",
              result: "True",
              verdict: "match",
              verdictText: "1 and 8 both fit their ranges",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_bst(8)", args: "low = 5 · high = 10", state: "active" },
                { name: "is_bst(5)", args: "low = -∞ · high = 10", state: "waiting" },
                { name: "is_bst(10)", args: "low = -∞ · high = +∞", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right side: 7 must be > 15",
          body:
            "The right child 15 gets `(10, +∞)` and fits. Its right child 7 inherits `(15, +∞)`: compute `15 < 7` → false.\n\nOne bad node invalidates the whole subtree of 10.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "visited", 2: "visited", 6: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", label: "bounds at 7", items: [{ name: "low", value: "15" }, { name: "high", value: "+∞" }] },
            {
              kind: "calc",
              left: "7",
              op: "∈",
              right: "(15, +∞)",
              result: "False",
              verdict: "too-small",
              verdictText: "7 < 15 → not a BST",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_bst(7)", args: "low = 15 · high = +∞", state: "active" },
                { name: "is_bst(15)", args: "low = 10 · high = +∞", state: "waiting" },
                { name: "is_bst(10)", args: "low = -∞ · high = +∞", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "10 is not a BST → best stays 0",
          body:
            "`is_bst(10)` returned False, so `size(10)` is never called and `best` is unchanged. The walk moves on to the next candidate, node 5.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "compare", 1: "active", 2: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", items: [{ name: "is_bst(10)", value: "False", state: "muted" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Candidate 5: valid → size 3",
          body:
            "The subtree at 5 is [5, 1, 8]: `is_bst` checks `1 ∈ (-∞, 5)` and `8 ∈ (5, +∞)`, all true. Then count the nodes: `1 + 1 + 1 = 3`.\n\n`best = max(0, 3) = 3`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 1: "found", 3: "found", 4: "found" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              caption: "subtree rooted at 5: [5, 1, 8]",
            },
            {
              kind: "calc",
              label: "size = 1 + size(left) + size(right)",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "valid BST of 3 nodes",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "15 fails again; leaves give 1",
          body:
            "Candidate 15: 7 ∈ (15, +∞) fails, so no size is taken from it. The remaining candidates 1, 8, 7 are single nodes - each a valid BST of size 1 - so `best` stays 3.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 2: "compare", 6: "compare", 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }, { name: "leaves", value: "size 1" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The largest BST subtree is the one rooted at 5 with nodes [5, 1, 8]. Answer: 3.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "largest BST subtree",
              values: [5, 1, 8],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "subtree rooted at 5 · O(n²) worst case" },
          ],
        },
      ],
    },
    {
      id: "postorder-min-max-size",
      name: "Post-order with min/max/size",
      tagline: "Each call returns (size, min, max) of its subtree - or size -1 if it is not a BST. Children answer before parents decide.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def postorder(node):",
        "    if node is None: return (0, +inf, -inf)      # empty subtree is fine",
        "    l_size, l_min, l_max = postorder(node.left)   # children answer first",
        "    r_size, r_min, r_max = postorder(node.right)",
        "    if l_size < 0 or r_size < 0: return (-1, 0, 0)  # a child is not a BST",
        "    if not (l_max < node.val < r_min): return (-1, 0, 0)",
        "    size = 1 + l_size + r_size                    # this subtree is a BST",
        "    best = max(best, size)",
        "    return (size, min(l_min, node.val), max(r_max, node.val))",
        "postorder(root)",
        "return best",
      ],
      code: `def largest_bst_subtree(root):
    best = 0
    def postorder(node):
        nonlocal best
        if not node:
            return 0, float("inf"), float("-inf")
        l_size, l_min, l_max = postorder(node.left)
        r_size, r_min, r_max = postorder(node.right)
        if l_size < 0 or r_size < 0 or not (l_max < node.val < r_min):
            return -1, 0, 0
        size = 1 + l_size + r_size
        best = max(best, size)
        return size, min(l_min, node.val), max(r_max, node.val)
    postorder(root)
    return best`,
      steps: [
        {
          title: "Children answer before parents",
          body:
            "Brute force re-checks the same subtrees over and over. Instead do one post-order pass: each call returns `(size, min, max)` for its subtree, where `size = -1` means \"not a BST\".\n\nA parent can only decide after both children have reported - so start at the root and descend.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "postorder(10)", args: "node = 10", state: "active" }] },
          ],
        },
        {
          title: "Leaf 1: (1, 1, 1)",
          body:
            "Both children are None, and `postorder(None)` returns `(0, +∞, -∞)`. So the check is `-∞ < 1 < +∞` → true: size `1 + 0 + 0 = 1`, min 1, max 1.\n\n`best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "postorder(1)", args: "leaf → returns (1, 1, 1)", state: "returning" },
                { name: "postorder(5)", args: "waiting on left", state: "waiting" },
                { name: "postorder(10)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "(size 1, min 1, max 1)", state: "found" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "Leaf 8: (1, 8, 8)",
          body:
            "Same for 8: a leaf is always a BST of size 1. Now 5's left child reports max 1 and its right child reports min 8 - the two numbers 5 needs for its own check.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 4: "active", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 6 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "postorder(8)", args: "leaf → returns (1, 8, 8)", state: "returning" },
                { name: "postorder(5)", args: "both children reported", state: "active" },
                { name: "postorder(10)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "l_max", value: "1" }, { name: "r_min", value: "8" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "Node 5: compute the bounds first",
          body:
            "Before deciding anything, line up what the children reported: left `(1, 1, 1)` and right `(1, 8, 8)`. The BST test for 5 is `l_max < 5 < r_min`, i.e. `1 < 5` and `5 < 8`.\n\nBoth hold - only now is 5 allowed to be a BST.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 1: "active", 3: "visited", 4: "visited" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
            },
            {
              kind: "vars",
              label: "children reported",
              items: [
                { name: "left", value: "(1, 1, 1)" },
                { name: "right", value: "(1, 8, 8)" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "match", verdictText: "left max is below 5" },
            { kind: "calc", left: "5", op: "<", right: "8", result: "True", verdict: "match", verdictText: "5 is below right min" },
          ],
        },
        {
          title: "5 is a BST → size 3, best 3",
          body:
            "All checks passed, so `size = 1 + l_size + r_size = 1 + 1 + 1 = 3`, `best` becomes 3, and 5 reports `(3, min(1, 5), max(8, 5)) = (3, 1, 8)`.\n\nThe min comes from the left subtree and the max from the right - exactly what a parent will need.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 1: "found", 3: "found", 4: "found" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              caption: "5 is the root of a valid BST",
            },
            {
              kind: "calc",
              label: "size = 1 + l_size + r_size",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "returned", value: "(3, 1, 8)", state: "found" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Leaf 7: (1, 7, 7)",
          body:
            "Backtrack to the right side of 10: 7 is a leaf, so it reports size 1 with min = max = 7. That min is about to cause trouble for its parent 15.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 6: "active" },
              connectors: [
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "postorder(7)", args: "leaf → returns (1, 7, 7)", state: "returning" },
                { name: "postorder(15)", args: "waiting on right", state: "waiting" },
                { name: "postorder(10)", args: "waiting on right", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "(1, 7, 7)", state: "found" }] },
          ],
        },
        {
          title: "Node 15: compute 15 < 7",
          body:
            "15's right child reports min 7. The BST test is `l_max < 15 < r_min`; with no left child `l_max = -∞`, so the second half is `15 < 7`.\n\nThat is false - 7 is smaller than 15 yet sits in 15's right subtree.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 2: "active", 6: "compare" },
              connectors: [
                { from: 0, to: 2 },
                { from: 2, to: 6 },
              ],
            },
            { kind: "vars", items: [{ name: "l_max", value: "-∞" }, { name: "node.val", value: "15" }, { name: "r_min", value: "7", state: "active" }] },
            {
              kind: "calc",
              left: "15",
              op: "<",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "7 is not greater than 15 → not a BST",
            },
          ],
        },
        {
          title: "15 reports (-1, 0, 0) → 10 fails",
          body:
            "A failed node returns size -1. At 10 the right child's size is already negative, so the condition short-circuits and 10 is rejected too - even though its left subtree is a perfect BST of size 3.\n\nNote the placeholder bounds `(0, 0)`: the size check fires first, so they never get compared.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [10, 5, 15, 1, 8, "·", 7],
              states: { 0: "compare", 2: "compare", 1: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
              ],
            },
            {
              kind: "vars",
              label: "children of 10",
              items: [
                { name: "left", value: "(3, 1, 8)" },
                { name: "right", value: "(-1, 0, 0)", state: "muted" },
                { name: "verdict", value: "r_size < 0 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every node was visited exactly once, and the largest BST subtree is the one rooted at 5: [1, 5, 8]. Answer: 3.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "largest BST subtree",
              values: [5, 1, 8],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "one pass · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
