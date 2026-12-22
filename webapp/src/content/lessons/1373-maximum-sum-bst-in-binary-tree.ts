import type { Lesson } from "../../lib/types";

export const maximumSumBSTInBinaryTree: Lesson = {
  question: 1373,
  statement:
    "Given the `root` of a binary tree, return the maximum sum of the values of any subtree that is also a binary search tree. A subtree is a node together with all of its descendants, and a BST requires every value in the left subtree to be smaller and every value in the right subtree to be larger. If every BST has a negative sum, return 0.",
  example: {
    input: "root = [1,4,3,2,4,2,5,null,null,null,null,null,null,4,6]",
    output: "20",
    explanation:
      "The subtree rooted at 3 holds [2, 3, 4, 5, 6] - a valid BST - and 2 + 3 + 4 + 5 + 6 = 20. The subtree rooted at 4 is not a BST: its right child is also 4, and a BST needs strictly greater values.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree", "Dynamic Programming"],
  approaches: [
    {
      id: "check-every-subtree",
      name: "Check every subtree",
      tagline: "For each node, validate its subtree with ancestor bounds and add it up - keep the biggest valid sum.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def bst_sum(node, low, high):",
        "    if node is None: return 0",
        "    if not (low < node.val < high): return None",
        "    left = bst_sum(node.left, low, node.val)",
        "    right = bst_sum(node.right, node.val, high)",
        "    if left is None or right is None: return None",
        "    return left + node.val + right",
        "def walk(node):",
        "    if node is None: return",
        "    total = bst_sum(node, -inf, +inf)",
        "    if total is not None: best = max(best, total)",
        "    walk(node.left); walk(node.right)",
        "walk(root)",
        "return best",
      ],
      code: `def max_sum_bst(root):
    best = 0
    def bst_sum(node, low, high):
        if not node:
            return 0
        if not (low < node.val < high):
            return None
        left = bst_sum(node.left, low, node.val)
        right = bst_sum(node.right, node.val, high)
        return None if left is None or right is None else left + node.val + right
    def walk(node):
        nonlocal best
        if node:
            total = bst_sum(node, float("-inf"), float("inf"))
            if total is not None:
                best = max(best, total)
            walk(node.left)
            walk(node.right)
    walk(root)
    return best`,
      steps: [
        {
          title: "Every node is a candidate",
          body:
            "The literal plan: for each node, ask `bst_sum` whether its subtree is a BST - every value must stay inside the bounds inherited from the ancestors - and if it is, what the subtree sums to. Keep the largest sum.\n\nThe tree `[1,4,3,2,4,2,5,·,·,·,·,·,·,4,6]` in level order; `walk` starts at the root.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); a dot marks a missing node",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Root 1: 4 breaks the bound",
          body:
            "`bst_sum(1, -∞, +∞)`: 1 fits. Descending left tightens the upper bound to 1, so the child 4 must satisfy `4 < 1`.\n\nCompute that comparison - it is false, so the left subtree of the root cannot be a BST.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 0: "visited", 1: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            {
              kind: "vars",
              label: "bounds at node 4",
              items: [
                { name: "low", value: "-∞" },
                { name: "high", value: "1", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "4 is not below the upper bound 1",
            },
          ],
        },
        {
          title: "Root returns None → best 0",
          body:
            "The right side was still fully evaluated - it is a perfect BST summing to 20 - but because the left returned `None`, the root as a whole is not a BST and that 20 is thrown away.\n\n`walk` moves on and will redo that same right-side work later. This repetition is exactly what the optimal approach removes.",
          pseudoLine: 12,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "The right subtree of the root is validated again from scratch when walk reaches it. Each level repeats the work of everything below it, which is O(n²) on a skewed tree.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 0: "compare", 2: "visited", 6: "visited" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bst_sum(1)", value: "None", state: "muted" },
                { name: "right side computed", value: "20", state: "muted" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Candidate 4: right child equals 4",
          body:
            "Next candidate is the left child 4. Its left 2 fits `(-∞, 4)`, but the right child must be greater than 4 - and it is 4.\n\n`4 < 4` is false: a BST does not allow duplicates.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 1: "active", 3: "visited", 4: "compare" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
            },
            {
              kind: "vars",
              label: "bounds at right child",
              items: [
                { name: "low", value: "4", state: "active" },
                { name: "high", value: "+∞" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "right child 4 is not greater than 4",
            },
          ],
        },
        {
          title: "Leaves 2 and 4 are valid",
          body:
            "`walk` descends into the children of 4: leaf 2 sums to 2, then leaf 4 sums to 4. Both are single-node BSTs, so `best` climbs to 4.\n\nEverything on this side is small - the interesting subtree is on the right.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 3: "found", 4: "found" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bst_sum(2)", value: "2", state: "found" },
                { name: "bst_sum(4)", value: "4", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate 3 is a valid BST",
          body:
            "For node 3, `bst_sum(3, -∞, +∞)` descends: 2 < 3 on the left, 5 > 3 on the right; inside 5, both 4 and 6 fit their bounds. Every value passes.\n\nThe sum rolls back up: left 2 + 3 + right 15 = 20, so `best` jumps to 20.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 2: "found", 5: "found", 6: "found", 13: "found", 14: "found" },
              connectors: [
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
              caption: "subtree rooted at 3: [2, 3, 4, 5, 6] - a valid BST",
            },
            {
              kind: "calc",
              label: "subtree sum",
              left: "2 + 3",
              op: "+",
              right: "15",
              result: "20",
              verdict: "match",
              verdictText: "valid BST · best = 20",
            },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "5 sums to 15; leaves are small",
          body:
            "The remaining candidates cannot beat 20: node 5 is a valid BST but sums to `4 + 5 + 6 = 15`, and the leaves sum to 2, 2, 4 and 6.\n\n`best` stays 20.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 6: "found", 13: "found", 14: "found" },
              connectors: [
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bst_sum(5)", value: "15" },
                { name: "best", value: "20", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 20",
          body:
            "The biggest BST sum is the subtree at 3: values [2, 3, 4, 5, 6] add up to 20.\n\nCorrect, but the same subtrees were validated over and over - in a skewed tree that is O(n²).",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "winning subtree (inorder)",
              values: [2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "20", sub: "O(n²) worst case · every subtree re-checked" },
          ],
        },
      ],
    },
    {
      id: "postorder-tuples",
      name: "Post-order with min/max",
      tagline: "Each call returns (ok, sum, min, max) for its subtree - children answer before the parent decides.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node):",
        "    if node is None: return (True, 0, +inf, -inf)",
        "    l_ok, l_sum, l_min, l_max = dfs(node.left)",
        "    r_ok, r_sum, r_min, r_max = dfs(node.right)",
        "    if not (l_ok and r_ok and l_max < node.val < r_min):",
        "        return (False, 0, 0, 0)",
        "    total = l_sum + node.val + r_sum",
        "    best = max(best, total)",
        "    return (True, total, min(l_min, node.val), max(node.val, r_max))",
        "dfs(root)",
        "return best",
      ],
      code: `def max_sum_bst(root):
    best = 0
    def dfs(node):
        nonlocal best
        if not node:
            return True, 0, float("inf"), float("-inf")
        l_ok, l_sum, l_min, l_max = dfs(node.left)
        r_ok, r_sum, r_min, r_max = dfs(node.right)
        if not (l_ok and r_ok and l_max < node.val < r_min):
            return False, 0, 0, 0
        total = l_sum + node.val + r_sum
        best = max(best, total)
        return True, total, min(l_min, node.val), max(node.val, r_max)
    dfs(root)
    return best`,
      steps: [
        {
          title: "Children answer before the parent",
          body:
            "One post-order pass instead of re-checking. Each call returns a 4-tuple `(ok, sum, min, max)`: is this subtree a BST, what does it sum to, and the smallest/largest value inside it.\n\nA parent can only decide after both children report - so the recursion starts at the root and dives left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "root", state: "active" }] },
          ],
        },
        {
          title: "A missing child is neutral",
          body:
            "The base case returns `(True, 0, +∞, -∞)`. The sum 0 changes nothing when added, `+∞` loses every `min`, `-∞` loses every `max` - so a parent's bounds simply ignore a missing child.\n\nLeaf 2 has two such children.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "left = right = None", state: "active" },
                { name: "dfs(4)", args: "waiting on left", state: "waiting" },
                { name: "dfs(1)", args: "waiting on left", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              label: "dfs(None) returns",
              items: [
                { name: "ok", value: "True" },
                { name: "sum", value: "0" },
                { name: "min", value: "+∞" },
                { name: "max", value: "-∞" },
              ],
            },
          ],
        },
        {
          title: "Leaves 2 and 4 report sums",
          body:
            "With neutral children: `total = 0 + 2 + 0 = 2`, and min/max collapse to 2. Then the same for leaf 4: `0 + 4 + 0 = 4`.\n\nEvery valid subtree updates the global best, so `best = max(2, 4) = 4`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 3: "found", 4: "found" },
              connectors: [
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
            },
            { kind: "calc", label: "leaf 2", left: "0 + 2", op: "+", right: "0", result: "2" },
            { kind: "calc", label: "leaf 4", left: "0 + 4", op: "+", right: "0", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "dfs(2)", value: "(True, 2, 2, 2)", state: "found" },
                { name: "dfs(4)", value: "(True, 4, 4, 4)", state: "found" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 4: compare child bounds",
          body:
            "The children reported min/max `(2, 2)` on the left and `(4, 4)` on the right. A BST needs every left value below 4 and every right value above 4.\n\nCompute both comparisons before deciding anything.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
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
                { name: "left", value: "(ok, 2, 2, 2)" },
                { name: "right", value: "(ok, 4, 4, 4)" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "4", result: "True", verdict: "match", verdictText: "left max is below 4" },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "right min is not greater than 4",
            },
          ],
        },
        {
          title: "4 returns not-a-BST",
          body:
            "One failed comparison is enough: `dfs(4)` returns `(False, 0, 0, 0)`. The placeholder bounds never get compared again because the `ok` flag fails first.\n\nNote that both child subtrees were perfectly valid - it is the parent 4 that breaks the BST property.",
          note: {
            kind: "tip",
            title: "Why min/max are enough",
            text: "A subtree is a BST exactly when both children are BSTs and every left value is below the node while every right value is above it - the children's min/max summarize those whole sets in one number each.",
          },
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 1: "compare" },
              connectors: [{ from: 1, to: 3 }, { from: 1, to: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "returns (False, 0, 0, 0)", state: "returning" },
                { name: "dfs(1)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Node 5: both bounds hold",
          body:
            "Move to the right side. Leaves 4 and 6 report min/max `(4, 4)` and `(6, 6)`, so the BST test for 5 is `4 < 5` and `5 < 6`.\n\nBoth are true - compute them first.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 6: "active", 13: "visited", 14: "visited" },
              connectors: [
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match" },
            { kind: "calc", left: "5", op: "<", right: "6", result: "True", verdict: "match" },
          ],
        },
        {
          title: "5 returns sum 15 → best 15",
          body:
            "`total = 4 + 5 + 6 = 15`, and the tuple becomes `(True, 15, min(4,5), max(5,6)) = (True, 15, 4, 6)`.\n\n`best` rises from 4 to 15.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 6: "found", 13: "found", 14: "found" },
              connectors: [
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            {
              kind: "calc",
              label: "total",
              left: "4 + 5",
              op: "+",
              right: "6",
              result: "15",
              verdict: "match",
              verdictText: "valid BST",
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "(True, 15, 4, 6)", state: "found" },
                { name: "best", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 3: 2 < 3 < 4 holds",
          body:
            "Both children of 3 are now valid: left `(2, 2)` and right `(4, 6)` - the min and max of the whole 5-subtree. Compute `2 < 3` and `3 < 4`.\n\nBoth true, so 3 is a BST root too.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 2: "active", 5: "found", 6: "found", 13: "found", 14: "found" },
              connectors: [
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match" },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "3 returns 20 → best 20",
          body:
            "`total = 2 + 3 + 15 = 20` and the tuple is `(True, 20, 2, 6)`. The best jumps from 15 to 20.\n\nThis subtree happens to be the answer, but the algorithm does not know that yet - the root could still be a bigger BST.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 2: "found", 5: "found", 6: "found", 13: "found", 14: "found" },
              connectors: [
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 6, to: 13 },
                { from: 6, to: 14 },
              ],
            },
            { kind: "calc", label: "total", left: "2 + 3", op: "+", right: "15", result: "20", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "Root 1: the left child failed",
          body:
            "Back at the root, the left child reports `ok = False`. The condition `l_ok and r_ok and ...` short-circuits at once - no bound comparison even runs.\n\nRoot 1 returns `(False, 0, 0, 0)` and the global best survives untouched.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 4, 3, 2, 4, 2, 5, "·", "·", "·", "·", "·", "·", 4, 6],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "returns (False, 0, 0, 0)", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "l_ok", value: "False", state: "muted" },
                { name: "best", value: "20", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 20",
          body:
            "Every node was visited exactly once: O(n) time and O(h) recursion space. The maximum BST sum is 20, from the subtree rooted at 3.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "winning subtree (inorder)",
              values: [2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "strictly increasing - the signature of a BST",
            },
            { kind: "answer", label: "return", value: "20", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
