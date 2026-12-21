import type { Lesson } from "../../lib/types";

export const minimumDepth: Lesson = {
  question: 111,
  statement:
    "Given the `root` of a binary tree, return its minimum depth: the number of nodes on the shortest path from the root down to the nearest leaf. A leaf is a node with no children, and an empty tree has depth 0.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "2",
    explanation:
      "The shortest root-to-leaf path is 3 → 9, which has 2 nodes. The other leaves are deeper: 3 → 20 → 15 and 3 → 20 → 7 have 3 nodes.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "every-path",
      name: "Every path on a stack",
      tagline: "Enumerate all root-to-leaf paths, keep the shortest - no pruning at all.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = ∞; stack = [(root, 1)]",
        "while stack:",
        "    node, depth = stack.pop()",
        "    if node is a leaf:",
        "        best = min(best, depth)",
        "        continue",
        "    push each existing child with depth + 1",
        "return best",
      ],
      code: `def min_depth(root):
    if root is None:
        return 0
    best = float('inf')
    stack = [(root, 1)]
    while stack:
        node, depth = stack.pop()
        if node.left is None and node.right is None:
            best = min(best, depth)
            continue
        if node.left:
            stack.append((node.left, depth + 1))
        if node.right:
            stack.append((node.right, depth + 1))
    return best`,
      steps: [
        {
          title: "Walk every root-to-leaf path",
          body:
            "The literal version: no clever pruning, just enumerate **all** paths from the root to a leaf and keep the shortest. `best` starts at infinity.\n\nThe stack holds `(node, depth)` pairs; depth counts the nodes on the path so far.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            { kind: "stack", label: "stack", items: [{ value: "(3, 1)", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Pop (3, 1): is 3 a leaf?",
          body:
            "`node.left is None` is False (9 exists) and `node.right is None` is False (20 exists). The leaf test is False, so 3 is an internal node - its children must be explored.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "depth", value: "1" },
              ],
            },
            { kind: "calc", left: "False", op: "and", right: "False", result: "False", verdictText: "not a leaf" },
          ],
        },
        {
          title: "Push (9, 2) and (20, 2)",
          body:
            "Each existing child is pushed with `depth + 1 = 2` - left first, right second. A stack is LIFO, so **20 will pop next**.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "pushed 1st", index: 1 }, { name: "pushed 2nd", index: 2, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(20, 2)", state: "active" }, { value: "(9, 2)" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (20, 2): not a leaf",
          body:
            "20 has children 15 and 7, so the leaf test is False again and both are pushed at depth 3.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "compare", 6: "compare" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(9, 2)" }], topLabel: "top" },
            { kind: "calc", left: "False", op: "and", right: "False", result: "False", verdictText: "not a leaf" },
          ],
        },
        {
          title: "Push (15, 3) and (7, 3)",
          body:
            "Right child pushed last, so `(7, 3)` is on top. Depth 3 means “three nodes from the root”.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "compare", 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(7, 3)", state: "active" }, { value: "(15, 3)" }, { value: "(9, 2)" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (7, 3): a leaf → best = 3",
          body:
            "Both children are None, so this is a complete root-to-leaf path of length 3. `best = min(∞, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(15, 3)" }, { value: "(9, 2)" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Pop (15, 3): best stays 3",
          body: "Another leaf at depth 3: `min(3, 3) = 3`. No improvement.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "found", 5: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(9, 2)" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "min", right: "3", result: "3" },
          ],
        },
        {
          title: "Pop (9, 2): best = 2",
          body:
            "9 is a leaf at depth 2 - shorter than every path explored so far. `best = min(3, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "found", 5: "found", 1: "found" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "calc", left: "3", op: "min", right: "2", result: "2", verdict: "match", verdictText: "new shortest" },
          ],
        },
        {
          title: "Stack empty → return 2",
          body:
            "All paths were enumerated and the shortest was 2: the path `3 → 9`. Correct - but we also walked 7 and 15 even though a shorter path already existed.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "path 3 → 9" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "If both children exist take the min of their depths; if only one exists, follow it - never count the empty side.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return 0",
        "if root.left and root.right:",
        "    return min(depth(left), depth(right)) + 1",
        "else:                     # at most one child",
        "    return max(depth(left), depth(right)) + 1",
      ],
      code: `def min_depth(root):
    if root is None:
        return 0
    if root.left and root.right:
        return min(min_depth(root.left), min_depth(root.right)) + 1
    else:
        return max(min_depth(root.left), min_depth(root.right)) + 1`,
      steps: [
        {
          title: "Root 3 has two children",
          body:
            "`min_depth` splits on the shape of the node: with **both** children the shortest path may go either way, so take the min. The condition `root.left and root.right` is `True and True` → True.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "min_depth(3)", state: "active" }] },
            { kind: "calc", left: "True", op: "and", right: "True", result: "True", verdictText: "take the min branch" },
          ],
        },
        {
          title: "Left first: min_depth(9)",
          body:
            "Evaluate the left call. 9 has no children: `9.left and 9.right` is `False and False` → False, so the else branch handles it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active", 3: "out", 4: "out" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(9)", state: "active" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "False", op: "and", right: "False", result: "False", verdictText: "single-sided → else" },
          ],
        },
        {
          title: "9: max(0, 0) + 1 = 1",
          body:
            "With no children, both recursive calls return 0 and `max(0, 0) + 1 = 1`.\n\nWhy `max`? An empty child is not a path. For `root = [1, 2]`, `min(1, 0) + 1 = 1` would wrongly call the root a leaf - `max(1, 0) + 1 = 2` is the true answer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(9)", args: "returns 1", state: "returning" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Right: min_depth(20)",
          body:
            "Back in the root frame, evaluate the right call. 20 has both children, so again `True and True` → take the min branch.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(20)", state: "active" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "True", op: "and", right: "True", result: "True", verdictText: "take the min branch" },
          ],
        },
        {
          title: "15 is a leaf → 1",
          body: "Descend left: 15 has no children, so the else branch returns `max(0, 0) + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(15)", args: "returns 1", state: "returning" },
                { name: "min_depth(20)", state: "waiting" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "7 is a leaf → 1",
          body: "Same for 7 - another 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(7)", args: "returns 1", state: "returning" },
                { name: "min_depth(20)", state: "waiting" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "20: min(1, 1) + 1 = 2",
          body: "Both children have depth 1, so 20's minimum depth is `min(1, 1) + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "min_depth(20)", args: "returns 2", state: "returning" },
                { name: "min_depth(3)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "min(1, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Root: min(1, 2) + 1 = 2",
          body:
            "The root now has both results: left = 1 (through 9) and right = 2 (through 20). The shortest is `min(1, 2) + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "found", 2: "visited" },
            },
            { kind: "calc", left: "min(1, 2)", op: "+", right: "1", result: "2", verdict: "match", verdictText: "shortest is through 9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "min_depth(3)", args: "returns 2", state: "returning" }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The answer counts nodes on `3 → 9`, not edges: 2. Every node was visited once - O(n) time with O(h) stack space.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "path 3 → 9" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS level order",
      tagline: "Explore level by level; the first leaf that leaves the queue is guaranteed to be the closest one.",
      time: "O(n) worst case",
      space: "O(width)",
      pseudocode: [
        "queue = deque([(root, 1)])",
        "while queue:",
        "    node, depth = queue.popleft()",
        "    if node is a leaf:",
        "        return depth          # first leaf is the closest",
        "    enqueue existing children at depth + 1",
        "return 0                      # empty tree",
      ],
      code: `from collections import deque

def min_depth(root):
    if root is None:
        return 0
    queue = deque([(root, 1)])
    while queue:
        node, depth = queue.popleft()
        if node.left is None and node.right is None:
            return depth
        if node.left:
            queue.append((node.left, depth + 1))
        if node.right:
            queue.append((node.right, depth + 1))
    return 0`,
      steps: [
        {
          title: "Closest leaf first",
          body:
            "BFS visits nodes level by level, so the **first leaf it pops** is automatically the closest one - the rest never needs exploring. `root` is not None, so the guard is skipped and the queue starts with `(3, 1)`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "array",
              label: "queue",
              values: ["(3, 1)"],
              pointers: [{ name: "front", index: 0 }],
              caption: "FIFO: popleft takes the oldest entry",
            },
          ],
        },
        {
          title: "Pop (3, 1): leaf test False",
          body:
            "`popleft()` removes the oldest entry. 3 has children 9 and 20, so `node.left is None and node.right is None` is `False and False` → False.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            { kind: "calc", left: "False", op: "and", right: "False", result: "False", verdictText: "not a leaf" },
          ],
        },
        {
          title: "Enqueue (9, 2), (20, 2)",
          body:
            "Existing children join the back of the queue at `depth + 1 = 2`. FIFO order keeps every depth-2 node ahead of any depth-3 node - that is the whole guarantee.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "compare", 2: "compare" },
            },
            {
              kind: "array",
              label: "queue",
              values: ["(9, 2)", "(20, 2)"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop (9, 2): leaf test True",
          body:
            "9 has no children: `True and True` → True. It is the first leaf reached, and it sits at depth 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            { kind: "array", label: "queue", values: ["(20, 2)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", left: "True", op: "and", right: "True", result: "True", verdict: "match", verdictText: "leaf at depth 2" },
          ],
        },
        {
          title: "First leaf → return 2",
          body:
            "Every remaining node in the queue is at depth ≥ 2, so no shorter path can exist. Return the depth immediately: 2.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queue (left over)",
              values: ["(20, 2)"],
              states: { 0: "muted" },
              caption: "never popped",
            },
            { kind: "answer", label: "return", value: "2", sub: "path 3 → 9" },
          ],
        },
        {
          title: "Why BFS wins here",
          body:
            "The DFS approaches visited 20, 15 and 7 before ever reaching 9; BFS touched only 3 and 9.\n\nWorst case is still O(n) - a tree that is one long chain - and the queue holds a whole level, O(width).",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "When to prefer BFS",
            text: "Minimum depth is a shortest-path question. BFS answers shortest paths level by level, so it stops as soon as the answer is certain.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "muted", 5: "muted", 6: "muted" },
              caption: "the right subtree was never touched",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) worst case · O(width) space" },
          ],
        },
      ],
    },
  ],
};
