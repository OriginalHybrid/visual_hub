import type { Lesson } from "../../lib/types";

export const binaryTreeRightSideView: Lesson = {
  question: 199,
  statement:
    "Given the `root` of a binary tree, imagine standing on its right side. Return the values of the nodes you can see, ordered from top to bottom - that is the rightmost node of every level.",
  example: {
    input: "root = [1, 2, 3, null, 5, null, 4]",
    output: "[1, 3, 4]",
    explanation: "Level 0: [1]; level 1: [2, 3] → 3; level 2: [null, 5, null, 4] → 4.",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-level-size",
      name: "BFS level by level",
      tagline: "Freeze the queue size at each level, pop exactly that many nodes, and keep the last one.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "queue = deque([root])",
        "while queue:",
        "    size = len(queue)",
        "    for _ in range(size):",
        "        node = queue.popleft()",
        "        if node.left:  queue.append(node.left)",
        "        if node.right: queue.append(node.right)",
        "    result.append(node.val)      # node is the last of the level",
        "return result",
      ],
      code: `from collections import deque
def right_side_view(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(node.val)
    return result`,
      steps: [
        {
          title: "Queue the root",
          body:
            "Breadth-first search visits the tree level by level, left to right. The node you can see from the right is simply the **last** node visited on each level.\n\nStart with `queue = [1]` and `result = []`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "level order: 1 · 2 3 · ∅ 5 ∅ 4",
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Level 0: size = 1",
          body:
            "Freeze the level size before popping: exactly the nodes currently queued belong to this level, because children are only pushed inside the loop.\n\nOne pop is scheduled.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "queue",
              entries: [{ key: "q[0]", value: "1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "Pop 1, push 2 and 3",
          body:
            "`popleft()` removes 1 - its children 2 (left) and 3 (right) join the back of the queue in that order.\n\nThe for loop has now run once, its whole budget.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "1" }] },
          ],
        },
        {
          title: "Last node of level 0: 1",
          body:
            "After the inner loop, `node` holds the **last** node popped this level - for level 0 that is the root itself. Append it: `result = [1]`.\n\nFor deeper levels this is exactly the rightmost node, because the queue is ordered left to right.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "1", state: "found" }, { name: "result", value: "[1]" }] },
          ],
        },
        {
          title: "Level 1: size = 2, pop 2",
          body:
            "The queue holds `[2, 3]`, so the inner loop runs exactly twice. First pop is 2; its left child is missing but its right child 5 is queued.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3" },
                { key: "q[1]", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }, { name: "node", value: "2" }] },
          ],
        },
        {
          title: "Pop 3 - last of the level",
          body:
            "Second pop: 3. Its left child is missing and its right child 4 is queued: `[5, 4]`.\n\n3 is the last node of level 1 - the one visible from the right.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "5" },
                { key: "q[1]", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "3" }] },
          ],
        },
        {
          title: "Append 3 → [1, 3]",
          body: "After the inner loop `node = 3` is the rightmost of its level, so `result = [1, 3]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3]", state: "found" }] },
          ],
        },
        {
          title: "Level 2: pop 5, then 4",
          body:
            "Queue `[5, 4]`, size 2. Neither node has children. Pop 5, then 4 - so the last node of this level is 4.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "visited" },
                { label: "4", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "node", value: "4" }] },
          ],
        },
        {
          title: "Append 4 → return [1, 3, 4]",
          body:
            "`result = [1, 3, 4]`, the queue is empty, and the while loop ends. Every node was queued and popped once: O(n) time, O(w) space for the widest level.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "rightmost node of each level" },
          ],
        },
      ],
    },
    {
      id: "bfs-overwrite",
      name: "BFS with depth map",
      tagline: "Stamp every node into view[depth] - the last write per level is the rightmost node.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "view = {}                       # depth -> rightmost value",
        "queue = deque([(root, 0)])",
        "while queue:",
        "    node, depth = queue.popleft()",
        "    view[depth] = node.val       # overwrite: last one wins",
        "    if node.left:  queue.append((node.left, depth + 1))",
        "    if node.right: queue.append((node.right, depth + 1))",
        "return list(view.values())",
      ],
      code: `from collections import deque
def right_side_view(root):
    if root is None:
        return []
    view = {}
    queue = deque([(root, 0)])
    while queue:
        node, depth = queue.popleft()
        view[depth] = node.val
        if node.left:
            queue.append((node.left, depth + 1))
        if node.right:
            queue.append((node.right, depth + 1))
    return list(view.values())`,
      steps: [
        {
          title: "Stamp every node into its depth",
          body:
            "No level bookkeeping needed: keep a map `view: depth → value` and write **every** node into it. BFS visits a level left to right, so each write overwrites the previous one - the last write per depth is the rightmost node.\n\nQueue starts as `[(1, 0)]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "level order: 1 · 2 3 · ∅ 5 ∅ 4",
            },
            { kind: "hash", label: "view", entries: [], emptyHint: "nothing stamped yet" },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "(1, 0)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop (1, 0) → view[0] = 1",
          body: "Write 1 at depth 0, then queue the children 2 and 3 with depth 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "view", entries: [{ key: "0", value: "1", state: "new" }] },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(2, 1)" },
                { key: "q[1]", value: "(3, 1)" },
              ],
            },
          ],
        },
        {
          title: "Pop (2, 1) → view[1] = 2",
          body:
            "First node of level 1: `view[1] = 2`. But 2 is the **left** child - it will not stay visible. Queue its child 5 at depth 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "view",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(3, 1)" },
                { key: "q[1]", value: "(5, 2)" },
              ],
            },
          ],
        },
        {
          title: "Pop (3, 1) → 3 overwrites 2",
          body:
            "Same depth, later node: `view[1]` becomes 3. The overwrite rule does its job - within a level the rightmost node always writes last.\n\nQueue 4 at depth 2.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Trust the BFS order",
            text: "The queue guarantees left-to-right order inside each level, so the final write per depth is exactly the node seen from the right.",
          },
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "view",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "overwrote", value: "2 → 3" }] },
          ],
        },
        {
          title: "Pop (5, 2) → view[2] = 5",
          body: "Level 2 begins: 5 is written at depth 2 for now. It has no children.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "view",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "3" },
                { key: "2", value: "5", state: "new" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [{ key: "q[0]", value: "(4, 2)" }] },
          ],
        },
        {
          title: "Pop (4, 2) → 4 overwrites 5",
          body: "The right child 4 writes last: `view[2] = 4`. The queue is empty.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "view",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "3" },
                { key: "2", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "overwrote", value: "5 → 4" }] },
          ],
        },
        {
          title: "Return [1, 3, 4]",
          body:
            "Depths were inserted in increasing order, so the dictionary values are already top to bottom: `[1, 3, 4]`.\n\nSame O(n) time as the level-size version, but the queue carries depth pairs.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "view (final)",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "3" },
                { key: "2", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-right-first",
      name: "DFS right first",
      tagline: "Visit the right child before the left - the first node at each depth is the rightmost one.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "def dfs(node, depth):",
        "    if node is None:",
        "        return",
        "    if depth == len(result):",
        "        result.append(node.val)      # first node at this depth",
        "    dfs(node.right, depth + 1)",
        "    dfs(node.left, depth + 1)",
        "dfs(root, 0)",
        "return result",
      ],
      code: `def right_side_view(root):
    result = []
    def dfs(node, depth):
        if node is None:
            return
        if depth == len(result):
            result.append(node.val)
        dfs(node.right, depth + 1)
        dfs(node.left, depth + 1)
    dfs(root, 0)
    return result`,
      steps: [
        {
          title: "Right first, depth carried along",
          body:
            "DFS can solve this too - if it visits the **right** child before the left. Then the first node reached at any depth is the rightmost one, and `depth == len(result)` means “new depth, first visitor”.\n\nCall `dfs(1, 0)` with `result = []`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "level order: 1 · 2 3 · ∅ 5 ∅ 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 0)", args: "depth = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "dfs(1, 0): 0 == 0 → append 1",
          body:
            "Compute the check first: `depth = 0` and `len(result) = 0` - equal, so this is the first visitor at depth 0. Append 1.\n\nThe next call is the right child: `dfs(3, 1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new depth?", left: "0", op: "==", right: "0", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 0)", args: "depth = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "dfs(3, 1): 1 == 1 → append 3",
          body:
            "Right child 3 at depth 1: `len(result)` is still 1, so `1 == 1` - append 3: `[1, 3]`. Dive right again into `dfs(4, 2)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new depth?", left: "1", op: "==", right: "1", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3]", state: "found" }] },
          ],
        },
        {
          title: "dfs(4, 2): 2 == 2 → append 4",
          body:
            "Depth 2 is new: `2 == len([1, 3]) = 2` - append 4: `[1, 3, 4]`. Node 4 has no children, so this frame returns immediately.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "new depth?", left: "2", op: "==", right: "2", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 2)", args: "depth = 2", state: "returning" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3, 4]", state: "found" }] },
          ],
        },
        {
          title: "Backtrack, then go left",
          body:
            "After the right subtree is exhausted, every left call is made: `dfs(3, 1)` tries its missing left child, then the root calls `dfs(2, 1)`.\n\nEach left call now arrives at a depth that already has a closer-to-the-right entry.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "muted" },
                { label: "4", parent: 2, side: "R" },
              ],
              caption: "left children are visited last",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[1, 3, 4]" }] },
          ],
        },
        {
          title: "dfs(2, 1): 1 == 3 is False → skip",
          body:
            "`depth = 1` but `len(result) = 3` - level 1 was already claimed by 3, so 2 is **not** appended. Its right child 5 does the same: `dfs(5, 2)` finds `2 == 3` false - 4 already owns level 2.\n\nBoth nodes are hidden from the right side.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "4", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "node 2", left: "1", op: "==", right: "3", result: "False" },
            { kind: "calc", label: "node 5", left: "2", op: "==", right: "3", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 2)", args: "depth = 2", state: "returning" },
                { name: "dfs(2, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 3, 4]",
          body:
            "All calls finish and `dfs(root, 0)` returns the collected list. The right-first order guaranteed that every depth was claimed by its rightmost node - O(n) time and only O(h) stack space, better than BFS when the tree is wide.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 3, 4]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
