import type { Lesson } from "../../lib/types";

export const rootEqualsSumOfChildren: Lesson = {
  question: 2236,
  statement:
    "You are given the `root` of a binary tree that consists of exactly three nodes: the root, its left child and its right child. Return `true` if the value of the root equals the sum of its two children's values, and `false` otherwise.",
  example: {
    input: "root = [10, 4, 6]",
    output: "true",
    explanation: "4 + 6 = 10, so the root equals the sum of its children.",
  },
  tags: ["Tree", "Binary Tree"],
  approaches: [
    {
      id: "direct",
      name: "Direct comparison",
      tagline: "Read the three values and compare the root with the sum of its children.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "left = root.left.val",
        "right = root.right.val",
        "total = left + right",
        "return root.val == total",
      ],
      code: `def check_tree(root):
    left = root.left.val
    right = root.right.val
    total = left + right
    return root.val == total`,
      steps: [
        {
          title: "One root, two children",
          body:
            "The tree has exactly three nodes, so the check is a single arithmetic fact: does `root.val` equal `root.left.val + root.right.val`?\n\nRead the three values first: 10, 4 and 6.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
              ],
              caption: "root 10 · left child 4 · right child 6",
            },
            {
              kind: "vars",
              items: [
                { name: "root.val", value: "10" },
                { name: "root.left.val", value: "4" },
                { name: "root.right.val", value: "6" },
              ],
            },
          ],
        },
        {
          title: "left = 4",
          body: "`root.left` is the node holding 4, so `left = 4`. Nothing is compared yet - just read.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "6", parent: 0, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "4", state: "active" }] },
          ],
        },
        {
          title: "right = 6",
          body: "`root.right` holds 6: `right = 6`. Both children are now in hand.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10" },
                { label: "4", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total = 4 + 6",
          body: "Add the children: `4 + 6 = 10`. This total is the value the root must equal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10" },
                { label: "4", parent: 0, side: "L", state: "compare" },
                { label: "6", parent: 0, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "6", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Compare with the root",
          body:
            "Now the only question left: is `root.val` equal to `total`? Compute the difference `10 − 10 = 0` - zero means equal.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "found" },
                { label: "4", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "root − total",
              left: "10",
              op: "−",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "root equals the sum → True",
            },
          ],
        },
        {
          title: "Contrast: root = [5, 3, 1]",
          body:
            "Same code on different data: children 3 and 1 sum to 4, and `5 − 4 = 1` is not zero - the root is too big, so the answer would be False.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "a failing tree",
              nodes: [
                { label: "5", state: "compare" },
                { label: "3", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "root − total",
              left: "5",
              op: "−",
              right: "4",
              result: "1",
              verdict: "too-big",
              verdictText: "5 > 3 + 1 → False",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "For `[10, 4, 6]` the root equals the sum of its children. Only three values are read, so the work is `O(1)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "found" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "10 = 4 + 6" },
          ],
        },
      ],
    },
    {
      id: "recursive-check",
      name: "Recursive check",
      tagline: "Generalize: a node is valid when it is a leaf, or equals its children's sum and both children are valid.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def valid(node):",
        "    if node is None:",
        "        return True",
        "    if node.left is None and node.right is None:",
        "        return True                    # a leaf cannot violate anything",
        "    total = node.left.val + node.right.val",
        "    if node.val != total:",
        "        return False",
        "    return valid(node.left) and valid(node.right)",
        "return valid(root)",
      ],
      code: `def check_tree(root):
    def valid(node):
        if node is None:
            return True
        if node.left is None and node.right is None:
            return True
        total = node.left.val + node.right.val
        if node.val != total:
            return False
        return valid(node.left) and valid(node.right)
    return valid(root)`,
      steps: [
        {
          title: "valid(10) is called",
          body:
            "The recursive version checks the rule at every node instead of only at the root - it would still work if the tree were deeper.\n\nThe first frame is `valid(10)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "valid", args: "node=10", state: "active" }],
            },
          ],
        },
        {
          title: "Not a leaf → sum the children",
          body:
            "10 has two children, so it is not a leaf. Compute `total = 4 + 6 = 10` before deciding anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "active" },
                { label: "4", parent: 0, side: "L", state: "compare" },
                { label: "6", parent: 0, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "6", result: "10" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "valid", args: "node=10", state: "active" }],
            },
          ],
        },
        {
          title: "10 == 10 → check the children",
          body:
            "`node.val != total` is false, so there is no early exit. The last line returns `valid(node.left) and valid(node.right)` - left first: `valid(4)` is called while `valid(10)` waits.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "6", parent: 0, side: "R" },
              ],
              caption: "descending into the left subtree first",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "valid", args: "node=4", state: "active" },
                { name: "valid", args: "node=10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "valid(4): a leaf → True",
          body:
            "4 has no children, so the leaf base case returns True immediately. That True is the left half of the `and`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "valid", args: "node=4", state: "returning" },
                { name: "valid", args: "node=10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "valid(6): a leaf → True",
          body:
            "Now the right call: 6 is also a leaf, so it returns True too. Both halves of the `and` are True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "valid", args: "node=6", state: "returning" },
                { name: "valid", args: "node=10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "True and True → True",
          body:
            "`valid(10)` receives True from both children and returns True. A node only fails when its own value differs from the sum, or when one of its subtrees fails.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "valid", args: "node=10", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "True", state: "found" },
                { name: "right", value: "True", state: "found" },
                { name: "result", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The outer call returns the same answer as the direct comparison, but this check scales to any tree size. Time is `O(n)` and the call stack costs `O(h)`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "10", state: "found" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "every node equals the sum of its children",
            },
          ],
        },
      ],
    },
  ],
};
