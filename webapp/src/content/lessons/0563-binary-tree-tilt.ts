import type { Lesson } from "../../lib/types";

export const binaryTreeTilt: Lesson = {
  question: 563,
  statement:
    "Given the `root` of a binary tree, return the sum of every node's tilt. The tilt of a node is the absolute difference between the sum of all values in its left subtree and the sum of all values in its right subtree; a missing subtree contributes 0.",
  example: {
    input: "root = [1,2,3]",
    output: "1",
    explanation:
      "The leaves 2 and 3 have tilts 0 and 0, and the root has tilt |2 − 3| = 1. The total is 0 + 0 + 1 = 1.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recompute-at-every-node",
      name: "Recompute at every node",
      tagline: "Take the definition literally: for each node measure both subtree sums from scratch, then recurse.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "def subtree_sum(node):",
        "    if node is None: return 0",
        "    return node.val + subtree_sum(node.left) + subtree_sum(node.right)",
        "def find_tilt(node):",
        "    if node is None: return 0",
        "    left  = subtree_sum(node.left)",
        "    right = subtree_sum(node.right)",
        "    return abs(left - right) + find_tilt(node.left) + find_tilt(node.right)",
        "return find_tilt(root)",
      ],
      code: `def find_tilt(root):
    def subtree_sum(node):
        if node is None:
            return 0
        return node.val + subtree_sum(node.left) + subtree_sum(node.right)
    if root is None:
        return 0
    left = subtree_sum(root.left)
    right = subtree_sum(root.right)
    return abs(left - right) + find_tilt(root.left) + find_tilt(root.right)`,
      steps: [
        {
          title: "Tilt needs both subtree sums",
          body:
            "The tilt of a node compares the **sum of all values** in its left subtree with the sum of its right subtree, and the answer adds that up over every node.\n\nAt the root `1` neither sum is known, so `subtree_sum` is called on both children first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
              caption: "root 1 · children 2, 3",
            },
            {
              kind: "vars",
              items: [
                { name: "rule", value: "tilt = |sum(L) − sum(R)|" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Left sum: 2 + 0 + 0 = 2",
          body:
            "`subtree_sum(2)`: node 2 has two empty children, each returning 0, so the sum is `2 + 0 + 0 = 2`.\n\nThis is a fresh traversal - nothing is remembered for later.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(2)", state: "active" },
                { name: "find_tilt(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "2" },
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "sum", value: "2 + 0 + 0 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right sum: 3 + 0 + 0 = 3",
          body:
            "`subtree_sum(3)` returns `3 + 0 + 0 = 3`. Both sums are now in hand - only now can the root's tilt be computed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(3)", state: "active" },
                { name: "find_tilt(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root tilt: |2 − 3| = 1",
          body: "Left sum 2, right sum 3 - the difference is `|2 − 3| = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "|2 − 3|", op: "=", right: "1", result: "1", verdict: "match", verdictText: "tilt of the root" },
          ],
        },
        {
          title: "Add it: total = 0 + 1 = 1",
          body:
            "The root's tilt joins the running total. Then the same function recurses into the children to collect theirs.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "total", value: "0 + 1 = 1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_tilt(2)", state: "active" },
                { name: "find_tilt(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Tilt of 2: |0 − 0| = 0",
          body:
            "For node 2 both `subtree_sum` calls hit `None` and return 0, so the tilt is `|0 − 0| = 0`. The total stays 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "calc", left: "|0 − 0|", op: "=", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1 + 0 = 1" }] },
          ],
        },
        {
          title: "Tilt of 3: |0 − 0| = 0",
          body: "The same for node 3. Every node has been measured, so the total is final.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "|0 − 0|", op: "=", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1 + 0 = 1" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "The three tilts are `1 + 0 + 0 = 1`. Correct - but look at what it cost: `subtree_sum` re-walks a whole subtree at every node.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is quadratic",
            text: "On a chain of n nodes the root walks n nodes, its child walks n-1, then n-2... Total n + (n-1) + ... = O(n²).",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "1 + 0 + 0" },
          ],
        },
      ],
    },
    {
      id: "two-pass-sums",
      name: "Two passes with a sums dict",
      tagline: "Compute every subtree sum once into a dictionary, then a second walk just reads them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "sums = {}",
        "def compute(node):",
        "    if node is None: return 0",
        "    sums[node] = node.val + compute(node.left) + compute(node.right)",
        "    return sums[node]",
        "compute(root)",
        "def total_tilt(node):",
        "    if node is None: return 0",
        "    left  = sums.get(node.left, 0)",
        "    right = sums.get(node.right, 0)",
        "    return abs(left - right) + total_tilt(node.left) + total_tilt(node.right)",
        "return total_tilt(root)",
      ],
      code: `def find_tilt(root):
    sums = {}
    def compute(node):
        if node is None:
            return 0
        sums[node] = node.val + compute(node.left) + compute(node.right)
        return sums[node]
    compute(root)
    def total_tilt(node):
        if node is None:
            return 0
        left = sums.get(node.left, 0)
        right = sums.get(node.right, 0)
        return abs(left - right) + total_tilt(node.left) + total_tilt(node.right)
    return total_tilt(root)`,
      steps: [
        {
          title: "Remember sums instead of recomputing",
          body:
            "The waste in the first approach: `subtree_sum` is computed again and again for the same nodes. Fix it with one post-order pass that writes each node's sum into a dict, then a second pass that only reads them.\n\nStart with an empty `sums`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
              caption: "root 1 · children 2, 3",
            },
            { kind: "hash", label: "sums", entries: [], emptyHint: "filled during the first pass" },
            { kind: "vars", items: [{ name: "pass", value: "1 · compute sums" }] },
          ],
        },
        {
          title: "compute(2) = 2 + 0 + 0 = 2",
          body: "Node 2 is a leaf: `sums[2] = 2 + 0 + 0 = 2`. The dict keeps it for the second pass.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "hash", label: "sums", entries: [{ key: "2", value: "2", state: "new" }] },
          ],
        },
        {
          title: "compute(3) = 3 + 0 + 0 = 3",
          body: "The right leaf stores `sums[3] = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "compute(1) = 1 + 2 + 3 = 6",
          body: "The root reuses both stored sums: `1 + 2 + 3 = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "3" },
                { key: "1", value: "6", state: "new" },
              ],
            },
            { kind: "calc", label: "sums[1]", left: "1", op: "+", right: "2 + 3", result: "6" },
          ],
        },
        {
          title: "Second pass: read the sums",
          body:
            "Walk the tree again. At the root, `left = sums[2] = 2` and `right = sums[3] = 3` - two dict lookups instead of two traversals.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "3", state: "found" },
                { key: "1", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root tilt: |2 − 3| = 1",
          body: "The difference is 1 - the same number as before, but this time both sums were free.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "|2 − 3|", op: "=", right: "1", result: "1", verdict: "match", verdictText: "tilt of the root" },
            { kind: "vars", items: [{ name: "total", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "Children: |0 − 0| = 0 each",
          body:
            "At 2 and 3 both children are missing, so `sums.get(None, 0) = 0` on both sides. Their tilts are 0 and the total stays 1.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "|0 − 0|", op: "=", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "1 + 0 + 0 = 1" }] },
          ],
        },
        {
          title: "Return 1",
          body: "Each node's sum is computed once and read once: O(n) time. The dict holds n entries: O(n) space.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "one-pass-postorder",
      name: "One-pass post-order",
      tagline: "Return the subtree sum upward and add each node's tilt the moment both child sums are known.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = 0",
        "def subtree_sum(node):",
        "    if node is None: return 0",
        "    left  = subtree_sum(node.left)",
        "    right = subtree_sum(node.right)",
        "    total += abs(left - right)",
        "    return left + right + node.val",
        "subtree_sum(root)",
        "return total",
      ],
      code: `def find_tilt(root):
    total = 0
    def subtree_sum(node):
        nonlocal total
        if node is None:
            return 0
        left = subtree_sum(node.left)
        right = subtree_sum(node.right)
        total += abs(left - right)
        return left + right + node.val
    subtree_sum(root)
    return total`,
      steps: [
        {
          title: "One pass, sum upward",
          body:
            "`subtree_sum` already visits both children before the node - so it can add the tilt right there and still return the subtree sum to its parent. No dict, no second pass.\n\n`total` is shared by every call (`nonlocal`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
              caption: "root 1 · children 2, 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "subtree_sum(1)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Descend left: subtree_sum(2)",
          body:
            "At node 1 the left child is visited first: `left = subtree_sum(node.left)` pushes a new frame. The parent waits for a number to come back.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(2)", state: "active" },
                { name: "subtree_sum(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf: |0 − 0| = 0",
          body:
            "Both children of 2 are `None` → `left = 0`, `right = 0`. The tilt is computed before anything else: `|0 − 0| = 0`, so `total += 0` leaves it at 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "calc", left: "|0 − 0|", op: "=", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "total", value: "0 + 0 = 0" },
              ],
            },
          ],
        },
        {
          title: "2 returns 0 + 0 + 2 = 2",
          body:
            "The subtree sum is returned upward: `left + right + node.val = 0 + 0 + 2 = 2`. The frame pops and fills `left` of the root's call.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(2)", args: "returns 2", state: "returning" },
                { name: "subtree_sum(1)", args: "left=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend right: 3 is a leaf",
          body:
            "The root now asks its right child. Node 3 has no children either: `|0 − 0| = 0` is added (total stays 0) and it returns `0 + 0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "|0 − 0|", op: "=", right: "0", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum(3)", args: "returns 3", state: "returning" },
                { name: "subtree_sum(1)", args: "left=2 · right=3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: left = 2, right = 3",
          body:
            "Both recursive calls have returned, so the root holds `left = 2` and `right = 3` - the two sums are complete before any tilt decision.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root tilt: |2 − 3| = 1",
          body: "Compute the difference of the two sums: `|2 − 3| = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "|2 − 3|", op: "=", right: "1", result: "1", verdict: "match", verdictText: "tilt of the root" },
          ],
        },
        {
          title: "total = 0 + 1 = 1 · return 6",
          body:
            "Adding the root's tilt to the shared total gives 1, and the root returns its own subtree sum `2 + 3 + 1 = 6` - nobody uses it, but the recursion stays uniform.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "0 + 1 = 1", state: "found" },
                { name: "returns", value: "2 + 3 + 1 = 6" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "subtree_sum(1)", args: "returns 6", state: "returning" }],
            },
          ],
        },
        {
          title: "Return total = 1",
          body:
            "Every node was visited exactly once and contributed its tilt the moment it finished: O(n) time, O(h) recursion depth.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
