import type { Lesson } from "../../lib/types";

export const kthSmallestElementInBST: Lesson = {
  question: 230,
  statement:
    "Given the `root` of a binary search tree and an integer `k`, return the `k`-th smallest value (1-indexed) of all the values in the tree.",
  example: {
    input: "root = [3, 1, 4, null, 2], k = 1",
    output: "1",
    explanation:
      "The level-order list means root 3, its left child 1 and right child 4, and 1 has a right child 2. Inorder reads 1, 2, 3, 4, so the 1st smallest is 1.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect all values, sort",
      tagline: "Walk the whole tree, dump every value into a list, sort it, take index k - 1.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "def collect(node):",
        "    if not node: return",
        "    vals.append(node.val)",
        "    collect(node.left)",
        "    collect(node.right)",
        "collect(root)",
        "vals.sort()",
        "return vals[k - 1]",
      ],
      code: `def kth_smallest(root, k):
    vals = []
    def collect(node):
        if not node:
            return
        vals.append(node.val)
        collect(node.left)
        collect(node.right)
    collect(root)
    vals.sort()
    return vals[k - 1]`,
      steps: [
        {
          title: "Start: collect(3), vals empty",
          body:
            "The tree is given in level order: `[3, 1, 4, null, 2]` means root 3, left child 1, right child 4, and 1's right child 2.\n\nThe simplest plan: visit every node, store its value, then sort the list. Call `collect(3)` with `k = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
              caption: "3's left child 1 · 3's right child 4 · 1's right child 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "collect(3)", args: "node = 3", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[]" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Visit 3 → vals = [3]",
          body:
            "The call appends the current value first, then recurses into the children - a preorder walk. `vals` becomes `[3]` and the next call goes to `3.left = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "collect(3)", args: "visit 3", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[3]" }] },
          ],
        },
        {
          title: "collect(1): visit 1 → vals = [3, 1]",
          body:
            "`3.left = 1` is not None, so a new frame starts and appends 1: `vals = [3, 1]`.\n\nNotice the order is arbitrary with respect to value - nothing here uses the BST property.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(1)", args: "node = 1", state: "active" },
                { name: "collect(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[3, 1]" }] },
          ],
        },
        {
          title: "1.left = None → return",
          body:
            "The base case checks `if not node` before anything else. `1.left` is None, so that call returns immediately without touching `vals` - this is what makes the recursion stop at the leaves.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(None)", args: "1.left", state: "returning" },
                { name: "collect(1)", state: "active" },
                { name: "collect(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "1.right = 2 → visit 2 → vals = [3, 1, 2]",
          body:
            "Back in `collect(1)`, the right call enters node 2: append 2, then both of 2's children are None and return at once.\n\n`vals = [3, 1, 2]` - still unsorted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(2)", args: "node = 2", state: "active" },
                { name: "collect(1)", state: "waiting" },
                { name: "collect(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[3, 1, 2]" }] },
          ],
        },
        {
          title: "3.right = 4 → visit 4 → vals = [3, 1, 2, 4]",
          body:
            "The last branch is `collect(3.right = 4)`: append 4. Its children are None, so every frame finishes.\n\n`vals` now holds each of the four values exactly once, in visit order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R", state: "active" },
                { label: "2", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect(4)", args: "node = 4", state: "active" }],
            },
            { kind: "vars", items: [{ name: "vals", value: "[3, 1, 2, 4]" }] },
          ],
        },
        {
          title: "Sort: [3, 1, 2, 4] → [1, 2, 3, 4]",
          body:
            "The visit order was arbitrary, so the list is not sorted; `vals.sort()` fixes it. This costs O(n log n) in total - and it ignores the BST property entirely, which the next approaches exploit.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "vals (before)",
              values: [3, 1, 2, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "array", label: "vals (after sort)", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Index: k − 1 = 1 − 1 = 0",
          body:
            "`k` is 1-indexed while the list is 0-indexed, so the k-th smallest sits at `k - 1`. Compute it: `1 - 1 = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "index", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "k - 1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "vals[0] = 1 → answer",
          body: "Index 0 of the sorted list holds 1, the smallest value in the tree - and for `k = 1` that is the answer.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "k-1", index: 0 }],
            },
            { kind: "answer", label: "return", value: "1", sub: "sorted vals[0]" },
          ],
        },
      ],
    },
    {
      id: "inorder-list",
      name: "Inorder into a list",
      tagline: "A BST's inorder walk is already sorted - collect it and index k - 1, no sort needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "def inorder(node):",
        "    if not node: return",
        "    inorder(node.left)",
        "    vals.append(node.val)",
        "    inorder(node.right)",
        "inorder(root)",
        "return vals[k - 1]",
      ],
      code: `def kth_smallest(root, k):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(root)
    return vals[k - 1]`,
      steps: [
        {
          title: "Start: inorder(3)",
          body:
            "Use the BST property: inorder (left → node → right) visits the values in sorted order. So collect them with inorder and skip the sort.\n\nCall `inorder(3)`; `vals` starts empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
              caption: "3's left child 1 · 3's right child 4 · 1's right child 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(3)", args: "node = 3", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[]" }] },
          ],
        },
        {
          title: "Descend left: inorder(1) first",
          body:
            "Unlike the previous approach, 3 is **not** visited yet: inorder goes into the left subtree first, so it calls `inorder(3.left = 1)` and 3 waits.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L", state: "compare" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "node = 1", state: "active" },
                { name: "inorder(3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1.left = None → return",
          body:
            "`if not node` runs first: None is falsy, so the call returns before `vals.append` is ever reached.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(None)", args: "1.left", state: "returning" },
                { name: "inorder(1)", state: "active" },
                { name: "inorder(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Visit 1 → vals = [1]",
          body:
            "With the left side finished, the node itself is appended: `vals = [1]`.\n\nThis is the smallest value in the tree, and a BST emits it first - exactly how sorted order emerges for free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "visit 1", state: "active" },
                { name: "inorder(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1]" }] },
          ],
        },
        {
          title: "1.right = 2 → visit 2 → vals = [1, 2]",
          body:
            "`inorder(2)` runs: its left is None → return, append 2, its right is None → return. `vals = [1, 2]`.\n\nThen `inorder(1)` finishes and control returns to the waiting frame of 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(2)", args: "node = 2", state: "active" },
                { name: "inorder(1)", state: "waiting" },
                { name: "inorder(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Back in 3: visit 3 → vals = [1, 2, 3]",
          body:
            "3's left subtree is done, so 3 itself is appended: `vals = [1, 2, 3]`. Then the walk turns to `3.right = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R", state: "visited" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(3)", args: "visit 3", state: "active" }] },
            { kind: "vars", items: [{ name: "vals", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "3.right = 4 → visit 4 → vals = [1, 2, 3, 4]",
          body:
            "`inorder(4)`: left is None, append 4, right is None. All frames finish.\n\nThe list came out sorted with no sort call - the BST did the ordering.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R", state: "active" },
                { label: "2", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "inorder(4)", args: "node = 4", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 2, 3, 4]" }] },
          ],
        },
        {
          title: "k − 1 = 0 → vals[0] = 1",
          body:
            "Index the sorted list at `k - 1 = 1 - 1 = 0`: `vals[0] = 1`.\n\nO(n) time and O(n) space - better than sorting, but it still visits the entire tree even though only the first value was needed.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "index", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "k-1", index: 0 }],
            },
            { kind: "answer", label: "return", value: "1", sub: "inorder is already sorted" },
          ],
        },
      ],
    },
    {
      id: "stack-early-stop",
      name: "Inorder with early stop (stack)",
      tagline: "Simulate the inorder walk with an explicit stack and stop the moment the k-th value is popped.",
      time: "O(h + k)",
      space: "O(h)",
      pseudocode: [
        "stack, node = [], root",
        "while stack or node:",
        "    while node:",
        "        stack.append(node)",
        "        node = node.left",
        "    node = stack.pop()",
        "    k -= 1",
        "    if k == 0: return node.val",
        "    node = node.right",
      ],
      code: `def kth_smallest(root, k):
    stack = []
    node = root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
      steps: [
        {
          title: "Start: stack empty, node = 3",
          body:
            "The recursion used O(n) memory because every value was collected. Here the same inorder walk is done by hand with a stack that only holds the current path - and it stops as soon as the k-th value appears.\n\n`stack = []`, `node = 3`, `k = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
              caption: "3's left child 1 · 3's right child 4 · 1's right child 2",
            },
            { kind: "stack", label: "stack (bottom → top)", items: [], topLabel: "top = next value" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Push 3, descend to 1",
          body:
            "`node = 3` is not None, so push it and follow `3.left = 1`. 3 stays on the stack until its left subtree is done.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "1", parent: 0, side: "L", state: "compare" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "1 (3.left)" }] },
          ],
        },
        {
          title: "Push 1, descend to None",
          body:
            "`node = 1` is not None either: push it and follow `1.left = None`.\n\nThe inner loop now ends - and the top of the stack is the smallest unvisited value.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "3" }, { value: "1", state: "active" }],
              topLabel: "top = next value",
            },
            { kind: "vars", items: [{ name: "node", value: "None (1.left)" }] },
          ],
        },
        {
          title: "Pop 1 → in-order visit 1",
          body:
            "`node = stack.pop()` gives 1. Popping **is** the visit: the stack holds exactly the path whose left sides are finished, so its top is always the next value in sorted order.\n\nStack is now `[3]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "4", parent: 0, side: "R" },
                { label: "2", parent: 1, side: "R" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "3" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "node", value: "1" }] },
          ],
        },
        {
          title: "k = 1 − 1 = 0",
          body:
            "Each visit consumes one rank: `k` counts how many more values are needed. Compute the new value before testing anything: `1 - 1 = 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "k", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "k == 0 → return 1",
          body:
            "`0 == 0` is true, so `node.val = 1` is returned immediately - values 2, 3 and 4 are never visited. That early exit is the O(h + k) win over the full traversal.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why O(h + k)",
            text: "h pushes get to the leftmost node, then each of the k visits costs one pop plus at most a few pushes on the way right.",
          },
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "the 1st popped value" },
          ],
        },
        {
          title: "For k = 2: node = 1.right = 2",
          body:
            "If `k` had been 2, the decrement would leave `k = 1`, so line `node = node.right` would run: move to 2 and repeat. 2 has no left child, so it is pushed and popped next, decrementing `k` to 0 and returning 2.\n\nIn general the pops emit 1, 2, 3, 4 - sorted order, one value at a time.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "inorder sequence",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "active" },
              caption: "each pop emits the next smallest value",
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "3" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2 (1.right)" },
                { name: "k (if it were 2)", value: "1 after the visit" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
