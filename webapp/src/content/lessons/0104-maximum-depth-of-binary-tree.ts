import type { Lesson } from "../../lib/types";

export const maximumDepth: Lesson = {
  question: 104,
  statement:
    "Given the `root` of a binary tree, return its maximum depth - the number of nodes on the longest path from the root down to a leaf. An empty tree has depth `0`.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "3",
    explanation: "The longest paths are 3 → 20 → 15 and 3 → 20 → 7, each with 3 nodes.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "A node is one deeper than its deeper subtree - recursion posts the numbers back up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def depth(node):",
        "    if node is None:",
        "        return 0",
        "    left = depth(node.left)",
        "    right = depth(node.right)",
        "    return max(left, right) + 1",
      ],
      code: `def max_depth(root):
    if root is None:
        return 0
    left = max_depth(root.left)
    right = max_depth(root.right)
    return max(left, right) + 1`,
      steps: [
        {
          title: "Depth is defined recursively",
          body:
            "An empty tree has depth `0`. Any other node sits one level above its subtrees, so its depth is `max(depth(left), depth(right)) + 1`.\n\nCall `depth(3)` on the root. It cannot answer yet - it must ask both children first, starting with the left one.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "depth(3)", args: "left=? · right=?", state: "active" }],
            },
            { kind: "vars", items: [{ name: "rule", value: "1 + max(left, right)" }] },
          ],
        },
        {
          title: "Descend left: depth(9)",
          body:
            "`3` is not `None`, so line 4 calls `depth(9)`. The new frame goes on top; the parent stays below, waiting for a number to come back.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(9)", args: "left=? · right=?", state: "active" },
                { name: "depth(3)", args: "left=? · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "9 has no children → 0 and 0",
          body:
            "Both children of `9` are missing. Each call `depth(None)` hits the base case and returns `0`, filling the `left` and `right` slots of the frame.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(9)", args: "left=0 · right=0", state: "active" },
                { name: "depth(3)", args: "left=? · right=?", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0", state: "new" },
                { name: "right", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9 returns max(0, 0) + 1 = 1",
          body:
            "A leaf still counts itself: `max(0, 0) + 1 = 1`. The frame pops and hands `1` to the `left` slot of `depth(3)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "depth(9)",
              left: "max(0, 0)",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "a leaf has depth 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(9)", args: "returns 1", state: "returning" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 3: now the right side",
          body:
            "The pop delivered `left = 1`. Line 5 now asks the right child: `depth(20)`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(20)", args: "left=? · right=?", state: "active" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }] },
          ],
        },
        {
          title: "Descend to 15",
          body:
            "`20` is not `None` either, so its left child is visited first: `depth(15)`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(15)", args: "left=? · right=?", state: "active" },
                { name: "depth(20)", args: "left=? · right=?", state: "waiting" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "15 is a leaf → returns 1",
          body:
            "Both children of `15` are `None`, so `max(0, 0) + 1 = 1`. The `1` fills `left` of `depth(20)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "depth(15)",
              left: "max(0, 0)",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(15)", args: "returns 1", state: "returning" },
                { name: "depth(20)", args: "left=1 · right=?", state: "waiting" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend to 7",
          body:
            "Now the right child of `20`: `depth(7)`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(7)", args: "left=? · right=?", state: "active" },
                { name: "depth(20)", args: "left=1 · right=?", state: "waiting" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7 is a leaf → returns 1",
          body:
            "Again both children are `None`: `max(0, 0) + 1 = 1`. Now `depth(20)` holds both numbers.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "depth(7)",
              left: "max(0, 0)",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(7)", args: "returns 1", state: "returning" },
                { name: "depth(20)", args: "left=1 · right=1", state: "waiting" },
                { name: "depth(3)", args: "left=1 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "20 returns max(1, 1) + 1 = 2",
          body:
            "The deeper subtree of `20` has depth 1; adding the node itself gives 2. That `2` fills `right` of `depth(3)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "depth(20)",
              left: "max(1, 1)",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "depth(20)", args: "returns 2", state: "returning" },
                { name: "depth(3)", args: "left=1 · right=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root returns max(1, 2) + 1 = 3",
          body:
            "Finally the root compares its subtrees: the left one is 1 high, the right one is 2. `max(1, 2) + 1 = 3` - the longest path has 3 nodes.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found", tag: "3" },
                { label: "9", parent: 0, side: "L", state: "found", tag: "1" },
                { label: "20", parent: 0, side: "R", state: "found", tag: "2" },
                { label: "15", parent: 2, side: "L", state: "found", tag: "1" },
                { label: "7", parent: 2, side: "R", state: "found", tag: "1" },
              ],
              caption: "tag = depth of each subtree",
            },
            {
              kind: "calc",
              label: "depth(3)",
              left: "max(1, 2)",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "maximum depth",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "depth(3)", args: "returns 3", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "3 → 20 → 15 (or 7)" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS level count",
      tagline: "Walk the tree level by level and count how many rounds the queue survives.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "if root is None: return 0",
        "queue = deque([root]); depth = 0",
        "while queue:",
        "    depth += 1                  # one whole level per round",
        "    level_size = len(queue)     # freeze it before pushing children",
        "    repeat level_size times:",
        "        node = queue.popleft()",
        "        if node.left:  queue.append(node.left)",
        "        if node.right: queue.append(node.right)",
        "return depth",
      ],
      code: `from collections import deque
def max_depth(root):
    if root is None:
        return 0
    queue = deque([root])
    depth = 0
    while queue:
        depth += 1
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return depth`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "BFS flips the question: instead of measuring paths, count levels. The queue always holds exactly one level of the tree, so every finished round is one more unit of depth.\n\nStart with `queue = [3]` and `depth = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: [3], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "depth", value: "0" }] },
          ],
        },
        {
          title: "Level 1 begins: depth 0 + 1 = 1",
          body:
            "Before touching a node, increment `depth` - we are about to process level 1. Then freeze the level size: `len(queue) = 1`, so this round handles exactly one node. Children pushed later will wait for the next round.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: [3], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "calc",
              label: "depth += 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "now on level 1",
            },
            { kind: "vars", items: [{ name: "level_size", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pop 3, push 9 and 20",
          body:
            "Take the front node `3` out and enqueue both children. The queue now holds `[9, 20]` - exactly the nodes of level 2, in left-to-right order.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: [9, 20], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "3" },
                { name: "pushed", value: "9, 20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 2 begins: depth 1 + 1 = 2",
          body:
            "The queue is non-empty, so a second level exists: `depth` becomes 2 and `level_size = 2` freezes the two nodes `[9, 20]` for this round.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: [9, 20], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "calc",
              label: "depth += 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "now on level 2",
            },
            { kind: "vars", items: [{ name: "level_size", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop 9: a leaf",
          body:
            "`9` has no children, so nothing is enqueued. One node of this level is done; `20` is still waiting at the front.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: [20], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "9" },
                { name: "pushed", value: "nothing", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 20: push 15 and 7",
          body:
            "`20` has two children, so both join the back of the queue. The level-2 round is now complete: `[15, 7]` is the whole level 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "list", label: "queue", nodes: [15, 7], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "20" },
                { name: "pushed", value: "15, 7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 3 begins: depth 2 + 1 = 3",
          body:
            "One more non-empty queue: `depth` becomes 3 and `level_size = 2` freezes `[15, 7]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "list", label: "queue", nodes: [15, 7], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "calc",
              label: "depth += 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "now on level 3",
            },
            { kind: "vars", items: [{ name: "level_size", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop 15 and 7: leaves",
          body:
            "Both remaining nodes are leaves - no children are pushed. The queue is empty, so the `while` loop is about to stop.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "list", label: "queue", nodes: [] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "15, 7" },
                { name: "queue", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → return 3",
          body:
            "The loop ran exactly three rounds and each round was one level, so the maximum depth is `3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "list", label: "queue", nodes: [] },
            { kind: "answer", label: "return", value: "3", sub: "three levels · O(n) time · O(w) space" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative DFS",
      tagline: "Carry each node's depth on an explicit stack - no recursion limit, same walk.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return 0",
        "best = 0",
        "stack = [(root, 1)]              # (node, its depth)",
        "while stack:",
        "    node, depth = stack.pop()",
        "    best = max(best, depth)",
        "    if node.left:  stack.append((node.left, depth + 1))",
        "    if node.right: stack.append((node.right, depth + 1))",
        "return best",
      ],
      code: `def max_depth(root):
    if root is None:
        return 0
    best = 0
    stack = [(root, 1)]
    while stack:
        node, depth = stack.pop()
        best = max(best, depth)
        if node.left:
            stack.append((node.left, depth + 1))
        if node.right:
            stack.append((node.right, depth + 1))
    return best`,
      steps: [
        {
          title: "Stack holds (node, depth) pairs",
          body:
            "The recursion can be simulated with an explicit stack. Each entry carries the node **and** the depth it was reached at, so no return values are needed - just keep the largest depth ever seen.\n\nStart with `(3, 1)` and `best = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 1)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pop (3, 1): best = max(0, 1) = 1",
          body:
            "Pop the only entry. Its depth is 1, and `max(0, 1) = 1`, so `best` becomes 1. The stack is empty for now - the children are pushed next.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(3, 1)" },
                { name: "depth", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push children at depth 1 + 1 = 2",
          body:
            "Both children of `3` sit one level lower: `1 + 1 = 2`. Left is pushed first, right second - so `(20, 2)` ends up on top and is explored next.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(9, 2)" }, { value: "(20, 2)" }],
              topLabel: "top",
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (20, 2): best = max(1, 2) = 2",
          body:
            "`20` was reached at depth 2, deeper than the current best: `max(1, 2) = 2`. `best` updates, and `(9, 2)` is still waiting below.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(9, 2)" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(20, 2)" },
                { name: "depth", value: "2" },
                { name: "best", value: "max(1, 2) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push 15 and 7 at depth 2 + 1 = 3",
          body:
            "`20` has two children, so both go on the stack at depth `2 + 1 = 3`. `(7, 3)` lands on top.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(9, 2)" }, { value: "(15, 3)" }, { value: "(7, 3)" }],
              topLabel: "top",
            },
            { kind: "calc", label: "child depth", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Pop (7, 3): best = max(2, 3) = 3",
          body:
            "`7` is a leaf reached at depth 3: `max(2, 3) = 3`. Nothing is pushed, so the stack shrinks.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(9, 2)" }, { value: "(15, 3)" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(7, 3)" },
                { name: "best", value: "max(2, 3) = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (15, 3): best stays 3",
          body:
            "`15` is also at depth 3: `max(3, 3) = 3`. A tie changes nothing - `best` only grows.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(9, 2)" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(15, 3)" },
                { name: "best", value: "max(3, 3) = 3" },
              ],
            },
          ],
        },
        {
          title: "Pop (9, 2): best stays 3",
          body:
            "The last entry is shallower than `best`: `max(3, 2) = 3`. The stack is now empty, so the `while` loop ends.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(9, 2)" },
                { name: "best", value: "max(3, 2) = 3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every node was pushed once and popped once, and `best` recorded the deepest one. Return `3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found", tag: "1" },
                { label: "9", parent: 0, side: "L", state: "found", tag: "2" },
                { label: "20", parent: 0, side: "R", state: "found", tag: "2" },
                { label: "15", parent: 2, side: "L", state: "found", tag: "3" },
                { label: "7", parent: 2, side: "R", state: "found", tag: "3" },
              ],
              caption: "tag = depth each node was reached at",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
