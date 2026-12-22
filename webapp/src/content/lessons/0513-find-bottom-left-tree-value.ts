import type { Lesson } from "../../lib/types";

export const findBottomLeftTreeValue: Lesson = {
  question: 513,
  statement:
    "Given the `root` of a binary tree, return the value of the leftmost node in the tree's bottom row. If several nodes sit on the deepest level, the leftmost one wins.",
  example: {
    input: "root = [2, 1, 3]",
    output: "1",
    explanation: "The last row is [1, 3]; its leftmost value is 1.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "dfs-depth",
      name: "DFS with depth",
      tagline: "Walk every path left-first and keep the deepest leaf seen so far.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best, max_depth = 0, -1",
        "def visit(node, depth):",
        "    if node is None: return",
        "    if node is a leaf and depth > max_depth:",
        "        best, max_depth = node.val, depth",
        "    visit(node.left, depth + 1)",
        "    visit(node.right, depth + 1)",
        "visit(root, 0)",
        "return best",
      ],
      code: `def find_bottom_left_value(root):
    best, max_depth = 0, -1
    def visit(node, depth):
        nonlocal best, max_depth
        if node is None:
            return
        if node.left is None and node.right is None and depth > max_depth:
            best, max_depth = node.val, depth
        visit(node.left, depth + 1)
        visit(node.right, depth + 1)
    visit(root, 0)
    return best`,
      steps: [
        {
          title: "Start at the root with depth 0",
          body:
            "`best` will hold the answer and `max_depth` the deepest level recorded so far. Both start empty - `-1` means no leaf has been seen yet.\n\nCall `visit(2, 0)` on the root.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "active" },
              caption: "row 0 holds the root, row 1 its children left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "max_depth", value: "-1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=2, depth=0", state: "active" }],
            },
          ],
        },
        {
          title: "2 has children - not a leaf",
          body:
            "The test on line 4 has two halves: is the node a leaf, **and** is it deeper than everything before? Node 2 has children 1 and 3, so the first half already fails.\n\nThe if-block is skipped and the walk continues.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "active", "1,0": "compare", "1,1": "compare" },
              caption: "2 has both children, so it is not a leaf",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "is_leaf", value: "no", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=2, depth=0", state: "active" }],
            },
          ],
        },
        {
          title: "Left before right: visit(1, 1)",
          body:
            "The left recursive call runs first. That order is what makes ties safe: among leaves on the same level, the leftmost is always reached first.\n\nNode 1 sits at depth 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=1, depth=1", state: "active" },
                { name: "visit", args: "node=2, depth=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 is a leaf - compare the depths",
          body:
            "Node 1 has no children, so the second half of the test runs with the current numbers. Compute before deciding: `1 > -1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "is_leaf", value: "yes", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "depth > max_depth",
              left: "1",
              op: ">",
              right: "-1",
              result: "true",
              verdict: "match",
              verdictText: "deeper than anything before",
            },
          ],
        },
        {
          title: "Record best = 1 at depth 1",
          body:
            "The condition held, so both variables are overwritten. From now on a leaf must be **strictly deeper** than 1 to replace it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "max_depth", value: "1", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=1, depth=1", state: "returning" }],
            },
          ],
        },
        {
          title: "Back at 2 - go right: visit(3, 1)",
          body:
            "The left subtree is finished, so the call returns to node 2 and takes its right branch. Node 3 is also at depth 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=3, depth=1", state: "active" },
                { name: "visit", args: "node=2, depth=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 is a leaf - but 1 > 1 is false",
          body:
            "Leaf again, yet the comparison fails: this level is the same, not deeper.\n\nTies never replace, which is exactly why the leftmost leaf of the deepest row survives.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "found", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "max_depth", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "depth > max_depth",
              left: "1",
              op: ">",
              right: "1",
              result: "false",
              verdict: "too-small",
              verdictText: "not deeper, so keep 1",
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Every node has been visited, the recursion unwinds, and line 9 returns `best`. The deepest row was [1, 3] and 1 was recorded first.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "found", "1,1": "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "leftmost leaf of the deepest level" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS by levels",
      tagline: "Process the tree one level at a time and keep the first node of each level.",
      time: "O(n)",
      space: "O(w) · w = widest level",
      pseudocode: [
        "q = deque([root])",
        "leftmost = root.val",
        "while q:",
        "    leftmost = q[0].val",
        "    for _ in range(len(q)):",
        "        node = q.popleft()",
        "        if node.left: q.append(node.left)",
        "        if node.right: q.append(node.right)",
        "return leftmost",
      ],
      code: `from collections import deque
def find_bottom_left_value(root):
    q = deque([root])
    leftmost = root.val
    while q:
        leftmost = q[0].val
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return leftmost`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "BFS processes the tree one level at a time. `q` starts with the root, and `leftmost` is seeded with `root.val`.\n\nBefore each level we will read its first node - the leftmost one - and overwrite `leftmost`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [2],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "leftmost", value: "2" }] },
          ],
        },
        {
          title: "Level 0: leftmost = q[0] = 2",
          body:
            "`while q` is true, so the level begins by peeking at the front: `q[0]` is 2.\n\n`leftmost` becomes 2. This is a pure read - nothing is removed yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "active" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [2],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "leftmost", value: "2" }] },
          ],
        },
        {
          title: "Pop 2 - enqueue 1 and 3",
          body:
            "The inner loop runs exactly `len(q) = 1` time, so only this level's nodes are popped. 2 comes out; its left child 1 and right child 3 go in, in that order.\n\nThe queue now holds the whole next level, left to right.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "compare", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [1, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "front", index: 0 }],
              caption: "2 was popped, children pushed left then right",
            },
          ],
        },
        {
          title: "Level 1 begins: leftmost = 1",
          body:
            "`q[0]` is now 1, so `leftmost` is overwritten: 2 becomes 1.\n\nThis is the key: each level overwrites the value, and levels run top to bottom, so the final overwrite comes from the deepest level.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [1, 3],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "vars", items: [{ name: "leftmost", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pop 1 - no children",
          body:
            "1 is a leaf: both `node.left` and `node.right` are `None`, so nothing is enqueued. Queue: [3].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [3],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 3 - queue empties",
          body: "3 is a leaf too. After it is popped the queue is empty, so `while q` ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [3],
              states: { 0: "out" },
              caption: "3 popped - the queue is now empty",
            },
          ],
        },
        {
          title: "Return leftmost = 1",
          body:
            "The loop ended and `leftmost` still holds the first node of the last level processed: 1.\n\nThe deepest row was [1, 3] and 1 is its left edge.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[2], [1, 3]],
              states: { "0,0": "visited", "1,0": "found", "1,1": "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "first node of the deepest level" },
          ],
        },
      ],
    },
    {
      id: "bfs-right-to-left",
      name: "BFS right to left",
      tagline: "Push right children before left ones - the last node popped is the bottom-left one.",
      time: "O(n)",
      space: "O(w) · w = widest level",
      pseudocode: [
        "q = deque([root])",
        "while q:",
        "    node = q.popleft()",
        "    q.extend((node.right, node.left) without nulls)",
        "return node.val",
      ],
      code: `from collections import deque
def find_bottom_left_value(root):
    q = deque([root])
    while q:
        node = q.popleft()
        q.extend(c for c in (node.right, node.left) if c)
    return node.val`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "We trace LeetCode's second example: `root = [1, 2, 3, 4, null, 5, 6, null, null, 7]`, drawn level by level above.\n\nThe trick: enqueue **right** children before left ones. Each level is then popped right to left, so the final node popped is the bottom-left node.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "0,0": "active" },
              caption: "nulls are omitted - each row lists that level left to right",
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [1],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 1 - push 3 before 2",
          body:
            "`popleft` gives 1. Right child 3 is appended first, then left child 2.\n\nQueue: [3, 2] - the next level, reversed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "0,0": "visited", "1,1": "active", "1,0": "compare" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [3, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "front", index: 0 }],
              caption: "right child 3 sits in front of left child 2",
            },
          ],
        },
        {
          title: "Pop 3 - push 6 before 5",
          body: "Pop 3 and enqueue its right child 6, then its left child 5.\n\nQueue: [2, 6, 5].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "1,1": "visited", "2,2": "active", "2,1": "compare" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [2, 6, 5],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 2 - push 4",
          body:
            "Pop 2. Its right child is `null`, so only the left child 4 is enqueued.\n\nQueue: [6, 5, 4] - all of level 2, right to left.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "1,0": "visited", "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [6, 5, 4],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 6 - a leaf",
          body: "6 has no children, so the queue shrinks to [5, 4].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue (front to back)",
              values: [5, 4],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 5 - push 7",
          body: "5 has only a left child, 7. Queue: [4, 7].",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "2,1": "visited", "3,0": "active" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [4, 7],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 4 - a leaf",
          body: "No children. Queue: [7] - and 7 is the only node of level 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue (front to back)",
              values: [7],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 7 - the last node",
          body:
            "7 is a leaf too, so the queue empties and the loop stops. The last node popped was 7 - the bottom-left node, exactly as promised.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "3,0": "found" },
            },
            {
              kind: "array",
              label: "queue (front to back)",
              values: [7],
              states: { 0: "out" },
              caption: "7 popped - the queue is now empty",
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "`node` still holds the last popped node, so `return node.val` is 7.\n\nNo depth counters, no level loops - just a BFS that runs each level backwards.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tree by level",
              rows: [[1], [2, 3], [4, 5, 6], [7]],
              states: { "3,0": "found" },
            },
            { kind: "answer", label: "return", value: "7", sub: "last node popped by the reversed BFS" },
          ],
        },
      ],
    },
  ],
};
