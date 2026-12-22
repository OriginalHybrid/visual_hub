import type { Lesson } from "../../lib/types";

export const binaryTreeInorderTraversal: Lesson = {
  question: 94,
  statement:
    "Given the `root` of a binary tree, return its inorder traversal as a list of node values: traverse the whole left subtree, then the node itself, then the whole right subtree.",
  example: {
    input: "root = [1, null, 2, 3]",
    output: "[1, 3, 2]",
    explanation: "1 has no left child, so it comes first; then 3 (2's left child), then 2.",
  },
  tags: ["Stack", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive inorder",
      tagline: "Follow the definition literally: recurse left, record the node, recurse right.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "def visit(node):",
        "    if node is None: return",
        "    visit(node.left)          # whole left subtree first",
        "    result.append(node.val)   # then the node itself",
        "    visit(node.right)         # then the right subtree",
        "visit(root)",
        "return result",
      ],
      code: `def inorder_traversal(root):
    result = []

    def visit(node):
        if node is None:
            return
        visit(node.left)
        result.append(node.val)
        visit(node.right)

    visit(root)
    return result`,
      steps: [
        {
          title: "Enter visit(1)",
          body:
            "Inorder is **left → node → right**, and recursion says exactly that: `visit` handles one subtree, delegating its children to smaller calls.\n\nThe tree is the LeetCode level-order list `[1, null, 2, 3]`: root 1 has no left child, its right child is 2, and 2's left child is 3.",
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
          title: "1.left is None → return",
          body:
            "The first statement of `visit(1)` calls `visit(1.left)`. Compute the argument first: `1.left` is `None`, so the new frame hits the base case and returns immediately.\n\nAn empty subtree contributes nothing - no value is appended here.",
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
                { name: "node is None", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Append 1",
          body:
            "The left subtree is finished (it was empty), so `visit(1)` resumes at line 8 and records the node itself: `result = [1]`.\n\nThat is the “node” in left → **node** → right.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "1 visited",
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
          title: "Go right: visit(2)",
          body:
            "Line 9 recurses into the right subtree. `1.right = 2`, so a frame for 2 is pushed on top while frame 1 waits for it.\n\nThe whole right subtree is traversed before 1's call ends.",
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
              caption: "1 done · now exploring 2",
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
          title: "2.left = 3 → visit(3)",
          body:
            "For node 2 the left child is not `None` - it is 3. The recursion goes one level deeper before 2 is ever appended.\n\nThree frames are stacked now: 3 on top, then 2, then 1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "compare" },
              ],
              caption: "descending into 3, the leftmost node",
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
            { kind: "array", label: "result", values: [1] },
          ],
        },
        {
          title: "3.left is None → return",
          body:
            "Node 3 has no children at all. `visit(3.left)` receives `None` and returns immediately, exactly like step 2 did for 1.\n\n3 is now the leftmost unvisited node - nothing may be appended before it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=None", state: "returning" },
                { name: "visit", args: "node=3", state: "waiting" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "None" },
                { name: "node is None", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Append 3",
          body:
            "Back in `visit(3)`: its left side was empty, so line 8 appends 3 → `result = [1, 3]`.\n\n3 is the first value of 2's left subtree, so it lands before 2.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "active", 3: "found" },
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
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "3.right is None → unwind to 2",
          body:
            "`visit(3.right)` gets `None` and returns, so `visit(3)` is finished and its frame pops. Control lands back in `visit(2)` right after its line 7 call.\n\n2's left subtree is complete: the single value 3 was appended.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "visited" },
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
                { name: "3.right", value: "None" },
                { name: "returned from", value: "visit(3)" },
              ],
            },
          ],
        },
        {
          title: "Append 2, then unwind",
          body:
            "`visit(2)` resumes at line 8 and appends 2 → `result = [1, 3, 2]`. Next it calls `visit(2.right)`, which is `None` and returns at once, so frame 2 also pops.\n\nOnly frame 1 is left, and its right subtree is done - the whole traversal is complete.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "found", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1", state: "returning" }],
            },
            { kind: "array", label: "result", values: [1, 3, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Return [1, 3, 2]",
          body:
            "The initial call returns the accumulated list. Every node was visited once, and each was appended exactly between its left and right subtrees.\n\nRecursion depth is the tree height `h`, which is why the stack is `O(h)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[1, 3, 2]", sub: "inorder: left, node, right" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Dive left pushing nodes, pop the leftmost pending one, visit it, then pivot right.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack, result, node = [], [], root",
        "while node or stack:",
        "    while node:                 # dive as far left as possible",
        "        stack.append(node)",
        "        node = node.left",
        "    node = stack.pop()          # leftmost node not yet visited",
        "    result.append(node.val)     # visit it",
        "    node = node.right           # then its right subtree",
        "return result",
      ],
      code: `def inorder_traversal(root):
    stack, result = [], []
    node = root
    while node or stack:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        result.append(node.val)
        node = node.right
    return result`,
      steps: [
        {
          title: "Start at the root",
          body:
            "The recursion can be replaced by an explicit stack: the call stack stored pending nodes, so we store them ourselves.\n\n`node` is the node currently being explored, and the stack holds nodes whose left side is still being descended.",
          pseudoLine: 1,
          codeLine: 3,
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
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Push 1, then go left",
          body:
            "The inner loop runs while `node` is truthy. `node = 1` is truthy, so push it and move on: `node = 1.left = None`.\n\nPushing before descending is what lets us come back to 1 later.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None (1.left)" }] },
          ],
        },
        {
          title: "Pop 1 - it is leftmost",
          body:
            "`node` is `None`, so the dive stops. The stack is not empty, so the outer loop continues and pops.\n\nThe top of the stack is always the leftmost node whose left side is already fully explored - here that is 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            { kind: "vars", items: [{ name: "popped", value: "1" }] },
          ],
        },
        {
          title: "Visit 1, pivot right",
          body:
            "Append the popped value → `result = [1]`. Then set `node = 1.right = 2`: the node's own value is done, so the next task is its right subtree.\n\nNotice the order: pop, visit, then move right - never before.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "node", value: "2" }] },
          ],
        },
        {
          title: "Dive from 2: push 2, then 3",
          body:
            "`node = 2` is truthy → push 2, go to 2.left = 3. `3` is truthy → push 3, go to 3.left = None.\n\nThe stack now reads 2 then 3 bottom-to-top: 3 is on top because it is the deepest left node.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None (3.left)" }] },
          ],
        },
        {
          title: "Pop 3",
          body:
            "Again `node` is `None`, so we pop. 3 has no left child of its own, which is exactly why it ended up on top.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            { kind: "vars", items: [{ name: "popped", value: "3" }] },
          ],
        },
        {
          title: "Visit 3, pivot right",
          body:
            "Append 3 → `result = [1, 3]`; then `node = 3.right = None`. The stack still holds 2, waiting for its turn.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "active", 3: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "node", value: "None (3.right)" }] },
          ],
        },
        {
          title: "Pop 2",
          body:
            "`node` is `None` but the stack is not, so pop 2. Its entire left subtree has already been visited - that is the invariant the stack maintains.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            { kind: "vars", items: [{ name: "popped", value: "2" }] },
          ],
        },
        {
          title: "Visit 2, right is None",
          body:
            "Append 2 → `result = [1, 3, 2]`, then `node = 2.right = None`. Both the node and the stack are now empty, so the outer `while` condition is False.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "found", 3: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [1, 3, 2], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Both empty → return",
          body:
            "Every node was pushed once and popped once, so the total work is `O(n)` and the stack never holds more than the tree height `h`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[1, 3, 2]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "morris",
      name: "Morris traversal",
      tagline: "Reuse the null right pointers as temporary threads back to the ancestor - no stack at all.",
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
        "        if node.right is None:     # first visit → make a thread",
        "            node.right = curr",
        "            curr = curr.left",
        "        else:                      # thread found → unlink and visit",
        "            result.append(curr.val)",
        "            node.right = None",
        "            curr = curr.right",
        "return result",
      ],
      code: `def inorder_traversal(root):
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
                node.right = curr
                curr = curr.left
            else:
                result.append(curr.val)
                node.right = None
                curr = curr.right
    return result`,
      steps: [
        {
          title: "curr = 1: no left child",
          body:
            "Morris answers a natural question: the stack only exists to remember the way back up. What if the tree itself stored that? The empty right pointer of a node's predecessor can point back to the ancestor - a temporary **thread**.\n\nStart at 1 and compute `1.left is None` → True: there is no left subtree, so 1 can be visited immediately.",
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
              caption: "root 1 · right child 2 · 2's left child 3",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "curr.left", value: "None" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
          ],
        },
        {
          title: "Append 1, curr = 2",
          body:
            "With no left subtree, the node is next in inorder: append 1 → `result = [1]`, then move `curr = 1.right = 2`.\n\nThe right pointer of 1 is real, so no thread is involved yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found" },
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "curr = 2: find the rightmost of its left subtree",
          body:
            "2 has a left child, so before visiting 2 we must finish that subtree. Walk from `node = 3` to the right as far as possible: `3.right` is `None`, so the walk stops immediately and `node` stays 3.\n\nNode 3 is exactly the predecessor of 2 in inorder.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "compare" },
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
          title: "Thread 3.right → 2",
          body:
            "`node.right is None` means this is the first time we pass through 2. Store the way back: `3.right = 2`, then enter the left subtree with `curr = 3`.\n\nThe thread is drawn in the `threads` table - in memory it is just a pointer, so no extra space is used.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "active" },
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
          title: "curr = 3: no left child",
          body:
            "At 3, compute `3.left is None` → True. 3 has no left subtree, so it is visited immediately - it is the leftmost node overall.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "3" },
                { name: "curr.left", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Append 3, follow the thread",
          body:
            "Append 3 → `result = [1, 3]`. Then `curr = 3.right`, but that pointer is the thread we just created - it leads back to 2, not to a child.\n\nThat is the trick: the same line 6 that walks a real right edge also walks the thread home.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "active", 3: "found" },
            },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "3.right", value: "2", state: "found" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "2 (via thread)" }] },
          ],
        },
        {
          title: "curr = 2 again: the walk meets the thread",
          body:
            "This is the second visit to 2. Walk rightmost from `node = 3` again, but now `3.right = 2` equals `curr` - the loop's second condition stops it.\n\nA thread pointing back to `curr` means 2's left subtree was already fully visited.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "visited", 2: "active", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "2" },
                { name: "node", value: "3" },
                { name: "node.right", value: "2" },
                { name: "node.right == curr", value: "True", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "3.right", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Thread found → append 2",
          body:
            "The `else` branch runs: the left subtree is done, so append 2 → `result = [1, 3, 2]`.\n\nAfter this, 2's right subtree (empty) will be explored, and every node has been visited.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, 3],
              states: { 0: "found", 2: "found", 3: "found" },
            },
            { kind: "array", label: "result", values: [1, 3, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Unlink the thread, curr = None",
          body:
            "Restore the tree: `3.right = None`. Then `curr = 2.right = None` and the loop ends.\n\nEvery edge is walked down and back up a constant number of times - `O(n)` time with no stack at all.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "threads",
              entries: [],
              emptyHint: "all threads removed - tree restored",
            },
            { kind: "vars", items: [{ name: "curr", value: "None" }] },
          ],
        },
        {
          title: "Return [1, 3, 2]",
          body:
            "The same inorder sequence as the recursive and stack versions, but with constant extra space. The trade-off: the tree is temporarily modified while the traversal runs.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[1, 3, 2]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
