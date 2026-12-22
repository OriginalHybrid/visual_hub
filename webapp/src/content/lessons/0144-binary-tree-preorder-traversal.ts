import type { Lesson } from "../../lib/types";

export const binaryTreePreorderTraversal: Lesson = {
  question: 144,
  statement:
    "Given the `root` of a binary tree, return its preorder traversal as a list of node values: the node itself first, then everything in its left subtree, then everything in its right subtree.",
  example: {
    input: "root = [1, null, 2, 3]",
    output: "[1, 2, 3]",
    explanation: "1 is visited first; then its right subtree in preorder: 2, then 3 (2's left child).",
  },
  tags: ["Stack", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive preorder",
      tagline: "Follow the definition literally: record the node, recurse left, recurse right.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "def visit(node):",
        "    if node is None: return",
        "    result.append(node.val)   # node first",
        "    visit(node.left)          # then the whole left subtree",
        "    visit(node.right)         # then the whole right subtree",
        "visit(root)",
        "return result",
      ],
      code: `def preorder_traversal(root):
    result = []

    def visit(node):
        if node is None:
            return
        result.append(node.val)
        visit(node.left)
        visit(node.right)

    visit(root)
    return result`,
      steps: [
        {
          title: "Enter visit(1)",
          body:
            "Preorder is **node → left → right**, and recursion mirrors that definition: `visit` handles one subtree and delegates its children to smaller calls.\n\nThe tree is the LeetCode level-order list `[1, null, 2, 3]`: 1 has no left child, its right child is 2, and 2's left child is 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "root 1 · right child 2 · 2's left child 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Guard: 1 is not None",
          body:
            "The first line of `visit` checks the base case. Compute it: `node is None` with `node = 1` is **False**, so this call continues instead of returning.\n\nThat decision is what lets the three lines below it run.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "node is None", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Record 1 first",
          body:
            "Preorder records the node **before** descending - this is the one line that distinguishes it from inorder. `result = [1]`.\n\nNext the call recurses into the left subtree.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1", state: "active" }],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Left subtree: visit(None)",
          body:
            "Compute the argument: `1.left` is `None`. The new frame hits the base case and returns immediately - an empty subtree contributes nothing to `result`.\n\nFrame `None` pops, frame 1 keeps waiting.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "1 has no left child",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=None", state: "returning" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "None" },
                { name: "node is None", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: enter visit(2)",
          body:
            "`1.right = 2`, so a frame for 2 is pushed on top while 1 waits for it to finish.\n\nThe entire right subtree is traversed before `visit(1)` returns - that is the last part of node → left → **right**.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1] },
          ],
        },
        {
          title: "Guard: 2 is not None",
          body:
            "The same base-case check runs for node 2: `2 is None` is **False**, so `visit(2)` proceeds instead of returning.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "node is None", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Record 2, then go left",
          body:
            "Append 2 → `result = [1, 2]`. Its left child is 3, so the next call is `visit(3)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Enter visit(3)",
          body:
            "`2.left = 3`, so the recursion goes one level deeper. Three frames are alive now: 3 on top, then 2, then 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=3", state: "active" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 2] },
          ],
        },
        {
          title: "Record 3",
          body:
            "The guard is False for 3 too, so it is appended → `result = [1, 2, 3]`.\n\nNow compute 3's children: `3.left` and `3.right` are both `None`, so the two calls below this line return immediately.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=3", state: "active" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "Unwind: 3 pops",
          body:
            "Both child calls of 3 returned `None`, so `visit(3)` ends and its frame pops. Control lands back in `visit(2)` at line 9, the right-subtree call.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned from", value: "visit(3)" }] },
          ],
        },
        {
          title: "2's right is None → everything pops",
          body:
            "`2.right` is `None`, so the call at line 9 returns at once and `visit(2)` ends. Back in `visit(1)`, its right subtree is finished as well - the last frame pops.\n\nEvery node was appended exactly once, on entry.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1", state: "returning" }],
            },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "The initial call returns the accumulated list. Because a node is recorded before its children are explored, the output is simply the order in which nodes are entered.\n\nRecursion depth is the tree height `h`, so the call stack costs `O(h)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "preorder: node, left, right" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Pop a node, record it, and push its children right-then-left so the left one pops next.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return []",
        "stack, result = [root], []",
        "while stack:",
        "    node = stack.pop()",
        "    result.append(node.val)                 # visit on pop",
        "    if node.right: stack.append(node.right)  # right first...",
        "    if node.left:  stack.append(node.left)   # ...so left pops first",
        "return result",
      ],
      code: `def preorder_traversal(root):
    if root is None:
        return []
    stack, result = [root], []
    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.right:
            stack.append(node.right)
        if node.left:
            stack.append(node.left)
    return result`,
      steps: [
        {
          title: "Start with the root on the stack",
          body:
            "The recursion's call stack can be replaced by an explicit stack - we store the pending nodes ourselves.\n\nA stack is LIFO: the **last** node pushed is popped first. Keep that in mind, it decides the push order.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Push right, pop left",
            text: "Pushing the right child before the left means the left child sits on top and is popped first - exactly the preorder order node → left → right.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "root 1 · right child 2 · 2's left child 3",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1",
          body:
            "The loop takes the top of the stack: `node = stack.pop()` → 1. The stack is empty again until we push 1's children.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "node", value: "1" }] },
          ],
        },
        {
          title: "Record 1",
          body:
            "A node is visited when it is popped, so append it immediately: `result = [1]`.\n\nNow decide what to push so the rest is visited in preorder.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Push right 2 - left is empty",
          body:
            "Compute both children: `1.right = 2` exists → push it. `1.left = None` → nothing to push.\n\nBecause we push **right before left**, the left subtree (when it exists) always pops first - that is how the stack preserves node → left → right.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "compare" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node.right", value: "2 → push" },
                { name: "node.left", value: "None → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 2",
          body: "The top is 2, so `node = 2` and the stack empties again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "node", value: "2" }] },
          ],
        },
        {
          title: "Record 2",
          body: "Append → `result = [1, 2]`. 2's children are next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Push left 3 - right is empty",
          body:
            "Compute both children of 2: `2.right = None` → skip, `2.left = 3` → push.\n\n3 sits on top, so it is popped before anything else.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "compare" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node.right", value: "None → skip", state: "muted" },
                { name: "node.left", value: "3 → push" },
              ],
            },
          ],
        },
        {
          title: "Pop 3",
          body: "Pop the top: `node = 3`, stack empty.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "active" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "node", value: "3" }] },
          ],
        },
        {
          title: "Record 3",
          body:
            "Append → `result = [1, 2, 3]`. Both children of 3 are `None`, so nothing is pushed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [1, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "Stack empty → loop ends",
          body:
            "After 3 there is nothing left to push, so `while stack` becomes False. Each node was pushed once and popped once.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "The same order as recursion, with an explicit stack of `O(h)` in the worst case (a chain) - here the stack never held more than one node.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "morris",
      name: "Morris traversal",
      tagline: "Thread each predecessor's empty right pointer back to its ancestor - visit while threading, no stack at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "curr, result = root, []",
        "while curr:",
        "    if curr.left is None:          # no left subtree → visit now",
        "        result.append(curr.val)",
        "        curr = curr.right",
        "    else:",
        "        node = curr.left           # rightmost node of the left subtree",
        "        while node.right and node.right != curr:",
        "            node = node.right",
        "        if node.right is None:     # first visit → visit, thread, descend",
        "            result.append(curr.val)",
        "            node.right = curr",
        "            curr = curr.left",
        "        else:                      # thread found → unlink, go right",
        "            node.right = None",
        "            curr = curr.right",
        "return result",
      ],
      code: `def preorder_traversal(root):
    curr, result = root, []
    while curr:
        if curr.left is None:
            result.append(curr.val)
            curr = curr.right
        else:
            node = curr.left
            while node.right and node.right != curr:
                node = node.right
            if node.right is None:
                result.append(curr.val)
                node.right = curr
                curr = curr.left
            else:
                node.right = None
                curr = curr.right
    return result`,
      steps: [
        {
          title: "Threads instead of a stack",
          body:
            "Morris asks: the stack only exists to find the way back up - what if the tree stored that itself? The empty right pointer of a node's predecessor can point back to the ancestor as a temporary **thread**.\n\nStart with `curr = root` and keep `threads` visible; every thread created is removed later so the tree is restored.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "warn",
            title: "Temporary modification",
            text: "Morris changes the tree while it runs. Every thread is removed on the second visit, so the tree ends restored - but the traversal is not read-only while in progress.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "root 1 · right child 2 · 2's left child 3",
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "curr = 1: no left child",
          body:
            "Compute `curr.left`: 1 has no left child, so there is no left subtree to finish first - this node can be visited immediately.\n\nThis is the `if` branch, the same one inorder uses.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "curr.left", value: "None", state: "muted" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
          ],
        },
        {
          title: "Append 1, curr = 2",
          body:
            "Append 1 → `result = [1]`, then follow the real right edge: `curr = 1.right = 2`.\n\nNo thread is involved - 1's right pointer is a genuine child.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "curr = 2: find its predecessor",
          body:
            "2 **has** a left child, so before visiting 2 we must finish that subtree. To come back, find the rightmost node of the left subtree: start at `node = 3` and walk right while possible.\n\nCompute: `3.right` is `None` → the walk stops immediately, `node = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "compare" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2" },
                { name: "node", value: "3" },
                { name: "node.right", value: "None" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
          ],
        },
        {
          title: "First visit → append 2",
          body:
            "`node.right is None` means 2 has never been entered before. **Preorder appends now**, before descending - unlike inorder, which would wait until the left subtree is done.\n\n`result = [1, 2]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "compare" },
              ],
            },
            { kind: "array", label: "result", values: [1, 2], states: { 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "node.right", value: "None", state: "muted" },
                { name: "decision", value: "first visit" },
              ],
            },
          ],
        },
        {
          title: "Thread 3.right → 2",
          body:
            "Store the way back: `3.right = curr` makes 3's empty right pointer point at 2. The `threads` table records it - in memory it is just a pointer.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "active", tag: "thread → 2" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "3.right", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "Descend: curr = 3",
          body:
            "Now enter the left subtree: `curr = curr.left = 3`. The thread from 3 will lead back to 2 when that subtree is finished.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "active", tag: "thread → 2" },
              ],
              caption: "3 enters · 2 is waiting to be finished",
            },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "3.right", value: "2", state: "new" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }] },
          ],
        },
        {
          title: "curr = 3: no left child → append 3",
          body:
            "3 has no left child, so it is visited immediately: `result = [1, 2, 3]`. Then `curr = 3.right` - which is the thread, not a child.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "found", tag: "thread → 2" },
              ],
            },
            { kind: "array", label: "result", values: [1, 2, 3], states: { 2: "found" } },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "3.right", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Follow 3.right back to 2",
          body:
            "`curr = 3.right` leads to 2 **via the thread**. It is the same line as following a real edge - the pointer does not care what it points at.\n\nThis is the second visit to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "visited", tag: "thread → 2" },
              ],
            },
            { kind: "vars", items: [{ name: "curr", value: "2 (via thread)" }] },
          ],
        },
        {
          title: "Walk from 3 meets the thread",
          body:
            "2 has a left child again, so walk rightmost from `node = 3`. Now `3.right` equals `curr = 2` - the loop's second condition stops the walk.\n\nA thread pointing back to `curr` means: the left subtree was already fully visited.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "visited", tag: "thread → 2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2" },
                { name: "node", value: "3" },
                { name: "node.right == curr", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unlink the thread, curr = None",
          body:
            "Second visit to 2: the `else` branch removes the thread (`3.right = None`, tree restored) and moves on: `curr = 2.right = None`.\n\nThe loop ends. Every node was appended exactly once, and no stack was ever used.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "all threads removed" },
            { kind: "vars", items: [{ name: "curr", value: "None" }] },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "Same output as the other two approaches, but constant extra space: each edge is walked a constant number of times, so time stays `O(n)` while space is `O(1)`.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
