import type { Lesson } from "../../lib/types";

export const inorderSuccessorBSTII: Lesson = {
  question: 510,
  statement:
    "Given a node in a binary search tree, return its in-order successor - the node with the smallest value greater than `node.val` - or `None` if it is the largest node. Each node has `left`, `right` and `parent` pointers, and the root's `parent` is `None`.",
  example: {
    input: "tree = [5, 3, 6, 2, 4, null, null, 1], node = 4",
    output: "5",
    explanation: "The in-order traversal is 1, 2, 3, 4, 5, 6 - the node after 4 is 5 (and the successor of 1 is 2).",
  },
  tags: ["Tree", "Binary Search Tree", "Binary Tree", "Parent Pointer"],
  approaches: [
    {
      id: "inorder-list",
      name: "Inorder list",
      tagline: "Walk the whole tree in order, collect every node, then return the entry after the target.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "root = node",
        "while root.parent:",
        "    root = root.parent",
        "order = []",
        "inorder(cur):",
        "    if cur is None: return",
        "    inorder(cur.left)",
        "    order.append(cur)",
        "    inorder(cur.right)",
        "inorder(root)",
        "i = order.index(node)",
        "return order[i+1] if i+1 < len(order) else None",
      ],
      code: `def inorder_successor(node):
    root = node
    while root.parent:
        root = root.parent
    order = []
    def inorder(cur):
        if not cur:
            return
        inorder(cur.left)
        order.append(cur)
        inorder(cur.right)
    inorder(root)
    i = order.index(node)
    return order[i + 1] if i + 1 < len(order) else None`,
      steps: [
        {
          title: "Climb parent pointers to the root",
          body:
            "We are handed only `node`, but every node stores a `parent` pointer - that is the extra field `TreeLinkNode`-style nodes have here: `left`, `right` and `parent`. The root is reachable by walking up: 4 → 3 → 5, and `5.parent` is `None`, so the walk stops at 5.\n\nAn in-order traversal must start at the root, so this first step recovers it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 0: "found", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); · marks a missing node",
            },
            {
              kind: "list",
              label: "parent chain from node 4",
              nodes: [4, 3, 5],
              pointers: [
                { name: "node", index: 0 },
                { name: "root", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "root", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "inorder(5) dives left to 3",
          body:
            "In-order means left → node → right, so the first thing `inorder(5)` does is recurse into its left child. The 5 frame parks on the stack while 3 runs.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 0: "visited", 1: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(3)", args: "node = 3", state: "active" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "inorder(3) dives left to 2",
          body:
            "Same move again: 3 recurses into its left child 2 before doing anything else. Two frames are now waiting.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 0: "visited", 1: "visited", 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(2)", args: "node = 2", state: "active" },
                { name: "inorder(3)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "inorder(2) dives left to 1",
          body:
            "2 also has a left child, so the dive continues to 1 - the smallest node in the tree. Four frames stacked, none finished.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 3: "visited", 7: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "node = 1", state: "active" },
                { name: "inorder(2)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(3)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 has no left child → append 1",
          body:
            "`1.left` is `None`, so the dive bottoms out and the visit line runs: `order = [1]`. Then the right call (also `None`) returns and the frame finishes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "appended 1", state: "returning" },
                { name: "inorder(2)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(3)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 2 → append 2",
          body:
            "The left subtree of 2 is done, so the waiting frame continues: append `2`, then recurse right (which is `None`). `order = [1, 2]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(2)", args: "appended 2", state: "active" },
                { name: "inorder(3)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 3 → append 3",
          body:
            "3's left subtree is finished, so append `3` → `order = [1, 2, 3]`. Now 3 recurses into its right child 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2, 3],
              states: { 1: "visited", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(3)", args: "appended 3, going right", state: "active" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "inorder(4) → append 4",
          body:
            "4 has no left child, so it is visited immediately: `order = [1, 2, 3, 4]`. Its right child is `None`, so the frame returns to 3 - and 3 has nothing left to do either.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2, 3, 4],
              states: { 2: "visited", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(4)", args: "appended 4", state: "returning" },
                { name: "inorder(3)", args: "waiting on the right call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 5 → append 5",
          body:
            "The whole left subtree of 5 is done, so 5 is visited next: `order = [1, 2, 3, 4, 5]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2, 3, 4, 5],
              states: { 3: "visited", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "inorder(5)", args: "appended 5, going right", state: "active" }],
            },
          ],
        },
        {
          title: "Right subtree of 5 → append 6",
          body:
            "5's right child 6 has no children, so it is appended and everything unwinds: `order = [1, 2, 3, 4, 5, 6]`.\n\nNotice the cost: 6 was visited even though the successor of 4 was already known at 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 4: "visited", 5: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(6)", args: "appended 6", state: "returning" },
                { name: "inorder(5)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "index(4) = 3 → return order[4] = 5",
          body:
            "Now find the target in the list: 4 sits at index 3, so the successor is `order[3 + 1] = 5`. If the node were the last entry, the code would return `None`.\n\nCorrect - but the full traversal was O(n) work and O(n) storage for a question the parent pointers can answer in O(h).",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "order (inorder)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 3: "active", 4: "found" },
              caption: "i = 3 → successor = order[4]",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3", state: "active" },
                { name: "order[i+1]", value: "5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "the next node in inorder" },
          ],
        },
      ],
    },
    {
      id: "iterative-inorder",
      name: "Iterative inorder, stop early",
      tagline: "Simulate the traversal with an explicit stack and return as soon as the node after the target is popped.",
      time: "O(n) worst case",
      space: "O(h)",
      pseudocode: [
        "root = node",
        "while root.parent:",
        "    root = root.parent",
        "stack, cur = [], root",
        "found = False",
        "while stack or cur:",
        "    while cur:",
        "        stack.append(cur)",
        "        cur = cur.left",
        "    cur = stack.pop()",
        "    if found: return cur",
        "    if cur is node: found = True",
        "    cur = cur.right",
        "return None",
      ],
      code: `def inorder_successor(node):
    root = node
    while root.parent:
        root = root.parent
    stack, cur = [], root
    found = False
    while stack or cur:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        if found:
            return cur
        if cur is node:
            found = True
        cur = cur.right
    return None`,
      steps: [
        {
          title: "Climb to the root, start at 5",
          body:
            "Same trick as before: follow `parent` pointers until the top - 4 → 3 → 5 - and begin the walk there. `cur` is the node being explored, and the stack will replace the recursion's call stack.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 0: "found", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "5", state: "found" },
                { name: "cur", value: "5" },
                { name: "found", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Push the left spine: 5, 3, 2, 1",
          body:
            "The inner loop pushes `cur` and moves left until it hits `None`. Stack bottom-to-top: 5, 3, 2, 1 - the top is always the leftmost node not yet visited.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 0: "visited", 1: "visited", 3: "visited", 7: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "3" }, { value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "cur", value: "None (1.left)" }] },
          ],
        },
        {
          title: "Pop 1 → it is not 4",
          body:
            "`stack.pop()` returns 1. Compare it with the target: `1 is 4` → **False**, so `found` stays False. Its right child is `None`, so `cur` becomes `None` and the outer loop pops again.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack after pop",
              items: [{ value: "5" }, { value: "3" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: "is", right: "4", result: "False", verdictText: "not the target" },
            {
              kind: "vars",
              items: [
                { name: "found", value: "False" },
                { name: "cur", value: "None (1.right)" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → it is not 4",
          body:
            "Next pop is 2: `2 is 4` → False. No right child either, so the walk simply continues to the next stack entry.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack after pop",
              items: [{ value: "5" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "is", right: "4", result: "False", verdictText: "not the target" },
            {
              kind: "vars",
              items: [
                { name: "found", value: "False" },
                { name: "cur", value: "None (2.right)" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → not 4, but it has a right child",
          body:
            "`3 is 4` → False, but this time `cur = 3.right = 4` is not `None`: the walk turns into 4's subtree instead of popping again.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack after pop",
              items: [{ value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "3", op: "is", right: "4", result: "False", verdictText: "not the target" },
            { kind: "vars", items: [{ name: "cur", value: "4 (right child)" }] },
          ],
        },
        {
          title: "Pop 4 → it IS the target: found = True",
          body:
            "Push 4 (its left child is `None`), then pop it: `4 is 4` → **True**, so `found` flips to True. `cur = 4.right = None`, and the next pop will be the successor.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack after pop",
              items: [{ value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "4", op: "is", right: "4", result: "True", verdict: "match", verdictText: "target found" },
            {
              kind: "vars",
              items: [
                { name: "found", value: "True", state: "found" },
                { name: "cur", value: "None (4.right)" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 → found is True → return 5",
          body:
            "The next node popped after the target is, by definition, its in-order successor. 5 is popped, `found` is already True, so return 5 immediately - no need to visit 6.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stack after pop",
              items: [],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "5", state: "found" },
                { name: "found", value: "True" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "first node popped after the target" },
          ],
        },
      ],
    },
    {
      id: "parent-walk",
      name: "Parent-pointer walk",
      tagline: "Use the parent field directly: either the leftmost node of the right subtree, or the first ancestor reached from the left.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "if node.right:",
        "    node = node.right",
        "    while node.left:",
        "        node = node.left",
        "    return node",
        "while node.parent and node.parent.right is node:",
        "    node = node.parent",
        "return node.parent",
      ],
      code: `def inorder_successor(node):
    if node.right:
        node = node.right
        while node.left:
            node = node.left
        return node
    while node.parent and node.parent.right is node:
        node = node.parent
    return node.parent`,
      steps: [
        {
          title: "Two cases for the successor",
          body:
            "In-order is 1, 2, 3, 4, 5, 6 - the successor of a node is simply the next entry. There are only two ways it can be reached:\n\n**Right subtree exists:** the successor is the leftmost node of that subtree. **No right subtree:** the successor is the first ancestor we reach from a left edge - climb while we are a right child.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 3, 4, 5, 6],
              caption: "the successor is the next value in this sequence",
            },
          ],
        },
        {
          title: "node = 4: is there a right child?",
          body:
            "4 is a leaf on the right side of 3: `4.right` is `None`. So the first branch is skipped and we must climb. The parent table shows every node's `parent` - the pointer the climb will follow.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "hash",
              label: "parent pointers",
              entries: [
                { key: "5", value: "None (root)" },
                { key: "3", value: "5", state: "active" },
                { key: "6", value: "5" },
                { key: "2", value: "3" },
                { key: "4", value: "3", state: "active" },
                { key: "1", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "node.right", value: "None" }] },
          ],
        },
        {
          title: "4 is 3's right child → climb",
          body:
            "The while condition has two parts: `node.parent` must exist, and `node.parent.right is node` must be true. Here `3.right` is `4`, so both hold - 4 is in the right subtree of 3, so 4 comes after 3 in inorder and 3 cannot be the successor.\n\nClimb: `node = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 4: "visited", 1: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            { kind: "calc", left: "3.right", op: "is", right: "4", result: "True", verdictText: "4 is a right child → climb" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3", state: "active" },
                { name: "parent", value: "5" },
              ],
            },
          ],
        },
        {
          title: "At 3: 3 is a left child → stop",
          body:
            "Check again from 3: `node.parent` is 5, and `5.right` is 6 - not 3. The condition is false, so the climb ends.\n\n3 comes **before** its parent 5 in inorder, so 5 is the next node. Return `node.parent = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 1: "active", 0: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            { kind: "calc", left: "5.right", op: "is", right: "3", result: "False", verdictText: "3 is a left child → stop" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "parent", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check the other branch: node 3",
          body:
            "For contrast, start from 3: `3.right = 4` is not `None`, so the first branch runs and `node = 4`. The successor of 3 is the leftmost node of its right subtree.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 1: "visited", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "3 → 4", state: "active" }] },
          ],
        },
        {
          title: "4 has no left child → leftmost is 4",
          body:
            "`4.left` is `None`, so the inner while loop never runs and 4 is itself the leftmost node. The successor of 3 is 4 - consistent with the inorder sequence 3, 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 4: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            { kind: "calc", left: "4.left", op: "==", right: "None", result: "True", verdictText: "loop stops → 4 is the leftmost" },
          ],
        },
        {
          title: "Node 1 → 2: climb one level",
          body:
            "One more confirmation with the smallest node: `1.right` is `None`, so climb. `2.right` is `None`, not 1 → stop, and return 2.\n\nEvery climb step goes up one edge, so the whole walk is O(h) - O(1) extra space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 7: "active", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            { kind: "calc", left: "2.right", op: "is", right: "1", result: "False", verdictText: "1 is a left child → return 2" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "parent", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Successor of 4 is 5",
          body:
            "Putting it together for the requested node 4: no right child, climb once (4 is a right child), stop at 3 (3 is a left child), return its parent 5.\n\nNo traversal, no stack - just a few parent/child comparisons, O(h) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "·", "·", 1],
              states: { 4: "found", 0: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 7 },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 3, 4, 5, 6],
              states: { 3: "active", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
