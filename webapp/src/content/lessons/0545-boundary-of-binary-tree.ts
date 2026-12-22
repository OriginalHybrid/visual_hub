import type { Lesson } from "../../lib/types";

export const boundaryOfBinaryTree: Lesson = {
  question: 545,
  statement:
    "Given the `root` of a binary tree, return its boundary in counter-clockwise order: the root, then the left boundary top-down, then every leaf from left to right, then the right boundary bottom-up. The left and right boundaries exclude leaves - a leaf is listed exactly once, in the middle section.",
  example: {
    input: "root = [1, null, 2, 3, 4]",
    output: "[1, 3, 4, 2]",
    explanation:
      "1 is the root. The left edge is empty because 1 has no left child; the leaves 3 and 4 come next; the right edge climbs back up through 2.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "three-walks",
      name: "Three walks",
      tagline: "Translate the definition literally: walk the left edge, collect every leaf, walk the right edge, then glue the pieces.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "res = [root.val]",
        "left(root.left)                 # left edge, top-down",
        "    if n is None or n is a leaf: return",
        "    res.append(n.val)",
        "    left(n.left or n.right)",
        "leaves(root.left); leaves(root.right)   # every leaf, left to right",
        "    if n is None: return",
        "    if n is a leaf: res.append(n.val); return",
        "    leaves(n.left); leaves(n.right)",
        "right(root.right)               # right edge, bottom-up",
        "    if n is None or n is a leaf: return",
        "    right(n.right or n.left)",
        "    res.append(n.val)",
        "return res",
      ],
      code: `def boundary_of_binary_tree(root):
    if not root:
        return []
    res = [root.val]

    def left(n):
        if n and (n.left or n.right):
            res.append(n.val)
            left(n.left or n.right)

    def leaves(n):
        if not n:
            return
        if not n.left and not n.right:
            res.append(n.val)
            return
        leaves(n.left)
        leaves(n.right)

    def right(n):
        if n and (n.left or n.right):
            right(n.right or n.left)
            res.append(n.val)

    left(root.left)
    leaves(root.left)
    leaves(root.right)
    right(root.right)
    return res`,
      steps: [
        {
          title: "Root first",
          body:
            "The boundary is the outline of the tree read counter-clockwise: down the left edge, across the leaves, back up the right edge. The root opens the list, so `res` starts as `[1]`.\n\nThe tree is the level-order list `[1, null, 2, 3, 4]`: 1 has no left child, its right child is 2, and 2 has children 3 and 4.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 2 = 2 · index 3 = 3 · index 4 = 4",
            },
            { kind: "array", label: "res", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Left edge: root.left is None",
          body:
            "The left walk starts at `root.left`. Compute it first: `root.left` is `None`, so the guard `if n and (n.left or n.right)` is False and `left` returns immediately.\n\nNothing is appended - a missing subtree contributes nothing to the boundary.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "root.left", value: "None", state: "muted" },
                { name: "n and ...", value: "False", state: "muted" },
              ],
            },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "No leaves under the left side",
          body:
            "`leaves(root.left)` receives `None` too: the first check `if not n` is True and it returns. The left half of the tree simply does not exist here.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited" },
            },
            { kind: "vars", items: [{ name: "leaves(None)", value: "return", state: "muted" }] },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "Leaves of the right side: enter 2",
          body:
            "Now `leaves(root.right)` starts at 2. Check it: 2 has children (3 and 4), so it is **not** a leaf - the function recurses into `2.left` instead of appending.\n\nOnly nodes with no children at all are collected here.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "active", 3: "compare" },
              caption: "2 is not a leaf → go to its left child",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "leaves", args: "n = 3", state: "active" },
                { name: "leaves", args: "n = 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "3 is a leaf → append",
          body:
            "Check 3 first: `3.left` and `3.right` are both `None`, so the leaf test is True. Only now does the append run: `res = [1, 3]`.\n\nThe frame for 3 returns right away.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "3.left", value: "None" },
                { name: "3.right", value: "None" },
                { name: "is leaf", value: "True", state: "found" },
              ],
            },
            { kind: "array", label: "res", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "4 is a leaf → append",
          body:
            "`leaves(3)` has returned, so `leaves(2)` calls `leaves(4)`. Check 4: no children either - a leaf. Append: `res = [1, 3, 4]`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "4.left", value: "None" },
                { name: "4.right", value: "None" },
                { name: "is leaf", value: "True", state: "found" },
              ],
            },
            { kind: "array", label: "res", values: [1, 3, 4], states: { 2: "found" } },
          ],
        },
        {
          title: "Right edge: enter right(2)",
          body:
            "The right walk starts at `root.right = 2`. The guard checks it first: 2 has children, so it is not a leaf and the walk continues.\n\nOn the right edge we prefer the right child: `2.right = 4` exists, so recurse there.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "active", 4: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "right", args: "n = 4", state: "active" },
                { name: "right", args: "n = 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "res", values: [1, 3, 4] },
          ],
        },
        {
          title: "right(4): 4 is a leaf → stop",
          body:
            "Inside `right(4)` the guard runs: 4 has no children, so it returns without appending. Leaves are already covered by the middle walk - the right edge must not repeat them.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "active", 4: "out" },
            },
            { kind: "vars", items: [{ name: "4 is a leaf", value: "True → return", state: "muted" }] },
            { kind: "array", label: "res", values: [1, 3, 4] },
          ],
        },
        {
          title: "Unwind: append 2",
          body:
            "`right(4)` has returned, so the append after the recursive call runs: `res = [1, 3, 4, 2]`.\n\nAppending **after** the recursion is what puts the right edge in bottom-up order - 2 is closer to the root, so it lands last.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "res", values: [1, 3, 4, 2], states: { 3: "found" } },
          ],
        },
        {
          title: "Return [1, 3, 4, 2]",
          body:
            "All three walks have finished and `res` is the boundary in counter-clockwise order. Every node is visited a constant number of times, so the total work is O(n) with O(h) recursion depth.",
          pseudoLine: 14,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "res (final)",
              values: [1, 3, 4, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 4, 2]",
              sub: "root + left edge + leaves + right edge",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-edges",
      name: "Iterative edges",
      tagline: "Same three parts, but with while loops and an explicit stack - no recursion depth to worry about.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "res = [root.val]",
        "n = root.left                  # left edge, top-down, no leaves",
        "while n exists and n is not a leaf:",
        "    res.append(n.val)",
        "    n = n.left or n.right",
        "stack = [root]                 # every leaf, left to right",
        "while stack is not empty:",
        "    n = stack.pop()",
        "    if n is a leaf:",
        "        if n is not root: res.append(n.val)",
        "    else:",
        "        push n.right, then n.left",
        "n, right = root.right, []      # right edge, bottom-up, no leaves",
        "while n exists and n is not a leaf:",
        "    right.append(n.val)",
        "    n = n.right or n.left",
        "return res + right[::-1]",
      ],
      code: `def boundary_of_binary_tree(root):
    if not root:
        return []
    res = [root.val]

    def is_leaf(n):
        return not n.left and not n.right

    n = root.left
    while n and not is_leaf(n):
        res.append(n.val)
        n = n.left or n.right

    stack = [root]
    while stack:
        n = stack.pop()
        if is_leaf(n):
            if n is not root:
                res.append(n.val)
        else:
            stack.extend(c for c in (n.right, n.left) if c)

    n, right = root.right, []
    while n and not is_leaf(n):
        right.append(n.val)
        n = n.right or n.left

    return res + right[::-1]`,
      steps: [
        {
          title: "Left edge: n = root.left = None",
          body:
            "Start the same way: `res = [1]`. The left edge is a plain while loop - at each node, append it and move to `n.left or n.right`.\n\nCompute the first `n`: `root.left` is `None`, so the condition `n and not is_leaf(n)` is False and the loop body never runs.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 2 = 2 · index 3 = 3 · index 4 = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "None", state: "muted" },
                { name: "loop runs?", value: "False", state: "muted" },
              ],
            },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "Leaf sweep: pop 1, push 2",
          body:
            "Leaves are gathered with a stack so they come out left-to-right. Pop 1: it is not a leaf, so its children are pushed - `n.right = 2` first, then `n.left` (None, skipped) - because the last pushed pops first.\n\nThe stack now holds `[2]`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited", 2: "compare" },
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "Pop 2 → push 4, then 3",
          body:
            "Pop 2: not a leaf either. Push its right child 4, then its left child 3 - so 3 sits on top and is popped first.\n\nThe stack becomes `[4, 3]`, with 3 on top.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited", 2: "visited", 3: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "4" }],
              topLabel: "top",
            },
            { kind: "array", label: "res", values: [1] },
          ],
        },
        {
          title: "Pop 3: a leaf → append",
          body:
            "Pop 3 and check it: no children - a leaf. Append: `res = [1, 3]`. The guard `n is not root` only matters for a single-node tree, where the root itself would be the only leaf.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited", 2: "visited", 3: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "array", label: "res", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "Pop 4: a leaf → append",
          body:
            "Pop 4: also a leaf. Append: `res = [1, 3, 4]` and the stack is empty.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited", 2: "visited", 3: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "array", label: "res", values: [1, 3, 4], states: { 2: "found" } },
          ],
        },
        {
          title: "Right edge: append 2",
          body:
            "The right edge is another while loop, but its values are saved in `right` instead of `res`, because they must come out reversed.\n\n`n = root.right = 2`: has children, so append 2 to `right`, then move to `2.right = 4`.",
          pseudoLine: 15,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "active", 4: "compare" },
            },
            { kind: "array", label: "right", values: [2], states: { 0: "found" } },
            { kind: "array", label: "res", values: [1, 3, 4] },
          ],
        },
        {
          title: "n = 4 is a leaf → stop",
          body:
            "Now `n = 4`: it has no children, so the condition fails and the loop ends. Leaves never enter `right` - they were already collected.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "found", 4: "out" },
            },
            { kind: "vars", items: [{ name: "4 is a leaf", value: "True → stop", state: "muted" }] },
            { kind: "array", label: "right", values: [2] },
          ],
        },
        {
          title: "Join: [1, 3, 4] + [2]",
          body:
            "`right[::-1]` reverses the right edge to bottom-up order, and concatenation puts it after the leaves: `[1, 3, 4] + [2] = [1, 3, 4, 2]`.\n\nEvery node is pushed and popped once: O(n) time, O(h) space.",
          pseudoLine: 17,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "res + right[::-1]",
              values: [1, 3, 4, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 4, 2]",
              sub: "no recursion · explicit stack",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass-flags",
      name: "One-pass flags",
      tagline: "One DFS carries two booleans - am I on the left edge, the right edge - and fills all three lists at once.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "left, leaves, right = [root.val], [], []",
        "dfs(node, on_left, on_right):",
        "    if node is None: return",
        "    if node is a leaf: leaves.append(node.val); return",
        "    if on_left:  left.append(node.val)",
        "    if on_right: right.append(node.val)",
        "    dfs(node.left,  on_left,  on_right and node.right is None)",
        "    dfs(node.right, on_left and node.left is None, on_right)",
        "dfs(root.left, True, False)",
        "dfs(root.right, False, True)",
        "return left + leaves + right[::-1]",
      ],
      code: `def boundary_of_binary_tree(root):
    if not root:
        return []
    left, leaves, right = [root.val], [], []

    def dfs(node, on_left, on_right):
        if not node:
            return
        if not node.left and not node.right:
            leaves.append(node.val)
            return
        if on_left:
            left.append(node.val)
        if on_right:
            right.append(node.val)
        dfs(node.left, on_left, on_right and not node.right)
        dfs(node.right, on_left and not node.left, on_right)

    dfs(root.left, True, False)
    dfs(root.right, False, True)
    return left + leaves + right[::-1]`,
      steps: [
        {
          title: "Three lists, two flags",
          body:
            "Instead of three separate walks, do one DFS and let each call carry its own role: `on_left` means “I am on the left edge”, `on_right` means “I am on the right edge”. Leaves are checked first and go to their own list.\n\nThe root is seeded into `left` directly; the two calls below it start the flags.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "active" },
              caption: "index 0 = root 1 · index 2 = 2 · index 3 = 3 · index 4 = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[1]" },
                { name: "leaves", value: "[]" },
                { name: "right", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Left call: dfs(None)",
          body:
            "`dfs(root.left, True, False)`: compute `root.left` first - it is `None`, so the guard returns immediately. The left edge of this tree is empty.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 0: "visited" },
            },
            { kind: "vars", items: [{ name: "root.left", value: "None → return", state: "muted" }] },
          ],
        },
        {
          title: "Right call: dfs(2, False, True)",
          body:
            "`dfs(root.right, False, True)` starts at 2. Check it: 2 has children, so it is not a leaf. `on_left` is False, `on_right` is True - so 2 is appended to `right`.\n\n`right` is filled top-down for now; it will be reversed at the end.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "on_left", value: "False", state: "muted" },
                { name: "on_right", value: "True", state: "found" },
                { name: "is leaf", value: "False", state: "muted" },
              ],
            },
            { kind: "array", label: "right", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Flags for 3: is on_right passed down?",
          body:
            "The left child of 2 inherits `on_left` unchanged (False), but `on_right` only continues if 2 has **no** right child: `on_right and not node.right` = `True and not True` = False.\n\nSo 3 is not on the right edge - 2's right subtree (4) is.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "node.right", value: "4" },
                { name: "on_right for 3", value: "True and not 4 → False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): a leaf → leaves = [3]",
          body:
            "In the call for 3 the leaf test comes first: `3.left` and `3.right` are both `None` → append to `leaves` and return.\n\nBecause leaves are checked before the flags, a leaf can never be added to `left` or `right` twice.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "array", label: "leaves", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "Flags for 4",
          body:
            "Now the right child of 2: `on_right` stays True, while `on_left` becomes `on_left and not node.left` = `False and not 3` = False.\n\n4 is reached with `(False, True)`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "visited", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "3" },
                { name: "on_left for 4", value: "False and not 3 → False", state: "muted" },
                { name: "on_right for 4", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): a leaf → leaves = [3, 4]",
          body:
            "4 has no children - a leaf - so it is appended to `leaves` and returns before the flags matter: `leaves = [3, 4]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3, 4],
              states: { 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "leaves",
              values: [3, 4],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Reverse right and join",
          body:
            "Every node has been classified exactly once. Reverse the right list - it was collected top-down, the boundary needs bottom-up - and concatenate:\n\n`[1] + [3, 4] + [2] = [1, 3, 4, 2]`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "the three parts",
              entries: [
                { key: "left", value: "[1]", state: "found" },
                { key: "leaves", value: "[3, 4]", state: "found" },
                { key: "right reversed", value: "[2]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 4, 2]",
              sub: "one pass · O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
