import type { Lesson } from "../../lib/types";

export const findNearestRightNodeInBinaryTree: Lesson = {
  question: 1602,
  statement:
    "Given the `root` of a binary tree and a node `u` in the tree, return the nearest node on the same level that is to the right of `u`, or `null` if `u` is the rightmost node in its level.",
  example: {
    input: "root = [1,2,3,null,4,5,6], u = 4",
    output: "5",
    explanation: "The nearest node on the same level to the right of node 4 is node 5.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "dfs-flatten",
      name: "DFS flatten + scan",
      tagline: "Record every node with its depth in preorder, then take the next entry at the same depth.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "order = []                       # (depth, node) in preorder",
        "def dfs(node, depth):",
        "    if node is None: return",
        "    order.append((depth, node))",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 0)",
        "for i, (depth, node) in enumerate(order):",
        "    if node is u:",
        "        if i + 1 < len(order) and order[i + 1][0] == depth:",
        "            return order[i + 1][1]",
        "        return None",
      ],
      code: `def find_nearest_right(root, u):
    order = []

    def dfs(node, depth):
        if node is None:
            return
        order.append((depth, node))
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    for i, (depth, node) in enumerate(order):
        if node is u:
            if i + 1 < len(order) and order[i + 1][0] == depth:
                return order[i + 1][1]
            return None`,
      steps: [
        {
          title: "Preorder visits each level left to right",
          body:
            "A preorder walk visits a node, then its whole left subtree, then its right subtree. Because the left subtree is finished before the right one starts, nodes at the same depth come out **left to right** - exactly the order a level-order scan would give.\n\nSo we tag every visit with its depth and store the pair in `order`. Later, `u`'s nearest right node is simply the next stored entry with the same depth.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "active" },
              caption: "· = empty slot · each row is a level, left to right",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 0)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "order", value: "[]" }] },
          ],
        },
        {
          title: "Visit the root: order = [(0, 1)]",
          body:
            "The first call is on the root 1 at depth 0. It is appended before any recursion happens, so the root is always the first entry.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "order", values: ["(0, 1)"], states: { 0: "active" } },
          ],
        },
        {
          title: "Descend left: 2 then 4",
          body:
            "`dfs(2, 1)` appends `(1, 2)`. Node 2 has no left child, so the walk drops straight to its right child: `dfs(4, 2)` appends `(2, 4)`.\n\nNotice 4 is recorded **before** 3 even though 3 is on the same level as 2 - preorder finishes a whole subtree first, but within a depth it still goes left to right.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "1,0": "active", "2,0": "active", "1,1": "muted" },
            },
            {
              kind: "array",
              label: "order",
              values: ["(0, 1)", "(1, 2)", "(2, 4)"],
              states: { 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 2)", state: "active" },
                { name: "dfs(2, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Finish the walk: 3, 5, 6",
          body:
            "Back at the root, the right subtree appends `(1, 3)`, then `(2, 5)` and `(2, 6)`. Depth 1 is now `[2, 3]` and depth 2 is `[4, 5, 6]` - each level in left-to-right order.\n\nThat is the property we need: for any node, the next same-depth entry is its nearest right neighbour.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited", "2,2": "visited" },
            },
            {
              kind: "array",
              label: "order",
              values: ["(0, 1)", "(1, 2)", "(2, 4)", "(1, 3)", "(2, 5)", "(2, 6)"],
            },
          ],
        },
        {
          title: "Scan for u = 4",
          body:
            "Walk the flattened list until the node is `u`. It sits at index 2: `(2, 4)`.\n\nThe candidate answer is the **very next entry** - but only if its depth matches, otherwise 4 was the last node of its level.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["(0, 1)", "(1, 2)", "(2, 4)", "(1, 3)", "(2, 5)", "(2, 6)"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "u", value: "4" },
                { name: "order[i]", value: "(2, 4)" },
              ],
            },
          ],
        },
        {
          title: "Next entry is (2, 5): same depth",
          body:
            "Compute both conditions before returning. `i + 1 = 3 < 6` ✓, and the next entry's depth is 2, the same as u's depth 2 → `2 == 2` ✓.\n\nBoth checks pass, so the node stored there - 5 - is the answer.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["(0, 1)", "(1, 2)", "(2, 4)", "(1, 3)", "(2, 5)", "(2, 6)"],
              states: { 2: "compare", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "next entry's depth vs u's depth",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "same level → the next entry is the neighbour",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "`order[3]` is `(2, 5)`, so the function returns node **5**.\n\nIf the next entry had a different depth, the condition would fail and we would return `None` - u would be the rightmost node of its level.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["(0, 1)", "(1, 2)", "(2, 4)", "(1, 3)", "(2, 5)", "(2, 6)"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-queue-depth",
      name: "BFS with depth tags",
      tagline: "Queue nodes together with their depth; the first node popped after u at u's depth is the answer.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "q = deque([(root, 0)])",
        "target = None                    # depth of u, once seen",
        "while q:",
        "    node, depth = q.popleft()",
        "    if target is not None and depth == target:",
        "        return node              # first same-level node after u",
        "    if node is u:",
        "        target = depth",
        "    if node.left: q.append((node.left, depth + 1))",
        "    if node.right: q.append((node.right, depth + 1))",
        "return None",
      ],
      code: `from collections import deque

def find_nearest_right(root, u):
    q = deque([(root, 0)])
    target = None
    while q:
        node, depth = q.popleft()
        if target is not None and depth == target:
            return node
        if node is u:
            target = depth
        if node.left:
            q.append((node.left, depth + 1))
        if node.right:
            q.append((node.right, depth + 1))
    return None`,
      steps: [
        {
          title: "A queue pops nodes in level order",
          body:
            "BFS pops all depth-0 nodes before depth-1 nodes, and all of depth 1 before depth 2. So within one level, nodes are popped left to right - right neighbours sit next to each other in the pop sequence.\n\n`q` starts with the root tagged depth 0, and `target` is the depth of `u` once we have seen it.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(1, 0)"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "target", value: "None" }] },
          ],
        },
        {
          title: "Pop (1, 0) - not u",
          body:
            "Check `node is u`: 1 ≠ 4, so nothing is remembered. Both children are appended with depth 1, so they are popped before any depth-2 node.\n\nQueue: `[(2, 1), (3, 1)]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(2, 1)", "(3, 1)"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "1 is u", value: "False" }, { name: "target", value: "None" }] },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "active" },
            },
          ],
        },
        {
          title: "Pop (2, 1) - enqueue 4",
          body:
            "2 ≠ 4. Its left child is missing, but the right child 4 exists, so it joins the back tagged with depth 2.\n\nQueue: `[(3, 1), (4, 2)]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(3, 1)", "(4, 2)"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "2 is u", value: "False" }] },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "1,0": "visited", "1,1": "active", "2,0": "active" },
            },
          ],
        },
        {
          title: "Pop (3, 1) - enqueue 5 and 6",
          body:
            "3 ≠ 4, but it has two children, so 5 and 6 join at depth 2.\n\nQueue: `[(4, 2), (5, 2), (6, 2)]` - that is exactly level 2, left to right. The level is lined up in pop order, which is the whole idea.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(4, 2)", "(5, 2)", "(6, 2)"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "3 is u", value: "False" }] },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
          ],
        },
        {
          title: "Pop (4, 2) - this is u",
          body:
            "The first test is `target is not None and depth == target` - target is still None, so no early return. Then `4 is u` is True, so remember `target = 2`.\n\nQueue: `[(5, 2), (6, 2)]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(5, 2)", "(6, 2)"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "4 is u", value: "True", state: "found" }, { name: "target", value: "2", state: "new" }] },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "Pop (5, 2): depth == target",
          body:
            "Now compute the test on the next node: `target` is 2 and this node's depth is 2 → `2 == 2` is True.\n\nThis is the first node popped after u with u's depth, so it is u's nearest right neighbour.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: ["(5, 2)", "(6, 2)"],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "calc",
              label: "depth == target",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "same level as u → return this node",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The function returns node **5**.\n\nOnly one level is ever in the queue, so space is O(w) for the widest level - better than storing the whole flattened tree.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "muted" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS level by level",
      tagline: "Process one whole level at a time; u's right neighbour is simply the next item in the same list.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "level = [root]",
        "while level:",
        "    for i, node in enumerate(level):",
        "        if node is u:",
        "            return level[i + 1] if i + 1 < len(level) else None",
        "    level = children of level, left to right",
        "return None",
      ],
      code: `def find_nearest_right(root, u):
    level = [root]
    while level:
        for i, node in enumerate(level):
            if node is u:
                return level[i + 1] if i + 1 < len(level) else None
        level = [child for node in level
                 for child in (node.left, node.right) if child]
    return None`,
      steps: [
        {
          title: "`level` holds exactly one level",
          body:
            "Instead of tagging depths, keep `level` as the list of nodes on the current level. Children are appended left to right, so the next list is again one level in order.\n\nStart: `level = [1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "level", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Level 0: 1 is not u",
          body:
            "Scan the level and compare each node with `u`. `1 is 4` is False, so the loop simply ends and the next level is built.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "level", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "1 is u", value: "False" }] },
          ],
        },
        {
          title: "Build level 1 = [2, 3]",
          body:
            "Every child of the current level, left to right: 1 gives 2 then 3.\n\nNothing was returned, so the while loop continues with the new level.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "level", values: [2, 3], states: { 0: "active", 1: "active" } },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "active" },
            },
          ],
        },
        {
          title: "Level 1: 2 and 3 are not u",
          body:
            "Both comparisons fail: `2 is 4` is False and `3 is 4` is False. No early return.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "level", values: [2, 3], states: { 0: "active", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "2 is u", value: "False" },
                { name: "3 is u", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Build level 2 = [4, 5, 6]",
          body:
            "Children again: 2 gives 4, 3 gives 5 and 6. The new level is exactly `[4, 5, 6]` - the same three nodes, in left-to-right order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "level", values: [4, 5, 6], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "matrix",
              label: "the tree, one row per level",
              rows: [
                [1, "·", "·"],
                [2, 3, "·"],
                [4, 5, 6],
              ],
              states: { "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
          ],
        },
        {
          title: "Level 2: 4 is u at i = 0",
          body:
            "The scan stops at the first match: `4 is u` is True with `i = 0`.\n\nNow the only question is whether a next item exists in this same level.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "level", values: [4, 5, 6], states: { 0: "found", 1: "muted", 2: "muted" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "4 is u", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Bounds check: 1 < 3 → return level[1]",
          body:
            "Compute `i + 1 < len(level)`: `1 < 3` is True, so `level[1]` exists and is returned - node **5**.\n\nHad u been at the last index, the condition would be False and the function would return `None`. Note 5's parent is 3, not 4's parent 2: \"nearest right\" is about the level, not the parent.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why this is the clean version",
            text: "The level list is already in left-to-right order, so after locating u the answer is a single list access. No depth bookkeeping, no second pass.",
          },
          visual: [
            { kind: "array", label: "level", values: [4, 5, 6], states: { 0: "found", 1: "found", 2: "muted" } },
            {
              kind: "calc",
              label: "i + 1 < len(level)",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "level[1] exists → return it",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
