import type { Lesson } from "../../lib/types";

export const addOneRowToTree: Lesson = {
  question: 623,
  statement:
    "Given the `root` of a binary tree, an integer `val` and an integer `depth`, add a row of nodes with value `val` at that depth. For every node at depth `depth - 1`, its old left child becomes the left child of one new `val` node and its old right child becomes the right child of another. If `depth == 1`, the whole tree becomes the left child of a new root with value `val`.",
  example: {
    input: "root = [4,2,6,3,1,5], val = 1, depth = 2",
    output: "[4,1,1,2,null,null,6,3,1,5]",
    explanation:
      "The new row sits directly under the root: 4's left child becomes 1 (with the old subtree 2 below it) and its right child becomes 1 (with the old subtree 6 below it).",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-levels",
      name: "BFS level order",
      tagline: "Walk down level by level; when the queue holds the parents of the new row, wrap every child.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if depth == 1: return TreeNode(val, left=root)",
        "queue = deque([root])",
        "repeat depth - 2 times:            # stop at the parents",
        "    for each node in the current level:",
        "        queue.push(node.left, node.right)",
        "for node in queue:                 # all at depth - 1",
        "    node.left = TreeNode(val, left=node.left)",
        "    node.right = TreeNode(val, right=node.right)",
        "return root",
      ],
      code: `from collections import deque

def add_one_row(root, val, depth):
    if depth == 1:
        return TreeNode(val, left=root)
    queue = deque([root])
    for _ in range(depth - 2):
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    for node in queue:
        node.left = TreeNode(val, left=node.left)
        node.right = TreeNode(val, right=node.right)
    return root`,
      steps: [
        {
          title: "depth = 2 · not the root case",
          body:
            "The first branch handles `depth == 1` by making a brand-new root. Check it before anything else: `2 == 1` is False, so 4 stays the root.\n\nSeed the queue with the root: `queue = deque([4])`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "root", node: 0 }],
              caption: "edges show parent → child · a missing child is simply absent",
            },
            { kind: "calc", label: "depth == 1?", left: "2", op: "==", right: "1", result: "False" },
            { kind: "array", label: "queue", values: [4], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Walk down depth − 2 = 0 levels",
          body:
            "The loop's job is to leave exactly the nodes at `depth - 1` in the queue - they are the parents of the new row.\n\n`2 - 2 = 0`, so it runs zero times and the queue already holds the single parent, 4. For a deeper row the queue would be replaced level by level here.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
            },
            { kind: "calc", label: "levels to walk", left: "depth − 2", op: "=", right: "2 − 2", result: "0" },
            { kind: "array", label: "queue", values: [4], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop 4 · it is a parent",
          body:
            "`node = queue.popleft()` removes 4 from the front - the queue is empty now, but we still hold `node`.\n\nFor this node we wrap **both** children, so the loop body below runs once for 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "array", label: "queue", values: [4], states: { 0: "active" }, caption: "popleft → 4" },
          ],
        },
        {
          title: "Left: new 1 adopts subtree 2",
          body:
            "Read first: `node.left = 2`. Then build the replacement - `TreeNode(1, left=2)` - and assign it back: `4.left = new`.\n\nThe subtree under 2 (nodes 3 and 1) moves down one level untouched.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "hash", label: "new row (depth 2)", entries: [{ key: "1 (left)", value: "adopts 2", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "old left", value: "2" },
                { name: "4.left", value: "new 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right: new 1 adopts subtree 6",
          body:
            "The same on the right: read `node.right = 6`, build `TreeNode(1, right=6)` and link it as `4.right`.\n\nAfter both writes the queue is empty and every parent has its new row.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "hash",
              label: "new row (depth 2)",
              entries: [
                { key: "1 (left)", value: "adopts 2" },
                { key: "1 (right)", value: "adopts 6", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "old right", value: "6" },
                { name: "4.right", value: "new 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return root · level order",
          body:
            "`return root` hands 4 back to the caller - the root object never changed, only its children.\n\nSerialized level order is `[4,1,1,2,null,null,6,3,1,5]`: the two new 1s sit right after 4, and the old subtrees follow below them.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "2", parent: 1, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 3, side: "L", state: "visited" },
                { label: "1", parent: 3, side: "R", state: "visited" },
                { label: "5", parent: 4, side: "L", state: "visited" },
              ],
              caption: "the new row is highlighted · old subtrees 2 and 6 now hang one level lower",
            },
            {
              kind: "answer",
              label: "return",
              value: "[4,1,1,2,null,null,6,3,1,5]",
              sub: "BFS · O(n) time · O(n) queue",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-recursion",
      name: "Recursive DFS",
      tagline: "Count depth down as you descend: at depth 2 wrap the children, at depth 1 return a new root.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if depth == 1: return TreeNode(val, left=root)",
        "if root is None: return None",
        "if depth == 2:",
        "    root.left = TreeNode(val, left=root.left)",
        "    root.right = TreeNode(val, right=root.right)",
        "else:",
        "    root.left = add_one_row(root.left, val, depth - 1)",
        "    root.right = add_one_row(root.right, val, depth - 1)",
        "return root",
      ],
      code: `def add_one_row(root, val, depth):
    if depth == 1:
        return TreeNode(val, left=root)
    if root is None:
        return None
    if depth == 2:
        root.left = TreeNode(val, left=root.left)
        root.right = TreeNode(val, right=root.right)
    else:
        root.left = add_one_row(root.left, val, depth - 1)
        root.right = add_one_row(root.right, val, depth - 1)
    return root`,
      steps: [
        {
          title: "Enter add_one_row(4, 1, 2)",
          body:
            "Each call handles one node. First the base case: `depth == 1` would mean the caller must sit above the root, so the whole tree would become a left child. Compute it: `2 == 1` is False.\n\nThis call keeps root 4 and continues.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "add_one_row(4, 1, 2)", state: "active" }],
            },
            { kind: "calc", label: "depth == 1?", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "root is 4, not None",
          body:
            "The second guard stops the recursion at missing children: if `root is None` the call returns None. Here root is 4, so we move on to the real work.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "add_one_row(4, 1, 2)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "root", value: "4 (not None)" }] },
          ],
        },
        {
          title: "depth == 2 → insert here",
          body:
            "Compute the check: `2 == 2` is True. No further descent is needed - this node is a parent of the new row, so both of its children get wrapped right here.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "add_one_row(4, 1, 2)", state: "active" }],
            },
            { kind: "calc", label: "depth == 2?", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "insert at this node" },
          ],
        },
        {
          title: "Left: new 1 adopts subtree 2",
          body:
            "Read the existing child first: `root.left = 2`. Then create `TreeNode(1, left=2)` and store it: `root.left = new`.\n\nExactly like the BFS version - the new node adopts the old subtree.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "root", node: 0 }],
            },
            { kind: "hash", label: "new row (depth 2)", entries: [{ key: "1 (left)", value: "adopts 2", state: "new" }] },
            { kind: "vars", items: [{ name: "old root.left", value: "2" }] },
          ],
        },
        {
          title: "Right: new 1 adopts subtree 6",
          body:
            "Same on the right: read `root.right = 6`, build `TreeNode(1, right=6)`, assign it to `root.right`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
              pointers: [{ name: "root", node: 0 }],
            },
            {
              kind: "hash",
              label: "new row (depth 2)",
              entries: [
                { key: "1 (left)", value: "adopts 2" },
                { key: "1 (right)", value: "adopts 6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "old root.right", value: "6" }] },
          ],
        },
        {
          title: "If depth were 3: recurse instead",
          body:
            "With `depth > 2` the `else` branch runs. Compute the new depth first: `3 - 1 = 2`, then call `add_one_row(2, 1, 2)` on the left child - that call would wrap 2's children - and the same for 6.\n\nThis is the whole recursion: the same function, one level closer to the target, with the parent waiting on the stack.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "6", parent: 0, side: "R", state: "compare" },
                { label: "3", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (imagining depth = 3)",
              frames: [
                { name: "add_one_row(2, 1, 2)", state: "active" },
                { name: "add_one_row(4, 1, 3)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "depth − 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Return root 4",
          body:
            "`return root` passes 4 back to the caller - for depth 2 nothing recursed, but on a deep tree the calls unwind exactly like this.\n\nFinal level order: `[4,1,1,2,null,null,6,3,1,5]`. Only `h` frames are ever alive, so the extra space is O(h).",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "2", parent: 1, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 3, side: "L", state: "visited" },
                { label: "1", parent: 3, side: "R", state: "visited" },
                { label: "5", parent: 4, side: "L", state: "visited" },
              ],
              caption: "the new row is highlighted · old subtrees 2 and 6 now hang one level lower",
            },
            {
              kind: "answer",
              label: "return",
              value: "[4,1,1,2,null,null,6,3,1,5]",
              sub: "DFS · O(n) time · O(h) stack",
            },
          ],
        },
      ],
    },
  ],
};
