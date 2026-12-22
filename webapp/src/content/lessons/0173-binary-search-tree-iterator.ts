import type { Lesson } from "../../lib/types";

export const bstIterator: Lesson = {
  question: 173,
  statement:
    "Implement the `BSTIterator` class for a binary search tree: `BSTIterator(root)` initializes the iterator, `next()` returns the next smallest value in the tree, and `hasNext()` returns `True` while values remain. Both calls should run in O(1) average time using O(h) memory, where `h` is the tree height.",
  example: {
    input: "root = [7, 3, 15, null, null, 9, 20]",
    output: "[3, 7, 9, 15, 20]",
    explanation:
      "The inorder traversal of a BST is sorted: next() returns 3, 7, 9, 15, 20, after which hasNext() is False.",
  },
  tags: ["Stack", "Tree", "Design", "Binary Search Tree", "Binary Tree", "Depth-First Search"],
  approaches: [
    {
      id: "flatten-to-list",
      name: "Flatten to a list",
      tagline: "Do all the work in the constructor: inorder everything into an array, then next() is just an index.",
      time: "O(n) init · O(1) per call",
      space: "O(n)",
      pseudocode: [
        "class BSTIterator:",
        "    __init__(root):",
        "        vals, i = [], 0",
        "        inorder(root)          # fill vals eagerly",
        "    inorder(node):",
        "        if not node: return",
        "        inorder(node.left)",
        "        vals.append(node.val)",
        "        inorder(node.right)",
        "    next():",
        "        value = vals[i]; i += 1",
        "        return value",
        "    hasNext():",
        "        return i < len(vals)",
      ],
      code: `class BSTIterator:
    def __init__(self, root):
        self.vals = []
        self.i = 0
        self._inorder(root)
    def _inorder(self, node):
        if not node:
            return
        self._inorder(node.left)
        self.vals.append(node.val)
        self._inorder(node.right)
    def next(self):
        value = self.vals[self.i]
        self.i += 1
        return value
    def hasNext(self):
        return self.i < len(self.vals)`,
      steps: [
        {
          title: "Flatten the tree at init",
          body:
            "The simplest iterator: do all the work once, in the constructor. `_inorder` walks the tree and appends every value to `vals`, so `next()` becomes a plain array read.\n\nThe tree is the LeetCode level-order list `[7, 3, 15, null, null, 9, 20]`: 7 is the root, 3 and 15 are its children, and 15 has children 9 and 20.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
              caption: "7 is the root · 3 and 15 are its children · 15 has children 9 and 20",
            },
            {
              kind: "vars",
              items: [
                { name: "vals", value: "[]" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Inorder gives [3, 7, 9, 15, 20]",
          body:
            "Inorder means left → node → right. Because the tree is a BST, that order is exactly sorted: 3, then 7, then 9, 15, 20.\n\nAll of it is stored before the first `next()` call - that is the price of this approach.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "15", parent: 0, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "L", state: "visited" },
                { label: "20", parent: 2, side: "R", state: "visited" },
              ],
            },
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "next() → 3",
          body:
            "`next()` reads `vals[0] = 3` and increments `i` to 1.\n\n`i` is the boundary: everything left of it has already been returned.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "3" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "next() → 7",
          body: "`vals[1] = 7`, and `i` becomes 2. Each call moves the index one cell - O(1) work.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "7" }, { name: "i", value: "2" }] },
          ],
        },
        {
          title: "next() → 9",
          body: "`vals[2] = 9`, and `i` becomes 3.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "9" }, { name: "i", value: "3" }] },
          ],
        },
        {
          title: "next() → 15",
          body: "`vals[3] = 15`, and `i` becomes 4.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "15" }, { name: "i", value: "4" }] },
          ],
        },
        {
          title: "next() → 20",
          body: "`vals[4] = 20`, and `i` becomes 5 - one past the end of the array.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [3, 7, 9, 15, 20],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "20" }, { name: "i", value: "5" }] },
          ],
        },
        {
          title: "hasNext() → False",
          body:
            "`i < len(vals)` computes `5 < 5`, which is False - no values are left.\n\nTotal cost: O(n) setup, O(1) per call, but O(n) memory even if you only ever call `next()` once.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "5", op: "<", right: "5", result: "False", verdictText: "no values left" },
            {
              kind: "answer",
              label: "next() sequence",
              value: "[3, 7, 9, 15, 20]",
              sub: "hasNext() is False at the end",
            },
          ],
        },
      ],
    },
    {
      id: "controlled-stack",
      name: "Controlled stack of the left spine",
      tagline: "Keep only the path to the next value: push the left spine, pop one, then push the right child's spine.",
      time: "O(1) amortized per call",
      space: "O(h)",
      pseudocode: [
        "__init__(root):",
        "    stack = []",
        "    push_left(root)",
        "push_left(node):",
        "    while node:",
        "        stack.append(node)",
        "        node = node.left",
        "next():",
        "    node = stack.pop()",
        "    push_left(node.right)",
        "    return node.val",
        "hasNext():",
        "    return bool(stack)",
      ],
      code: `class BSTIterator:
    def __init__(self, root):
        self.stack = []
        self._push_left(root)
    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left
    def next(self):
        node = self.stack.pop()
        self._push_left(node.right)
        return node.val
    def hasNext(self):
        return bool(self.stack)`,
      steps: [
        {
          title: "Init: the stack is the left spine",
          body:
            "The stack is the iterator's memory. It holds the path of nodes we went left through, with the next inorder value always on top - so `next()` never has to search.\n\nStart at the root 7: the spine is built by pushing each node and moving to its left child.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
              caption: "7 is the root · 3 and 15 are its children · 15 has children 9 and 20",
            },
            { kind: "stack", label: "stack (bottom → top)", items: [], topLabel: "top = next value" },
            { kind: "vars", items: [{ name: "node", value: "7" }] },
          ],
        },
        {
          title: "Push 7, descend to 3",
          body:
            "`node = 7` is not None, so push it and follow `7.left = 3`.\n\n7 stays on the stack for later: its left subtree (with 3 inside) must be finished before 7 itself is returned.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "active" },
                { label: "3", parent: 0, side: "L", state: "compare" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "7", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "node", value: "3 (7.left)" }] },
          ],
        },
        {
          title: "Push 3, descend to None",
          body:
            "`node = 3` is not None either: push it and follow `3.left = None`.\n\nNow 3 is on top - and since nothing is left of it, 3 is the smallest value in the tree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "7" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None (3.left)" }] },
          ],
        },
        {
          title: "None → the spine is complete",
          body:
            "`node = None` ends the while loop. The stack reads `[7, 3]` bottom → top.\n\nRead it as “3 is next, and 7 is waiting above its right subtree”.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "7" }, { value: "3" }],
              topLabel: "top = smallest pending",
            },
            { kind: "vars", items: [{ name: "node is None", value: "True" }] },
          ],
        },
        {
          title: "next(): pop 3",
          body:
            "`next()` pops the top: `node = 3`. That is the smallest pending value, so it will be returned.\n\nBefore returning, the node's right subtree must be prepared - the next step does that.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L", state: "found" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "7" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "3" }] },
          ],
        },
        {
          title: "3.right = None → return 3",
          body:
            "`push_left(3.right)` with `3.right = None` pushes nothing: the stack is unchanged, and `next()` returns 3.\n\nNothing from 3's right side can be smaller than 7, which is already waiting below.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "7" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "next()", value: "3", state: "found" }, { name: "3.right", value: "None" }] },
          ],
        },
        {
          title: "next(): pop 7",
          body:
            "Pop the top: `node = 7`, stack becomes empty. 7's left subtree was fully returned (3), so 7 itself is next.\n\nIts right subtree still has to be stacked before we return.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "found" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "7" }] },
          ],
        },
        {
          title: "Push 15's spine: 15, then 9",
          body:
            "`push_left(7.right = 15)`: push 15, go left to 9, push 9, go left to None.\n\nStack bottom → top is now `[15, 9]` - 9 is the next value, and 15 waits above its right subtree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R", state: "active" },
                { label: "9", parent: 2, side: "L", state: "compare" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "15" }, { value: "9", state: "active" }],
              topLabel: "top = next value",
            },
            { kind: "vars", items: [{ name: "node", value: "None (9.left)" }] },
          ],
        },
        {
          title: "next(): pop 9 → return 9",
          body:
            "Pop 9; `9.right = None`, so nothing is pushed. Return 9.\n\nStack: `[15]`. Sequence so far: 3, 7, 9.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "15" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "next()", value: "9", state: "found" }] },
          ],
        },
        {
          title: "next(): pop 15, push 20",
          body:
            "Pop 15; `push_left(15.right = 20)` pushes 20 (its left child is None). Stack: `[20]`.\n\nReturn 15 - the fourth value.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "20", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "next()", value: "15", state: "found" }] },
          ],
        },
        {
          title: "next(): pop 20 → hasNext() False",
          body:
            "Pop 20; nothing to push. The stack is empty, so `hasNext()` computes `bool([]) = False`.\n\nEvery node is pushed and popped at most once: O(1) amortized per call, O(h) memory.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack (bottom → top)", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "next()", value: "20", state: "found" }, { name: "hasNext()", value: "False" }] },
            {
              kind: "answer",
              label: "next() sequence",
              value: "[3, 7, 9, 15, 20]",
              sub: "O(1) amortized · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "morris-iterator",
      name: "Morris threads (O(1) space)",
      tagline: "No stack at all: temporarily point each predecessor's null right pointer back to its ancestor.",
      time: "O(1) amortized per call",
      space: "O(1)",
      pseudocode: [
        "__init__(root): curr = root",
        "next():",
        "    while curr:",
        "        if not curr.left:              # visit now",
        "            val = curr.val; curr = curr.right",
        "            return val",
        "        pre = curr.left                # rightmost of left subtree",
        "        while pre.right and pre.right is not curr:",
        "            pre = pre.right",
        "        if not pre.right:              # first pass → thread down",
        "            pre.right = curr",
        "            curr = curr.left",
        "        else:                          # second pass → unlink, visit",
        "            pre.right = None",
        "            val = curr.val; curr = curr.right",
        "            return val",
        "hasNext(): return curr is not None",
      ],
      code: `class BSTIterator:
    def __init__(self, root):
        self.curr = root
    def next(self):
        while self.curr:
            if not self.curr.left:
                val = self.curr.val
                self.curr = self.curr.right
                return val
            pre = self.curr.left
            while pre.right and pre.right is not self.curr:
                pre = pre.right
            if not pre.right:
                pre.right = self.curr     # thread down
                self.curr = self.curr.left
            else:
                pre.right = None          # unlink thread
                val = self.curr.val
                self.curr = self.curr.right
                return val
    def hasNext(self):
        return self.curr is not None`,
      steps: [
        {
          title: "Borrow the null right pointers",
          body:
            "The stack only exists to remember the way back up. Morris asks: what if the tree itself stored that? The empty right pointer of a node's inorder predecessor can point back to the ancestor - a temporary **thread**.\n\n`curr` starts at the root; no thread exists yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
              caption: "7 is the root · 3 and 15 are its children · 15 has children 9 and 20",
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "no threads yet" },
            { kind: "vars", items: [{ name: "curr", value: "7" }] },
          ],
        },
        {
          title: "First pass at 7: thread 3.right → 7",
          body:
            "`curr.left = 3`, so find the rightmost node of that left subtree: `pre = 3`, and `3.right` is None, so the walk stops immediately. Since `pre.right is None`, this is the first visit - set `3.right = 7` (a thread back to the ancestor) and descend `curr = 3`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "active" },
                { label: "3", parent: 0, side: "L", state: "compare" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "threads", entries: [{ key: "3.right", value: "7", state: "new" }] },
            { kind: "vars", items: [{ name: "pre", value: "3" }, { name: "curr", value: "3" }] },
          ],
        },
        {
          title: "3 has no left → return 3",
          body:
            "At `curr = 3`, `3.left is None` → visit immediately: `val = 3`, then `curr = 3.right` - which is the thread, leading back to 7. Return 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L", state: "found" },
                { label: "15", parent: 0, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "threads", entries: [{ key: "3.right", value: "7", state: "found" }] },
            { kind: "vars", items: [{ name: "curr", value: "7 (via thread)" }, { name: "returned", value: "3" }] },
          ],
        },
        {
          title: "Back at 7: the walk meets the thread",
          body:
            "`pre = 7.left = 3` again; walking right from 3 now stops because `3.right is 7` equals `curr`. Compute the test: `pre.right is not None` → this is the second visit.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "threads", entries: [{ key: "3.right", value: "7", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "7" },
                { name: "pre", value: "3" },
                { name: "pre.right == curr", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unlink, return 7, curr = 15",
          body:
            "Second pass: restore `3.right = None`, then visit 7 and move to `7.right = 15`. Return 7.\n\nBecause the tree is repaired on the way, it is unchanged once the iteration finishes.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R", state: "active" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "thread removed" },
            { kind: "vars", items: [{ name: "curr", value: "15" }, { name: "returned", value: "7" }] },
          ],
        },
        {
          title: "Descend 15 → 9: thread 9.right → 15",
          body:
            "`pre = 15.left = 9`, and `9.right` is None → thread `9.right = 15`, then descend `curr = 9`.\n\nSame pattern, one level lower.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R", state: "active" },
                { label: "9", parent: 2, side: "L", state: "compare" },
                { label: "20", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "threads", entries: [{ key: "9.right", value: "15", state: "new" }] },
            { kind: "vars", items: [{ name: "pre", value: "9" }, { name: "curr", value: "9" }] },
          ],
        },
        {
          title: "9 has no left → return 9",
          body: "`9.left is None` → visit 9, follow the thread to 15, return 9.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "threads", entries: [{ key: "9.right", value: "15", state: "found" }] },
            { kind: "vars", items: [{ name: "curr", value: "15 (via thread)" }, { name: "returned", value: "9" }] },
          ],
        },
        {
          title: "Second pass at 15: unlink, return 15",
          body:
            "The walk from `pre = 9` stops at the thread (`9.right is 15`). Unlink `9.right = None`, visit 15, move `curr = 20`. Return 15.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "7" },
                { label: "3", parent: 0, side: "L" },
                { label: "15", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 2, side: "L" },
                { label: "20", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "hash", label: "threads", entries: [], emptyHint: "thread removed" },
            { kind: "vars", items: [{ name: "curr", value: "20" }, { name: "returned", value: "15" }] },
          ],
        },
        {
          title: "20 has no left → return 20, done",
          body:
            "`20.left is None` → return 20 and set `curr = None`. `hasNext()` computes `curr is not None` → False.\n\nO(1) extra space - but the tree is temporarily mutated while iterating, which matters if it must be read concurrently.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "curr", value: "None" }, { name: "returned", value: "20" }] },
            {
              kind: "answer",
              label: "next() sequence",
              value: "[3, 7, 9, 15, 20]",
              sub: "O(1) space · tree restored on exit",
            },
          ],
        },
      ],
    },
  ],
};
