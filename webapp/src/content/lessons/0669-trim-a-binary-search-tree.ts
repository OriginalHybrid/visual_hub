import type { Lesson } from "../../lib/types";

export const trimABinarySearchTree: Lesson = {
  question: 669,
  statement:
    "Given the `root` of a binary search tree and two boundaries `low` and `high`, trim the tree so that every remaining node value lies in `[low, high]`. Trimming must not change the relative structure of the kept nodes. Return the new root.",
  example: {
    input: "root = [1, 0, 2], low = 1, high = 2",
    output: "[1, null, 2]",
    explanation: "0 is below low, so it is removed; 1 and 2 stay where they were.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Recursion"],
  approaches: [
    {
      id: "trim-children-first",
      name: "Trim children first",
      tagline: "Fix both subtrees, then replace an out-of-range node with the child that survived.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def trim(node):",
        "    if node is None: return None",
        "    node.left = trim(node.left)",
        "    node.right = trim(node.right)",
        "    if node.val < low: return node.right",
        "    if node.val > high: return node.left",
        "    return node",
        "return trim(root)",
      ],
      code: `def trim_bst(root, low, high):
    def trim(node):
        if node is None:
            return None
        node.left = trim(node.left)
        node.right = trim(node.right)
        if node.val < low:
            return node.right
        if node.val > high:
            return node.left
        return node

    return trim(root)`,
      steps: [
        {
          title: "Enter trim(1) at the root",
          body:
            "Post-order means children first: `trim(1)` does not judge 1 yet - it starts by recursing into its left child.\n\nThe tree is `[1, 0, 2]`: root 1, left child 0, right child 2. The allowed range is `[low, high] = [1, 2]`, and the call stack grows one frame per node.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 1 = 0 (left) · index 2 = 2 (right)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trim", args: "node=1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "2" },
              ],
            },
          ],
        },
        {
          title: "trim(0): both children are None",
          body:
            "Node 0 is a leaf. `trim(0.left)` and `trim(0.right)` both return `None`, so lines 5-6 assign `None` on both sides and no deeper call happens.\n\n0 itself is now ready to be judged.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=0", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "0.left", value: "None" },
                { name: "0.right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Compute: 0 < low = 1",
          body:
            "The first test asks whether the node is too small: `0 < 1` is **True**.\n\nShow the comparison before acting: the verdict marks 0 as below the range, so it cannot stay in the answer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "compare" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "0 is below low = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=0", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return 0.right → drop 0",
          body:
            "Line 8 returns `node.right` instead of the node - the right subtree may still hold values ≥ low. Here `0.right` is `None`, so the caller sets `1.left = None`.\n\nNode 0 leaves the tree, drawn as an `out` cell.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "out" },
              caption: "index 1 (value 0) was returned as None → removed",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=0", state: "returning" },
                { name: "trim", args: "node=1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "None" }] },
          ],
        },
        {
          title: "trim 1.right → trim(2)",
          body:
            "With the left side finished, `trim(1)` runs line 6: `node.right = trim(1.right)`, pushing `trim(2)` onto the stack.\n\nNo comparison happens before this call - recursion has to finish first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "active", 1: "out", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=2", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trim(2): both children are None",
          body:
            "2 is a leaf too, so both recursive assignments get `None`. Nothing below 2 can change.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "out", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=2", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "2.left", value: "None" },
                { name: "2.right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Compute: 2 < low = 1",
          body:
            "First bound for 2: `2 < 1` is **False**, so line 7 does not fire.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "out", 2: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "not below low",
            },
          ],
        },
        {
          title: "Compute: 2 > high = 2",
          body:
            "Second bound: `2 > 2` is **False** as well - 2 sits exactly on `high` and is allowed.\n\nNeither check fired, so line 11 returns 2 unchanged.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "out", 2: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "2 is inside [1, 2] - kept",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=2", state: "returning" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 1: 1 < 1?",
          body:
            "`1.right = 2` is assigned, then 1 itself is judged. `1 < 1` is **False** - the root is not too small.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "compare", 1: "out", 2: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "not below low",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trim", args: "node=1", state: "active" }],
            },
          ],
        },
        {
          title: "1 > 2? No → return 1",
          body:
            "`1 > 2` is **False**, so 1 is inside the range. Line 11 returns it together with its trimmed children: left `None`, right 2.\n\nThe final tree is `[1, null, 2]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "1 is inside [1, 2]",
            },
            {
              kind: "array",
              label: "trimmed tree",
              values: [1, "null", 2],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, null, 2]",
              sub: "0 removed · 1 and 2 kept",
            },
          ],
        },
      ],
    },
    {
      id: "recursive-bst",
      name: "Recursive BST trim",
      tagline: "Test the node first: an out-of-range node is replaced by one subtree, so the other is never visited.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return None",
        "if root.val < low:",
        "    return trim(root.right)    # left subtree is all too small",
        "if root.val > high:",
        "    return trim(root.left)     # right subtree is all too big",
        "root.left = trim(root.left)",
        "root.right = trim(root.right)",
        "return root",
      ],
      code: `def trim_bst(root, low, high):
    if root is None:
        return None
    if root.val < low:
        return trim_bst(root.right, low, high)
    if root.val > high:
        return trim_bst(root.left, low, high)
    root.left = trim_bst(root.left, low, high)
    root.right = trim_bst(root.right, low, high)
    return root`,
      steps: [
        {
          title: "trim(1): is 1 < low?",
          body:
            "This version tests the node **before** touching its children. In a BST, if a node is below low then its whole left subtree is below low too - one comparison can prune a whole branch.\n\nAt the root: `1 < 1` is **False**.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 1 = 0 (left) · index 2 = 2 (right)",
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "not below low",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trim", args: "node=1", state: "active" }],
            },
          ],
        },
        {
          title: "1 > high? No → keep 1",
          body:
            "`1 > 2` is **False** as well, so 1 is inside the range and stays. Only now do we look at its children.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited" },
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "1 is inside [1, 2]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "trim", args: "node=1", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse left: trim(0)",
          body:
            "Line 8 calls `trim(1.left)` = `trim(0)` and waits for the result.\n\nNothing is decided about 1 until both children come back.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=0", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "trim(0): 0 < 1 → True",
          body:
            "`0 < 1` is **True**: 0 is too small. Because this is a BST, every value in 0's left subtree is even smaller - trimming it could never produce a value ≥ low.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "compare" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "0 is below low = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=0", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Jump straight to 0.right",
          body:
            "Instead of trimming 0's children, line 5 returns `trim(0.right)` - the only subtree that can still contain values ≥ low.\n\n`0.right` is `None`, so the call returns `None` and 1's left side becomes empty. Node 0 and its whole left side are skipped.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "out" },
              caption: "0 is discarded together with everything left of it",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=None", state: "returning" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "0.right", value: "None" },
                { name: "returned", value: "None" },
              ],
            },
          ],
        },
        {
          title: "trim(2): 2 < 1 → False",
          body:
            "Next `trim(1.right)` = `trim(2)`. First check: `2 < 1` is **False**, so 2 is not too small.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "out", 2: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "not below low",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "trim", args: "node=2", state: "active" },
                { name: "trim", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 > 2? No → keep 2",
          body:
            "`2 > 2` is **False**: 2 sits exactly on the boundary and is kept. Its children are both `None`, so the recursive assignments do nothing and `trim(2)` returns 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "out", 2: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "on the boundary - allowed",
            },
          ],
        },
        {
          title: "Return root → [1, null, 2]",
          body:
            "Both subtrees are settled: `1.left = None`, `1.right = 2`, and the root is returned unchanged.\n\nEvery visited node did O(1) work and each node is visited at most once - `O(n)` time, `O(h)` stack.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "trimmed tree",
              values: [1, "null", 2],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, null, 2]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative trim",
      tagline: "Move the root into range, then splice bad nodes off the left and right spines with plain loops.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "while root and (root.val < low or root.val > high):",
        "    if root.val < low: root = root.right",
        "    else: root = root.left",
        "node = root",
        "while node:                      # prune left side",
        "    while node.left and node.left.val < low:",
        "        node.left = node.left.right",
        "    node = node.left",
        "node = root",
        "while node:                      # prune right side",
        "    while node.right and node.right.val > high:",
        "        node.right = node.right.left",
        "    node = node.right",
        "return root",
      ],
      code: `def trim_bst(root, low, high):
    while root and (root.val < low or root.val > high):
        if root.val < low:
            root = root.right
        else:
            root = root.left
    node = root
    while node:
        while node.left and node.left.val < low:
            node.left = node.left.right
        node = node.left
    node = root
    while node:
        while node.right and node.right.val > high:
            node.right = node.right.left
        node = node.right
    return root`,
      steps: [
        {
          title: "Root in range? 1 < 1 and 1 > 2",
          body:
            "No recursion at all: first move the root itself into range. Compute both bounds: `1 < 1` is **False** and `1 > 2` is **False**.\n\nNeither branch fires, so the root stays 1. If it were too small we would go right (dropping its whole left subtree); if too big, left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 1 = 0 (left) · index 2 = 2 (right)",
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "root is not too small",
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdictText: "root is not too big",
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "1" },
                { name: "low", value: "1" },
                { name: "high", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Left spine: is 0 < low?",
          body:
            "Walk down the left spine. At each node, check its left child: `node.left.val < low` means that child must go.\n\nHere `node = 1` and `node.left = 0`, and `0 < 1` is **True**.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "left child is below low",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "node.left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Splice: 1.left = 0.right",
          body:
            "The fix is one pointer move: `node.left = node.left.right` promotes 0's right subtree over 0 itself. Here `0.right` is `None`, so 1.left becomes empty.\n\nNode 0 is gone and no call stack was involved.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "out" },
              caption: "0 was spliced out of the left spine",
            },
            {
              kind: "vars",
              items: [
                { name: "0.right", value: "None" },
                { name: "1.left", value: "None" },
                { name: "node", value: "None (walk ends)" },
              ],
            },
          ],
        },
        {
          title: "Right spine: is 2 > high?",
          body:
            "Reset `node = root` and mirror the walk on the right spine: while a right child is above high, splice it out with `node.right = node.right.left`.\n\nAt `node = 1`, `node.right = 2` and `2 > 2` is **False** - nothing to do.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 0: "visited", 1: "out", 2: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "right child is allowed",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "node.right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Walk on: node = 2",
          body:
            "`node = node.right = 2`. Node 2 has no right child, so the inner condition is immediately False and the outer loop ends one step later.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 0, 2],
              states: { 1: "out", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "node.right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Return root → [1, null, 2]",
          body:
            "No stack was ever allocated: the loops only rewire existing pointers, so the extra space is `O(1)` while the time is still `O(n)`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "trimmed tree",
              values: [1, "null", 2],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, null, 2]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
