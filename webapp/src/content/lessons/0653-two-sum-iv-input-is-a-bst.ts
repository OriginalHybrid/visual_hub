import type { Lesson } from "../../lib/types";

export const twoSumIV: Lesson = {
  question: 653,
  statement:
    "Given the `root` of a binary search tree and an integer `k`, return `true` if there exist two nodes in the tree whose values sum to `k`, otherwise return `false`. Each node may be used at most once, and the two nodes must be different.",
  example: {
    input: "root = [5,3,6,2,4,null,7], k = 9",
    output: "true",
    explanation: "4 + 5 = 9 (also 2 + 7 = 9 and 3 + 6 = 9).",
  },
  tags: ["Hash Table", "Two Pointers", "Tree", "Depth-First Search", "Breadth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "collect-and-check-pairs",
      name: "Collect + check all pairs",
      tagline: "Flatten the tree into a list, then try every pair of values.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "def collect(node):",
        "    if node: values.append(node.val); collect(left); collect(right)",
        "collect(root)                     # any order works",
        "for i in range(len(values)):",
        "    for j in range(i + 1, len(values)):",
        "        if values[i] + values[j] == k: return True",
        "return False",
      ],
      code: `def find_target(root, k):
    values = []

    def collect(node):
        if not node:
            return
        values.append(node.val)
        collect(node.left)
        collect(node.right)

    collect(root)
    for i in range(len(values)):
        for j in range(i + 1, len(values)):
            if values[i] + values[j] == k:
                return True
    return False`,
      steps: [
        {
          title: "Flatten the tree first",
          body:
            "The tree structure is not needed to answer the question - only the multiset of values is. So collect every value into a list with any traversal.\n\nHere `collect` is preorder: node, then left, then right.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "active" },
              caption: "∅ = missing child",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "collect", args: "node=5 (root)", state: "active" }] },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Six values collected",
          body:
            "Preorder gives `[5, 3, 2, 4, 6, 7]`. The order is irrelevant for a pair search - what matters is that every node is in the list exactly once.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "values",
              values: [5, 3, 2, 4, 6, 7],
              states: { 0: "active" },
              caption: "preorder collection",
            },
            { kind: "vars", items: [{ name: "k", value: "9" }, { name: "n", value: "6" }] },
          ],
        },
        {
          title: "Pair (0,1): 5 + 3",
          body:
            "`i = 0` is pinned and `j` walks to its right. Add the two highlighted values - this is the first of the 6·5/2 = 15 possible pairs.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [5, 3, 2, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "5 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdictText: "8 ≠ k = 9 → next pair" },
          ],
        },
        {
          title: "Pair (0,2): 5 + 2",
          body: "`j` moves right: `5 + 2 = 7`, still not 9. Nothing is remembered between pairs - each one is computed from scratch.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [5, 3, 2, 4, 6, 7],
              states: { 0: "active", 1: "muted", 2: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              connectors: [{ from: 0, to: 2, label: "5 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7", verdictText: "7 ≠ k = 9 → next pair" },
          ],
        },
        {
          title: "Pair (0,3): 5 + 4",
          body:
            "`5 + 4 = 9` - equal to `k`! The pair exists, so the function can stop immediately and return `True`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [5, 3, 2, 4, 6, 7],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 3, label: "5 + 4", tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9", verdict: "match", verdictText: "equals k = 9" },
          ],
        },
        {
          title: "Return True",
          body:
            "Correct, but expensive: with no match the loops would check all n(n-1)/2 pairs, each in O(1) - that is O(n²). The next approaches remember values instead of re-adding everything.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "5 + 4 = 9" },
          ],
        },
      ],
    },
    {
      id: "dfs-set",
      name: "DFS + hash set",
      tagline: "For each node, ask the set for its complement k − val before storing the value.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "def visit(node):",
        "    if node is None: return False",
        "    need = k - node.val",
        "    if need in seen: return True",
        "    seen.add(node.val)",
        "    return visit(left) or visit(right)",
        "return visit(root)",
      ],
      code: `def find_target(root, k):
    seen = set()

    def visit(node):
        if not node:
            return False
        need = k - node.val
        if need in seen:
            return True
        seen.add(node.val)
        return visit(node.left) or visit(node.right)

    return visit(root)`,
      steps: [
        {
          title: "visit(5): need = 9 − 5",
          body:
            "Flip the question: for the current value, the perfect partner is `need = k - node.val`. Compute it first, then look.\n\nAt the root: `need = 9 - 5 = 4`, and `seen` is still empty.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "need = k − node.val", left: "9", op: "−", right: "5", result: "4" },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing stored yet" },
          ],
        },
        {
          title: "4 missing → store 5",
          body:
            "Look 4 up in `seen`: it is not there. So remember the current value for later nodes: `seen.add(5)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "visit(3): need 6, miss → store 3",
          body:
            "Recurse left. `need = 9 - 3 = 6`; 6 is not in `{5}`, so add 3 → `{5, 3}`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "need = k − node.val", left: "9", op: "−", right: "3", result: "6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=3 (L)", state: "active" },
                { name: "visit", args: "node=5 (root)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "✓" }, { key: "3", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "visit(2): need 7, miss → store 2",
          body:
            "`need = 9 - 2 = 7`; not in `{5, 3}` → `seen` becomes `{5, 3, 2}`. Still no partner for anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            { kind: "calc", label: "need = k − node.val", left: "9", op: "−", right: "2", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2 (L.L)", state: "active" },
                { name: "visit", args: "node=3 (L)", state: "waiting" },
                { name: "visit", args: "node=5 (root)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "5", value: "✓" }, { key: "3", value: "✓" }, { key: "2", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "visit(4): need = 9 − 4 = 5",
          body:
            "2 has no children, so the recursion backs up to 3 and goes right to 4. Compute the complement: `need = 9 - 4 = 5`.\n\nNow the lookup matters - 5 was stored at the very first node.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", label: "need = k − node.val", left: "9", op: "−", right: "4", result: "5" },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "5", value: "✓", state: "active" }, { key: "3", value: "✓" }, { key: "2", value: "✓" }],
            },
          ],
        },
        {
          title: "5 is in seen → return True",
          body:
            "The lookup hits: `5` is in the set, meaning some earlier node plus 4 equals 9 - concretely `5 + 4`. Return `True` without exploring the rest of the tree.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The BST order was never used",
            text: "This works on any binary tree. Each node is visited once with O(1) set operations → O(n) time and O(n) space.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "found", 4: "found", 1: "visited", 3: "visited" },
              connectors: [{ from: 0, to: 4, label: "5 + 4", tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9", verdict: "match", verdictText: "equals k = 9" },
            { kind: "hash", label: "seen", entries: [{ key: "5", value: "hit!", state: "found" }, { key: "3", value: "✓" }, { key: "2", value: "✓" }] },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "inorder-two-pointers",
      name: "Inorder + two pointers",
      tagline: "A BST traversed inorder is sorted - then squeeze the ends like two-sum on an array.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def inorder(node):",
        "    inorder(left); values.append(val); inorder(right)",
        "inorder(root)                     # BST order → sorted!",
        "left, right = 0, len(values) - 1",
        "while left < right:",
        "    total = values[left] + values[right]",
        "    if total == k: return True",
        "    if total < k: left += 1",
        "    else: right -= 1",
        "return False",
      ],
      code: `def find_target(root, k):
    values = []

    def inorder(node):
        if node:
            inorder(node.left)
            values.append(node.val)
            inorder(node.right)

    inorder(root)                 # BST order → sorted values
    left, right = 0, len(values) - 1
    while left < right:
        total = values[left] + values[right]
        if total == k:
            return True
        if total < k:
            left += 1
        else:
            right -= 1
    return False`,
      steps: [
        {
          title: "Inorder dives to the smallest",
          body:
            "Inorder on a BST visits values in sorted order: left subtree, node, right subtree. The first value ever appended is therefore the minimum.\n\n3 frames deep, node 2 has no left child, so it is appended: `values = [2]`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=2 (L.L)", state: "active" },
                { name: "inorder", args: "node=3 (L)", state: "waiting" },
                { name: "inorder", args: "node=5 (root)", state: "waiting" },
              ],
            },
            { kind: "array", label: "values", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Then 3 and its right child 4",
          body:
            "After 2 returns, 3 is appended, then its right child 4. `values = [2, 3, 4]` - already sorted, because that is exactly what inorder guarantees.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 1: "found", 3: "found", 4: "active", 0: "visited" },
            },
            { kind: "array", label: "values", values: [2, 3, 4], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Right side: 5, 6, 7",
          body:
            "The same walk appends 5, then 6, then 7. Final list: `[2, 3, 4, 5, 6, 7]` - the tree's values in sorted order.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 6: "found" },
            },
            {
              kind: "array",
              label: "values (sorted)",
              values: [2, 3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Pointers at both ends: 2 and 7",
          body:
            "Now the problem is two-sum on a sorted array. The smallest value is at `left = 0`, the largest at `right = 5`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [2, 3, 4, 5, 6, 7],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              states: { 0: "active", 5: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "9" }, { name: "left", value: "0" }, { name: "right", value: "5" }] },
          ],
        },
        {
          title: "Add: 2 + 7",
          body: "Compute the sum of the two ends first - no decision yet: `2 + 7 = 9`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [2, 3, 4, 5, 6, 7],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              states: { 0: "active", 5: "compare" },
              connectors: [{ from: 0, to: 5, label: "2 + 7", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
          ],
        },
        {
          title: "Equals k → return True",
          body:
            "`9 == k`, so the pair (2, 7) is the answer. (If the sum were smaller than k, `left` would move right; if larger, `right` would move left - each move discards one end that cannot work.)",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [2, 3, 4, 5, 6, 7],
              pointers: [{ name: "left", index: 0, tone: "mint" }, { name: "right", index: 5, tone: "mint" }],
              states: { 0: "found", 5: "found" },
              connectors: [{ from: 0, to: 5, label: "2 + 7", tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "7", result: "9", verdict: "match", verdictText: "equals k = 9" },
          ],
        },
        {
          title: "Return True",
          body:
            "Inorder is O(n), and the two pointers move at most n times together - O(n) overall. The price is the full sorted list in memory.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-bst-iterators",
      name: "Two BST iterators",
      tagline: "Keep a smallest-iterator and a largest-iterator as two stacks - O(h) memory, no full list.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def push(stack, node, left):         # dive one side",
        "    while node: stack.append(node); node = next side",
        "lo_stack, hi_stack = [], []",
        "push(lo, root, True); push(hi, root, False)",
        "while both non-empty:",
        "    lo, hi = tops",
        "    if lo >= hi: return False        # pointers crossed",
        "    total = lo + hi",
        "    if total == k: return True",
        "    if total < k: move lo forward",
        "    else: move hi backward",
        "return False",
      ],
      code: `def find_target(root, k):
    def push(stack, node, left):
        while node:
            stack.append(node)
            node = node.left if left else node.right

    lo_stack, hi_stack = [], []
    push(lo_stack, root, True)
    push(hi_stack, root, False)
    while lo_stack and hi_stack:
        lo, hi = lo_stack[-1].val, hi_stack[-1].val
        if lo >= hi:
            return False
        total = lo + hi
        if total == k:
            return True
        if total < k:
            push(lo_stack, lo_stack.pop().right, True)
        else:
            push(hi_stack, hi_stack.pop().left, False)
    return False`,
      steps: [
        {
          title: "Left spine: smallest on top",
          body:
            "Instead of materializing the sorted list, simulate the inorder walk with a stack. `push(lo, root, True)` dives left: `[5, 3, 2]` - the top is the smallest value not used yet.\n\nThis is the same idea as the iterative inorder traversal.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "lo_stack (smallest)",
              items: [{ value: "5" }, { value: "3" }, { value: "2", state: "active" }],
              topLabel: "top = smallest",
            },
            { kind: "stack", label: "hi_stack (largest)", items: [] },
          ],
        },
        {
          title: "Right spine: largest on top",
          body:
            "The mirror image: `push(hi, root, False)` dives right, so `[5, 6, 7]` with 7 on top - the largest value not used yet.\n\nTwo stacks, each at most the tree height deep.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", 7],
              indexLabels: ["root", "L", "R", "L.L", "L.R", "R.L", "R.R"],
              states: { 0: "visited", 2: "visited", 6: "active" },
            },
            { kind: "stack", label: "lo_stack (smallest)", items: [{ value: "5" }, { value: "3" }, { value: "2" }], topLabel: "top = smallest" },
            { kind: "stack", label: "hi_stack (largest)", items: [{ value: "5" }, { value: "6" }, { value: "7", state: "active" }], topLabel: "top = largest" },
          ],
        },
        {
          title: "Tops: 2 and 7 have not crossed",
          body:
            "Compare the two tops. `2 >= 7` is False, so the pointers have not crossed and a valid pair may still exist.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "7", result: "True", verdictText: "2 >= 7 is False → continue" },
            { kind: "stack", label: "lo_stack", items: [{ value: "5" }, { value: "3" }, { value: "2", state: "compare" }], topLabel: "lo" },
            { kind: "stack", label: "hi_stack", items: [{ value: "5" }, { value: "6" }, { value: "7", state: "compare" }], topLabel: "hi" },
          ],
        },
        {
          title: "Sum: 2 + 7",
          body: "Compute before deciding: `2 + 7 = 9`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
            { kind: "vars", items: [{ name: "k", value: "9" }, { name: "total", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Equals k → return True",
          body:
            "`9 == k` → `True`. (If the sum were smaller, the lo stack would advance like an inorder walk; if larger, the hi stack would step backwards.)",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "7", result: "9", verdict: "match", verdictText: "equals k = 9" },
          ],
        },
        {
          title: "Return True",
          body:
            "Each value enters and leaves a stack at most once → O(n) time, but the stacks only ever hold a root-to-leaf path → O(h) space. On a balanced tree that is O(log n).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
