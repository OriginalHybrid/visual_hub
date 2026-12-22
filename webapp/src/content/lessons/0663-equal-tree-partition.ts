import type { Lesson } from "../../lib/types";

export const equalTreePartition: Lesson = {
  question: 663,
  statement:
    "Given the `root` of a binary tree of integers, return `true` if removing exactly one edge splits it into two trees with equal sums of values, and `false` otherwise. The cut must be a real parent-child edge, so the whole tree's sum can never count as one of the halves.",
  example: {
    input: "root = [5,10,10,null,null,2,3]",
    output: "true",
    explanation: "Cut the edge between 5 and the right 10: that subtree sums to 10 + 2 + 3 = 15, and the rest sums to 5 + 10 = 15.",
  },
  tags: ["Tree", "Depth-First Search", "Hash Table", "Binary Tree"],
  approaches: [
    {
      id: "try-every-edge",
      name: "Try every edge",
      tagline: "For each edge, recompute the subtree sum below it and compare it with the rest of the tree.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "def tree_sum(node):",
        "    if node is None: return 0",
        "    return node.val + tree_sum(node.left) + tree_sum(node.right)",
        "total = tree_sum(root)",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    for child in (node.left, node.right):",
        "        if child is not None:",
        "            sub = tree_sum(child)",
        "            if sub == total - sub: return True",
        "            stack.append(child)",
        "return False",
      ],
      code: `def check_equal_tree(root):
    def tree_sum(node):
        if node is None:
            return 0
        return node.val + tree_sum(node.left) + tree_sum(node.right)

    total = tree_sum(root)
    stack = [root]
    while stack:
        node = stack.pop()
        for child in (node.left, node.right):
            if child is not None:
                sub = tree_sum(child)
                if sub == total - sub:
                    return True
                stack.append(child)
    return False`,
      steps: [
        {
          title: "Total first: 5 + 10 + 15 = 30",
          body:
            "A cut compares two pieces, so we need the whole tree's value first. `tree_sum(root)` adds the root to the sums of its children: the left 10 is a leaf, and the right 10 sums `10 + 2 + 3`.\n\n`5 + 10 + 15 = 30`. From now on, an edge works only if its subtree is worth exactly the other side.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Odd totals can never split",
            text: "For root = [1,2,10,2,20,2] the total is 37 - odd - so no cut can balance it and the answer is false before any edge is examined.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "right subtree", left: "10 + 2", op: "+", right: "3", result: "15" },
            { kind: "calc", label: "tree_sum(root)", left: "5 + 10", op: "+", right: "15", result: "30" },
            { kind: "vars", items: [{ name: "total", value: "30" }] },
          ],
        },
        {
          title: "Edge root→L: sub = 10, rest = 20",
          body:
            "`stack` pops the root and looks at its first child, the left 10. The subtree below that edge is a single leaf, so `sub = tree_sum(10) = 10`.\n\nThe other tree is everything else: `total - sub = 30 - 10 = 20`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "rest = total − sub", left: "30", op: "−", right: "10", result: "20" },
            { kind: "vars", items: [{ name: "sub", value: "10" }, { name: "rest", value: "20" }] },
          ],
        },
        {
          title: "10 ≠ 20 → not this edge",
          body:
            "Compare the two halves: `10 == 20` is False, so cutting root → L does not balance. The child is pushed onto the stack and the loop moves to the next child of the root.\n\nOnly an edge whose subtree equals exactly half of the total will do.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "muted", 2: "active" },
            },
            { kind: "calc", left: "10", op: "==", right: "20", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "L: 10" }], topLabel: "top" },
          ],
        },
        {
          title: "Edge root→R: sub = 15, rest = 15",
          body:
            "The next child of the root is the right 10. This subtree is not a leaf, so `tree_sum` recurses: `10 + 2 + 3 = 15`.\n\nThe rest is `30 - 15 = 15` - this time the two sides look equal.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "muted", 2: "active", 5: "compare", 6: "compare" },
            },
            { kind: "calc", label: "sub = tree_sum(R)", left: "10 + 2", op: "+", right: "3", result: "15" },
            { kind: "calc", label: "rest = total − sub", left: "30", op: "−", right: "15", result: "15" },
          ],
        },
        {
          title: "15 == 15 → return True",
          body:
            "The comparison succeeds: cutting the edge to the right child leaves two trees of sum 15, so the function returns True immediately - the edges below 2 and 3 are never explored.\n\nWorst case (a path-shaped tree) every edge recomputes a large subtree sum, which is why this is O(n²).",
          pseudoLine: 11,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Recomputation is the cost",
            text: "tree_sum(child) re-walks the whole subtree for every edge. On a skewed tree that is 1 + 2 + ... + n ≈ n²/2 node visits.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "muted", 2: "found", 5: "visited", 6: "visited" },
            },
            { kind: "calc", left: "15", op: "==", right: "15", result: "True", verdict: "match", verdictText: "two equal halves → return" },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "subtree-sums-set",
      name: "Subtree sums + set",
      tagline: "One post-order pass records every real subtree sum, then a single lookup asks for half the total.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if root is None: return False",
        "sums = set()",
        "def collect(node):",
        "    if node is None: return 0",
        "    total = node.val + collect(node.left) + collect(node.right)",
        "    sums.add(total)",
        "    return total",
        "total = root.val + collect(root.left) + collect(root.right)",
        "return total % 2 == 0 and total // 2 in sums",
      ],
      code: `def check_equal_tree(root):
    if root is None:
        return False
    sums = set()

    def collect(node):
        if node is None:
            return 0
        total = node.val + collect(node.left) + collect(node.right)
        sums.add(total)
        return total

    total = root.val + collect(root.left) + collect(root.right)
    return total % 2 == 0 and total // 2 in sums`,
      steps: [
        {
          title: "Collect only real subtrees",
          body:
            "The trap: the root's own sum is the whole tree and no edge can ever cut above it. So `collect` is only ever called on the root's **children**, and the root's value is added by hand on line 13.\n\nEvery number that enters `sums` is therefore exactly one side of some possible cut.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(node = 10)", args: "root.left", state: "active" },
                { name: "total = 5 + ...", args: "root frame", state: "waiting" },
              ],
            },
            { kind: "hash", label: "sums", entries: [], emptyHint: "nothing collected yet" },
          ],
        },
        {
          title: "Left leaf: 10 + 0 + 0 = 10 → stored",
          body:
            "The left 10 has no children, so both recursive calls return 0 and `total = 10 + 0 + 0 = 10`.\n\nIt is a subtree below an edge, so it is added to `sums` and returned to the root frame.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "10 + 0", op: "+", right: "0", result: "10" },
            { kind: "hash", label: "sums", entries: [{ key: "10", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Right child: 10 + 2 + 3 = 15 → stored",
          body:
            "The right side is bigger. `collect(2)` returns 2 and `collect(3)` returns 3 - both are stored too, because each is a subtree below its own edge.\n\nThen the right 10 adds them: `10 + 2 + 3 = 15`, which also joins the set.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "visited", 6: "visited" },
            },
            { kind: "calc", left: "10 + 2", op: "+", right: "3", result: "15" },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "10", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "15", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root total: 5 + 10 + 15 = 30",
          body:
            "Back at the top, the root frame adds its own value to the two returned sums: `5 + 10 + 15 = 30`.\n\nThe root's 30 is **not** inserted into `sums` - there is no edge above the root to cut.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "5 + 10", op: "+", right: "15", result: "30" },
            {
              kind: "hash",
              label: "sums (root excluded)",
              entries: [
                { key: "10", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "15", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "30 % 2 = 0 → even",
          body:
            "Two equal halves must add up to the total, so the total has to be even. `30 % 2 = 0`, the guard passes.\n\nIf the remainder were 1, the function would return False right away.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "parity", left: "30", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even - a split is possible" },
          ],
        },
        {
          title: "30 // 2 = 15 → found in sums",
          body:
            "The needed subtree is exactly half: `30 // 2 = 15`. Look it up: 15 was stored when the right 10 finished.\n\nOne lookup answers the question - the cut is the edge between the root and the right 10.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "half", left: "30", op: "//", right: "2", result: "15" },
            {
              kind: "hash",
              label: "sums",
              entries: [
                { key: "10", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "3", value: "✓", state: "muted" },
                { key: "15", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes, O(h) space",
      tagline: "Sum once, then walk again and stop at the first subtree worth half - no set of all sums needed.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def tree_sum(node):",
        "    if node is None: return 0",
        "    return node.val + tree_sum(node.left) + tree_sum(node.right)",
        "total = tree_sum(root)",
        "if total % 2 != 0: return False",
        "half, found = total // 2, False",
        "def walk(node):",
        "    if node is None: return 0",
        "    sub = node.val + walk(node.left) + walk(node.right)",
        "    if node is not root and sub == half:",
        "        found = True",
        "    return sub",
        "walk(root)",
        "return found",
      ],
      code: `def check_equal_tree(root):
    def tree_sum(node):
        if node is None:
            return 0
        return node.val + tree_sum(node.left) + tree_sum(node.right)
    total = tree_sum(root)
    if total % 2 != 0:
        return False
    half, found = total // 2, False

    def walk(node):
        nonlocal found
        if node is None:
            return 0
        sub = node.val + walk(node.left) + walk(node.right)
        if node is not root and sub == half:
            found = True
        return sub

    walk(root)
    return found`,
      steps: [
        {
          title: "Pass 1: total = 30",
          body:
            "The set approach stores every subtree sum, but only one value is ever looked up: half of the total. So why keep them all?\n\nFirst pass: compute the total exactly like before - `5 + 10 + 15 = 30`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "5 + 10", op: "+", right: "15", result: "30" },
          ],
        },
        {
          title: "Even check, then half = 15",
          body:
            "Two computations before the walk: `30 % 2 = 0` passes the odd-total guard, and `30 // 2 = 15` is the number the second pass will hunt for.\n\nNothing is stored for the whole tree - just these two scalars.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "parity", left: "30", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even" },
            { kind: "calc", label: "half", left: "30", op: "//", right: "2", result: "15" },
            { kind: "vars", items: [{ name: "half", value: "15" }, { name: "found", value: "False" }] },
          ],
        },
        {
          title: "Walk left: 10 + 0 + 0 = 10",
          body:
            "The second pass recomputes subtree sums, but throws them away as fast as it gets them. At the left leaf: `sub = 10 + 0 + 0 = 10`.\n\nThe comparison with `half` happens only after the sum exists - next step.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "10 + 0", op: "+", right: "0", result: "10" },
            { kind: "vars", items: [{ name: "half", value: "15" }, { name: "found", value: "False" }] },
          ],
        },
        {
          title: "10 ≠ 15 → keep walking",
          body:
            "`10 == 15` is False, so `found` stays False. Note the extra guard: the comparison only counts nodes that are not the root - otherwise the whole-tree sum could match `half` when the total is 0.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "10", op: "==", right: "15", result: "False" },
            { kind: "vars", items: [{ name: "found", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Walk right: 2, 3 rejected, then 10 + 2 + 3 = 15",
          body:
            "Post-order again: the leaves 2 and 3 come first, each compared with 15 and rejected. Then the right 10 adds them: `10 + 2 + 3 = 15`.\n\nThe arithmetic comes first; the check is the next step.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "visited", 6: "visited" },
            },
            { kind: "calc", left: "10 + 2", op: "+", right: "3", result: "15" },
            { kind: "vars", items: [{ name: "half", value: "15" }, { name: "found", value: "False" }] },
          ],
        },
        {
          title: "15 == 15 and not root → found = True",
          body:
            "The sum matches `half` and this node is not the root, so `found` flips to True. The walk still finishes, but the answer is already decided.\n\nMemory used: one integer per open call - O(h), the height of the tree.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "15", op: "==", right: "15", result: "True", verdict: "match", verdictText: "subtree = half" },
            { kind: "vars", items: [{ name: "found", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return found = True",
          body:
            "The walk ends and the flag is returned: `true`. Compared with the set approach, we traded a set of n sums for a second traversal - same O(n) time, only O(h) memory.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 10, 10, "null", "null", 2, 3],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
