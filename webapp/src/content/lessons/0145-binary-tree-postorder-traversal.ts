import type { Lesson } from "../../lib/types";

export const binaryTreePostorderTraversal: Lesson = {
  question: 145,
  statement:
    "Given the `root` of a binary tree, return its postorder traversal as a list of node values: everything in the left subtree, then everything in the right subtree, then the node itself.",
  example: {
    input: "root = [1, null, 2, 3]",
    output: "[3, 2, 1]",
    explanation: "3 is 2's left child and has no children, so it comes first; then 2; the root 1 is last.",
  },
  tags: ["Stack", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive postorder",
      tagline: "Follow the definition literally: recurse left, recurse right, record the node last.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "def visit(node):",
        "    if node is None: return",
        "    visit(node.left)          # whole left subtree",
        "    visit(node.right)         # whole right subtree",
        "    result.append(node.val)   # node last",
        "visit(root)",
        "return result",
      ],
      code: `def postorder_traversal(root):
    result = []

    def visit(node):
        if node is None:
            return
        visit(node.left)
        visit(node.right)
        result.append(node.val)

    visit(root)
    return result`,
      steps: [
        {
          title: "Enter visit(1)",
          body:
            "Postorder is **left → right → node**. Recursion mirrors the definition: `visit` handles one subtree, delegating its children to smaller calls, and records the node only after both have finished.\n\nThe tree is the LeetCode level-order list `[1, null, 2, 3]`: 1 has no left child, its right child is 2, and 2's left child is 3.",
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
              caption: "root 1 · 2 is 1's right child · 3 is 2's left child",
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
            "Compute the base case first: `node is None` with `node = 1` is **False**, so the call continues instead of returning.",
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
          title: "Left subtree: visit(None)",
          body:
            "The first recursive call computes its argument: `1.left` is `None`. That frame hits the base case and returns immediately - nothing is appended for an empty subtree.\n\nFrame `None` pops, frame 1 keeps waiting.",
          pseudoLine: 3,
          codeLine: 7,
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
            "`1.right = 2`, so a frame for 2 is pushed on top while 1 waits. The root will only be recorded after this whole subtree is done.\n\nThat “node last” delay is exactly what makes postorder different from preorder.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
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
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Enter visit(3)",
          body:
            "For node 2 the guard is False too, and its left child is 3 - so the recursion goes one level deeper before 2 is recorded.\n\nThree frames are alive: 3 on top, then 2, then 1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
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
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "3 has no children → append 3",
          body:
            "Compute 3's children: `3.left` and `3.right` are both `None`, so the calls at lines 7 and 8 return at once. Only then does line 9 run: `result = [3]`.\n\n3 is the deepest left node, so it becomes the first value of the traversal.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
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
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "2's right is None → return",
          body:
            "`visit(3)` ends and pops. Back in `visit(2)` at line 8: `2.right` is `None`, so that call returns immediately as well.\n\nBoth of 2's subtrees are now finished - the node itself is next.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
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
            { kind: "array", label: "result", values: [3] },
          ],
        },
        {
          title: "Append 2",
          body:
            "Left done, right done - now record 2: `result = [3, 2]`. The frame pops and control returns to `visit(1)` after its line 8 call.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R", state: "found" },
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
            { kind: "array", label: "result", values: [3, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Append 1 last",
          body:
            "The root's left was `None` and its right subtree just finished, so finally `result = [3, 2, 1]`.\n\nEach node lands after every node of its two subtrees - the postorder property.",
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
              frames: [{ name: "visit", args: "node=1", state: "active" }],
            },
            { kind: "array", label: "result", values: [3, 2, 1], states: { 2: "found" } },
          ],
        },
        {
          title: "Return [3, 2, 1]",
          body:
            "The initial call returns the accumulated list. Recursion depth is the tree height `h`, so the stack costs `O(h)` - on a degenerate chain that is `O(n)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 2, 1]", sub: "postorder: left, right, node" },
          ],
        },
      ],
    },
    {
      id: "reverse-preorder",
      name: "Reverse preorder, then reverse",
      tagline: "Collect node → right → left with a stack, then flip the list: that is exactly left → right → node.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return []",
        "stack, result = [root], []",
        "while stack:",
        "    node = stack.pop()",
        "    result.append(node.val)                  # node first",
        "    if node.left:  stack.append(node.left)    # left pushed first...",
        "    if node.right: stack.append(node.right)   # ...so right pops first",
        "result.reverse()                             # node-right-left reversed",
        "return result",
      ],
      code: `def postorder_traversal(root):
    if root is None:
        return []
    stack, result = [root], []
    while stack:
        node = stack.pop()
        result.append(node.val)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    result.reverse()
    return result`,
      steps: [
        {
          title: "Collect the mirror image",
          body:
            "Postorder is left → right → node. If we instead collect **node → right → left** and reverse the list at the end, we get exactly postorder.\n\nThe collection is a preorder-style stack walk: push left before right so the right child pops first. Start with the root.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why one reverse is enough",
            text: "node → right → left is the exact mirror of left → right → node. Reversing the collected list turns the mirror into postorder.",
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
              caption: "root 1 · 2 is 1's right child · 3 is 2's left child",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1, record it",
          body:
            "The top is 1: pop (line 6 of the code) and append → `result = [1]`.\n\nThis is the “node first” half of the mirror order.",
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
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Push right 2 - left is empty",
          body:
            "Compute both children: `1.left = None` → skip, `1.right = 2` → push.\n\nThe stack now holds 2, which will be popped next - so the right subtree is collected before anything else.",
          pseudoLine: 7,
          codeLine: 11,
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
                { name: "node.left", value: "None → skip", state: "muted" },
                { name: "node.right", value: "2 → push" },
              ],
            },
          ],
        },
        {
          title: "Pop 2, record it",
          body: "Pop the top → `node = 2`, append → `result = [1, 2]`.",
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
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "array", label: "result", values: [1, 2], states: { 1: "found" } },
          ],
        },
        {
          title: "Push left 3 - right is empty",
          body:
            "For node 2: `2.left = 3` → push it; `2.right = None` → skip.\n\nBecause left is pushed first here, the right child would pop first if it existed - the mirror of normal preorder.",
          pseudoLine: 6,
          codeLine: 9,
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
                { name: "node.left", value: "3 → push" },
                { name: "node.right", value: "None → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 3, record it",
          body:
            "Pop 3 and append → `result = [1, 2, 3]`. Its children are both `None`, so the stack empties and the walk is over.",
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
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "array", label: "result", values: [1, 2, 3], states: { 2: "found" } },
          ],
        },
        {
          title: "Reverse: [1, 2, 3] → [3, 2, 1]",
          body:
            "Now flip the collected list. The mirror order node → right → left becomes left → right → node, which is postorder.\n\nOne reversal at the end replaces all the “come back later” bookkeeping.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "before reverse",
              values: [1, 2, 3],
              caption: "node → right → left",
            },
            {
              kind: "array",
              label: "after reverse",
              values: [3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "left → right → node",
            },
          ],
        },
        {
          title: "Return [3, 2, 1]",
          body:
            "Same result as the recursive version, with an explicit `O(h)` stack - and much less code than a “true” iterative postorder would need.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 2, 1]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "morris",
      name: "Morris traversal",
      tagline: "Thread right pointers back to ancestors and reverse each finished path on the way out - O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = TreeNode(0); dummy.left = root",
        "curr, result = dummy, []",
        "while curr:",
        "    if curr.left is None:",
        "        curr = curr.right",
        "    else:",
        "        node = curr.left              # rightmost node of the left subtree",
        "        while node.right and node.right != curr:",
        "            node = node.right",
        "        if node.right is None:        # first visit → thread and descend",
        "            node.right = curr",
        "            curr = curr.left",
        "        else:                         # left subtree done → reverse the path",
        "            result += reverse(path curr.left → node)",
        "            node.right = None",
        "            curr = curr.right",
        "return result",
      ],
      code: `def postorder_traversal(root):
    dummy = TreeNode(0)
    dummy.left = root
    curr, result = dummy, []
    while curr:
        if curr.left is None:
            curr = curr.right
        else:
            node = curr.left
            while node.right and node.right != curr:
                node = node.right
            if node.right is None:
                node.right = curr
                curr = curr.left
            else:
                path, p = [], curr.left
                while p is not node:
                    path.append(p.val)
                    p = p.right
                path.append(node.val)
                result += path[::-1]
                node.right = None
                curr = curr.right
    return result`,
      steps: [
        {
          title: "A dummy above the root",
          body:
            "Morris removes the stack by borrowing the tree's empty right pointers as temporary **threads** back to ancestors.\n\nPostorder is the awkward one: the root is the last value, but there is no natural “path” that ends at it. A `dummy` node whose left child is the root fixes that - the final path will run from the dummy's left subtree. `dummy` itself is never recorded.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "root 1 · 2 is 1's right child · 3 is 2's left child · dummy holds 1 as its left child",
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "dummy" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "curr = dummy: find the rightmost of its left subtree",
          body:
            "`dummy.left = 1`, so walk right from 1 as far as possible: `1.right = 2` → move to 2; `2.right` is `None` → stop. Compute: `node = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "compare" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
              ],
              caption: "the walk goes 1 → 2 along right pointers",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "dummy" },
                { name: "node", value: "1 → 2" },
                { name: "node.right", value: "None" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
          ],
        },
        {
          title: "Thread 2.right → dummy, descend",
          body:
            "First visit: 2's right pointer is empty, so store the way back to `curr = dummy` in it, then move into the left subtree: `curr = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active", tag: "right → dummy" },
                { label: "3", parent: 1, side: "L" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "2.right", value: "dummy", state: "new" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "1" }] },
          ],
        },
        {
          title: "curr = 1: no left child",
          body:
            "Compute `1.left` → `None`. Nothing to finish on the left, so just follow the real right edge: `curr = 1.right = 2`.\n\nNo thread is used here - 1 is never recorded in Morris postorder; it is emitted later by a path reversal.",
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
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "2.right", value: "dummy", state: "new" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "curr = 2: walk its left subtree",
          body:
            "2 has a left child, so find the rightmost node of that subtree: start at `node = 3`; `3.right` is `None` → the walk stops immediately.",
          pseudoLine: 8,
          codeLine: 10,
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
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "2.right", value: "dummy", state: "new" }],
            },
          ],
        },
        {
          title: "Thread 3.right → 2, descend",
          body:
            "First visit to 2: thread 3's empty right pointer to 2, then descend: `curr = 3`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "active", tag: "right → 2" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "2.right", value: "dummy", state: "new" },
                { key: "3.right", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }] },
          ],
        },
        {
          title: "curr = 3: no left → follow the thread",
          body:
            "`3.left` is `None`, so `curr = 3.right` - which is the thread leading back to 2. Same line as a real edge; the pointer does not care.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "visited", tag: "right → 2" },
              ],
            },
            { kind: "vars", items: [{ name: "curr", value: "2 (via thread)" }] },
          ],
        },
        {
          title: "Walk from 3 meets the thread",
          body:
            "Back at 2: walk rightmost from `node = 3` again. Now `3.right` equals `curr = 2`, so the loop stops.\n\nA thread pointing at `curr` proves the left subtree is fully visited - it is time to emit it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L", state: "visited", tag: "right → 2" },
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
          title: "Emit path 3 → 3 reversed: [3]",
          body:
            "The path from `curr.left` to `node` is 3 → 3 (a single node). Collect it by following right pointers, then reverse: `path = [3]` → `result = [3]`.\n\nReversing is why the values come out in postorder - the path runs root-ward, the output needs leaf-ward.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "path (curr.left → node)",
              values: [3],
              caption: "collected by following right pointers from curr.left",
            },
            {
              kind: "array",
              label: "result",
              values: [3],
              states: { 0: "found" },
              caption: "after reversing the path",
            },
          ],
        },
        {
          title: "Unlink 3.right, curr = 2.right = dummy",
          body:
            "Restore the tree: `3.right = None`. Then `curr = curr.right` - and 2's right pointer is **still** the thread to `dummy` created in the first pass, so `curr` becomes `dummy` again.\n\nThat thread was never removed because 2's left subtree is only now finished.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active", tag: "right → dummy" },
                { label: "3", parent: 1, side: "L", state: "visited" },
              ],
              caption: "2.right still points at dummy",
            },
            {
              kind: "hash",
              label: "threads",
              entries: [{ key: "2.right", value: "dummy", state: "found" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "dummy (via thread)" }] },
          ],
        },
        {
          title: "curr = dummy again: emit 1 → 2 reversed",
          body:
            "Second visit to the dummy: the walk from 1 goes to 2, whose right pointer is the dummy itself - so it stops.\n\nCollect the path 1 → 2, reverse it → `[2, 1]`, append: `result = [3, 2, 1]`. Finally unlink `2.right`.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "path (curr.left → node)",
              values: [1, 2],
              states: { 1: "active" },
              caption: "1 → 2 along right pointers",
            },
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1],
              states: { 1: "found", 2: "found" },
              caption: "append the reversed path [2, 1]",
            },
            {
              kind: "hash",
              label: "threads",
              entries: [],
              emptyHint: "2.right unlinked - tree restored",
            },
          ],
        },
        {
          title: "Return [3, 2, 1]",
          body:
            "`curr = dummy.right = None`, the loop ends, and the answer is complete. Every edge is walked a constant number of times: `O(n)` time with `O(1)` extra space.",
          pseudoLine: 17,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 2, 1]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
