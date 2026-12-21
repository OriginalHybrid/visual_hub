import type { Lesson } from "../../lib/types";

export const inorderSuccessorBST: Lesson = {
  question: 285,
  statement:
    "Given the `root` of a binary search tree and a node `p`, return the in-order successor of `p`: the node visited immediately after it in an in-order traversal, or `None` if it is the last node. In BST terms it is the smallest node whose value is greater than `p.val`.",
  example: {
    input: "root = [5, 3, 6, 2, 4, null, null, 1], p = 1",
    output: "2",
    explanation: "The inorder traversal is 1, 2, 3, 4, 5, 6 - the node right after 1 is 2.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "inorder-list",
      name: "Full inorder into a list",
      tagline: "Write down the whole inorder traversal, find p, return the entry after it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def inorder_successor(root, p):",
        "    order = []                    # inorder values",
        "    dfs(node):                    # left → node → right",
        "        if not node: return",
        "        dfs(node.left)",
        "        order.append(node.val)",
        "        dfs(node.right)",
        "    dfs(root)                     # fill order",
        "    i = order.index(p.val)",
        "    if i + 1 < len(order):",
        "        return order[i + 1]",
        "    return None",
      ],
      code: `def inorder_successor(root, p):
    order = []
    def dfs(node):
        if not node:
            return
        dfs(node.left)
        order.append(node.val)
        dfs(node.right)
    dfs(root)
    i = order.index(p.val)
    if i + 1 < len(order):
        return order[i + 1]
    return None`,
      steps: [
        {
          title: "Inorder: left → node → right",
          body:
            "The successor is simply the node an in-order traversal visits right after `p`. So the easy plan: write the whole traversal down, find p in it, return the next entry.\n\nThe tree is the level-order list `[5, 3, 6, 2, 4, null, null, 1]` - 1 is the left child of 2.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "order", value: "[]" },
                { name: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Descend left: 5 → 3 → 2 → 1",
          body:
            "`dfs` always goes left first. From 5 to 3 to 2 to 1 - the call stack grows at each level, and nothing is appended until a node has no left child.\n\nAt 1, `node.left` is None, so the descent stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "visited", 1: "visited", 3: "visited", 7: "active" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(1)", state: "active" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(5)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Append 1 - the smallest",
          body:
            "No left child → `order.append(1)`. Because the tree is a BST, this is the smallest value in it.\n\nThen `dfs(1.right)` is called - but 1 has no right child, so that call returns immediately.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "found" },
            },
            { kind: "array", label: "order", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Back to 2, then 3",
          body:
            "The call for 1 returns; the next line in `dfs(2)` is `order.append(2)`, and `dfs(2.right)` is empty. Back in `dfs(3)`: append 3.\n\n`order = [1, 2, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "visited", 3: "found", 1: "found" },
            },
            { kind: "array", label: "order", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "Right side: 4, then 5, then 6",
          body:
            "`dfs(3.right)` appends 4, control returns to 5 which appends itself, and 5's right child 6 is appended last.\n\nThe full inorder is `[1, 2, 3, 4, 5, 6]` - sorted, as a BST promises.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 7: "visited" },
            },
            {
              kind: "array",
              label: "order (complete)",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Find p = 1 → index 0",
          body:
            "`order.index(p.val)` searches for 1: it sits at index 0.\n\nThe successor is the entry right after it - provided one exists.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Check 0 + 1 < 6 → True",
          body:
            "Guard the boundary: `i + 1 = 1` and `len(order) = 6`, so `1 < 6` is True - there is a next entry.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<", right: "6", result: "True", verdictText: "successor exists" },
          ],
        },
        {
          title: "Return order[1] = 2",
          body:
            "`order[1] = 2` is the in-order successor.\n\nCorrect, but the traversal visited all 8 nodes just to answer one question: O(n) time and O(n) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the node with value 2" },
          ],
        },
      ],
    },
    {
      id: "iterative-early-exit",
      name: "Iterative inorder, stop after p",
      tagline: "Same inorder order with an explicit stack, but return the first node popped after p.",
      time: "O(n) worst case · stops early",
      space: "O(h)",
      pseudocode: [
        "def inorder_successor(root, p):",
        "    stack, node = [], root",
        "    seen_p = False",
        "    while stack or node:",
        "        while node:                   # push the left spine",
        "            stack.append(node)",
        "            node = node.left",
        "        node = stack.pop()            # next inorder node",
        "        if seen_p:",
        "            return node               # the node after p",
        "        if node is p:",
        "            seen_p = True",
        "        node = node.right",
        "    return None",
      ],
      code: `def inorder_successor(root, p):
    stack, node = [], root
    seen_p = False
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if seen_p:
            return node
        if node is p:
            seen_p = True
        node = node.right
    return None`,
      steps: [
        {
          title: "Push the left spine",
          body:
            "Same inorder order, but explicit: a stack replaces the recursion. Push 5, 3, 2, 1 following left pointers - the top of the stack is the smallest unvisited node.\n\nNo list of all values and no call frames - just this spine.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "visited", 1: "visited", 3: "visited", 7: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "5" }, { value: "3" }, { value: "2" }, { value: "1", state: "active" }],
              topLabel: "top = next inorder",
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Pop 1 - first inorder node",
          body: "`node = stack.pop()` → 1. It is the first node in inorder order.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "5" }, { value: "3" }, { value: "2" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "popped", value: "1", state: "new" }] },
          ],
        },
        {
          title: "seen_p is False",
          body: "Check the early-exit flag: `seen_p = False`, so p has not been passed yet. Keep going.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "node", value: "1" }, { name: "seen_p", value: "False" }] }],
        },
        {
          title: "1 == p → True",
          body:
            "Compare the popped node with p: `1 == 1` is True. Since p has been seen, the next node popped will be the answer.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "node vs p",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "p has been seen",
            },
            { kind: "vars", items: [{ name: "seen_p", value: "False" }] },
          ],
        },
        {
          title: "Set seen_p = True",
          body: "Flip the flag. From now on every popped node is checked against it **before** anything else.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [{ kind: "vars", items: [{ name: "seen_p", value: "True", state: "active" }] }],
        },
        {
          title: "1.right = None",
          body:
            "`node = node.right` is None, so the inner while pushes nothing and the outer loop continues with the next pop.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "visited" },
            },
            { kind: "vars", items: [{ name: "node = 1.right", value: "None" }] },
          ],
        },
        {
          title: "Pop 2 - check the flag",
          body:
            "The stack top is 2: `node = stack.pop() = 2`. Before doing anything else, the flag is tested.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "5" }, { value: "3" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "2" }, { name: "seen_p", value: "True" }] },
          ],
        },
        {
          title: "seen_p True → return 2",
          body:
            "`if seen_p` holds on the freshly popped 2, so `return node` - no further traversal.\n\nThe loop never touched 4, 5 or 6: O(h) stack, and time proportional to the nodes up to the successor.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "first node popped after p" },
          ],
        },
      ],
    },
    {
      id: "two-phase",
      name: "Right subtree or ancestor",
      tagline: "If p has a right child the successor is its leftmost node; otherwise it is the last ancestor we turned left from.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "def inorder_successor(root, p):",
        "    if p.right:                       # case 1: successor is inside",
        "        node = p.right",
        "        while node.left:              # leftmost = smallest",
        "            node = node.left",
        "        return node",
        "    successor = None                  # case 2: remember ancestors",
        "    node = root",
        "    while node and node is not p:",
        "        if node.val > p.val:",
        "            successor = node          # p lies left of node",
        "            node = node.left          # try a closer one",
        "        else:",
        "            node = node.right",
        "    return successor",
      ],
      code: `def inorder_successor(root, p):
    if p.right:
        node = p.right
        while node.left:
            node = node.left
        return node
    successor = None
    node = root
    while node and node is not p:
        if node.val > p.val:
            successor = node
            node = node.left
        else:
            node = node.right
    return successor`,
      steps: [
        {
          title: "Two places to look",
          body:
            "Where can the node after p hide? Either **inside p's right subtree** - its leftmost node - or **above p**: the deepest ancestor whose left subtree contains p.\n\nFirst decide which case applies: does p = 1 have a right child? `p.right` is None.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            { kind: "vars", items: [{ name: "p", value: "1" }, { name: "p.right", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "No candidate yet",
          body:
            "`p.right` is None, so the first branch is skipped. Search from the root instead, with `successor = None` - we will overwrite it every time we go left.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "successor", value: "None", state: "muted" },
                { name: "node", value: "5" },
              ],
            },
          ],
        },
        {
          title: "5 > 1 → 5 is a candidate",
          body:
            "Compute the comparison first: `5 > 1` is True. Since p lies in 5's left subtree, 5 could be the successor - but maybe a closer ancestor exists.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", left: "5", op: ">", right: "1", result: "True", verdictText: "p is on the left → candidate" },
          ],
        },
        {
          title: "successor = 5, go left",
          body: "Store `successor = 5` and move into the left subtree: `node = 3`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "5", state: "new" }, { name: "node", value: "3" }] },
          ],
        },
        {
          title: "3 > 1 → closer candidate",
          body:
            "`3 > 1` is True again: 3 is deeper than 5 and still an ancestor of p, so it is a better candidate.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdictText: "still on the left → candidate" },
          ],
        },
        {
          title: "successor = 3, go left",
          body: "`successor = 3`, then `node = 2`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "3", state: "new" }, { name: "node", value: "2" }] },
          ],
        },
        {
          title: "2 > 1 → the closest ancestor",
          body: "`2 > 1` is True - and 2 is p's parent, the deepest possible ancestor candidate.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "deepest ancestor candidate" },
          ],
        },
        {
          title: "successor = 2, go left to p",
          body: "`successor = 2` and `node = 1` - which is p itself.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "visited", 7: "active" },
              pointers: [{ name: "node", index: 7 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "2", state: "new" }, { name: "node", value: "1" }] },
          ],
        },
        {
          title: "node is p → stop",
          body:
            "The loop condition is `node and node is not p`: `1 is 1` → the second half is False, so the walk ends. Nothing below p matters - its successor is above it.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "active" },
            },
            { kind: "calc", label: "node is p", left: "1", op: "==", right: "1", result: "True", verdictText: "loop stops" },
          ],
        },
        {
          title: "Return successor = 2",
          body:
            "The last left turn was at 2, so `return successor` gives 2.\n\nEach ancestor is examined once: O(h) time, O(1) space.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "unified-search",
      name: "Single downward search",
      tagline: "One rule for both cases: going left makes the node a candidate, going right does not.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "def inorder_successor(root, p):",
        "    successor = None",
        "    node = root",
        "    while node:",
        "        if node.val > p.val:",
        "            successor = node       # candidate: p is to its left",
        "            node = node.left       # look for something closer",
        "        else:",
        "            node = node.right      # p is not smaller → go right",
        "    return successor",
      ],
      code: `def inorder_successor(root, p):
    successor = None
    node = root
    while node:
        if node.val > p.val:
            successor = node
            node = node.left
        else:
            node = node.right
    return successor`,
      steps: [
        {
          title: "One pass, one candidate",
          body:
            "The previous solution splits on “does p have a right child?”. This version uses a stronger observation: **every time we go left, the node we leave is an ancestor with p in its left subtree** - a successor candidate. Keep the last one; when the walk falls off the tree, it is the answer.\n\nNo special case for p's right subtree: at p itself `p.val > p.val` is False, so the walk goes right, where every node is larger and becomes a candidate.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "successor", value: "None", state: "muted" },
                { name: "node", value: "5" },
                { name: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "5 > 1 → True",
          body: "Compute before moving: `5 > 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", left: "5", op: ">", right: "1", result: "True", verdictText: "go left" },
          ],
        },
        {
          title: "successor = 5, go left",
          body: "Remember 5, then descend left to 3.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "5", state: "new" }, { name: "node", value: "3" }] },
          ],
        },
        {
          title: "3 > 1 → True",
          body: "`3 > 1` - another candidate.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "True", verdictText: "go left" },
          ],
        },
        {
          title: "successor = 3, go left",
          body: "Remember 3 (closer than 5), descend to 2.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "3", state: "new" }, { name: "node", value: "2" }] },
          ],
        },
        {
          title: "2 > 1 → True",
          body: "`2 > 1` - the parent of p.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "go left" },
          ],
        },
        {
          title: "successor = 2, go left",
          body: "Remember 2, descend to 1 = p.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "visited", 7: "active" },
              pointers: [{ name: "node", index: 7 }],
            },
            { kind: "vars", items: [{ name: "successor", value: "2", state: "new" }, { name: "node", value: "1" }] },
          ],
        },
        {
          title: "1 > 1 → False",
          body:
            "At p itself the comparison fails: `1 > 1` is False. The candidate is **not** overwritten - p cannot be its own successor.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 7: "active" },
              pointers: [{ name: "node", index: 7 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "keep successor = 2" },
          ],
        },
        {
          title: "Else: node = 1.right = None",
          body: "The `else` branch moves right - into None. The loop ends with `successor = 2` still remembered.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "node", value: "None" }, { name: "successor", value: "2" }] }],
        },
        {
          title: "Demo p = 3 → 4",
          body:
            "The example never enters p's right subtree, so check the other case. With p = 3: at 5 → candidate 5, left; at 3 → `3 > 3` is False, so go right to 4; at 4 → `4 > 3` is True, candidate 4, then left → None.\n\nReturn 4 - the leftmost node of p's right subtree, found without any special case.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 1: "visited", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "calc", left: "3", op: ">", right: "3", result: "False", verdictText: "go right" },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdictText: "candidate → go left" },
            { kind: "vars", items: [{ name: "successor (p = 3)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return successor = 2",
          body:
            "Back to p = 1: the loop is over, so `return successor` = 2.\n\nO(h) time, O(1) space, and one uniform rule for both cases.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 3, 6, 2, 4, "∅", "∅", 1],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
