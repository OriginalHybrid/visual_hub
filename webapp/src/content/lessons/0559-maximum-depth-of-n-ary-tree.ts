import type { Lesson } from "../../lib/types";

export const maximumDepthNAryTree: Lesson = {
  question: 559,
  statement:
    "Given the `root` of an n-ary tree, return its maximum depth - the number of nodes on the longest path from the root down to a leaf. Every node stores its children in `node.children`, so a node can have any number of them, and an empty tree has depth `0`.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "3",
    explanation:
      "A `null` ends one node's children list: 1's children are 3, 2, 4 and 3's children are 5, 6. The longest path is 1 → 3 → 5, which has 3 nodes.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Recursion"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "A node is one deeper than its deepest child - recursion posts the numbers back up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def max_depth(node):",
        "    if node is empty:",
        "        return 0",
        "    best = 0",
        "    for child in node.children:",
        "        best = max(best, max_depth(child))",
        "    return 1 + best",
      ],
      code: `def max_depth(root):
    if not root:
        return 0
    depth = 0
    for child in root.children:
        depth = max(depth, max_depth(child))
    return 1 + depth`,
      steps: [
        {
          title: "Depth rule: 1 + deepest child",
          body:
            "An empty tree has depth 0; any other node sits one level above its subtrees, so its depth is `1 + max(depth of each child)`. Call `max_depth(1)`.\n\nThe serialization `[1,∅,3,2,4,∅,5,6]` reads level by level - `∅` closes one node's children list - so 1's children are 3, 2, 4 and 3's children are 5, 6.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
              caption: "level order with ∅ ending each children list",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "max_depth(1)", args: "depth = ?", state: "active" }],
            },
            { kind: "vars", items: [{ name: "depth", value: "0" }] },
          ],
        },
        {
          title: "1 is not empty → first child 3",
          body:
            "`not root` is False, so the base case is skipped and `depth` starts at 0. The loop takes the first child, 3, and calls `max_depth(3)`. The parent frame stays below, waiting for a number to come back.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(3)", args: "depth = ?", state: "active" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 is not empty → first child 5",
          body:
            "One level down the same pattern: 3's children are 5 and 6, so the first call is `max_depth(5)`, with `depth = 0` inside 3's frame.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(5)", args: "depth = ?", state: "active" },
                { name: "max_depth(3)", args: "depth = 0", state: "waiting" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 has no children → return 1",
          body:
            "5's children list is empty, so the loop body never runs and `depth` stays 0. Compute the return value before popping: `1 + 0 = 1`.\n\nThe frame pops and hands 1 to 3 as the depth of subtree 5.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "found" },
            },
            { kind: "calc", label: "max_depth(5)", left: "1", op: "+", right: "0", result: "1", verdict: "match", verdictText: "a leaf has depth 1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(5)", args: "returns 1", state: "returning" },
                { name: "max_depth(3)", args: "depth = 0", state: "waiting" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in 3: max(0, 1) = 1 → next child 6",
          body:
            "The first child's depth is folded in: `depth = max(0, 1) = 1`. The loop is not finished - 3 has a second child, 6 - so descend again.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "visited", 7: "active" },
            },
            { kind: "calc", left: "max(0, 1)", op: "=", right: "depth", result: "1", verdict: "match", verdictText: "still 3's turn: child 6 next" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(6)", args: "depth = ?", state: "active" },
                { name: "max_depth(3)", args: "depth = 1", state: "waiting" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 has no children → return 1",
          body:
            "6 is a leaf as well: the loop is empty, so `1 + 0 = 1` is returned to 3.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "max_depth(6)", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(6)", args: "returns 1", state: "returning" },
                { name: "max_depth(3)", args: "depth = 1", state: "waiting" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 folds in 6: max(1, 1) = 1",
          body:
            "3 has now seen both children. Fold the second one in: `depth = max(1, 1) = 1` - 6 is exactly as deep as 5, so the best stays 1.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "max(1, 1)", op: "=", right: "depth", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "children of 3", value: "5 → 1 · 6 → 1" },
                { name: "depth", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 returns 1 + 1 = 2",
          body:
            "Add the node itself: `1 + 1 = 2`. The subtree rooted at 3 is two levels tall (3 → 5). The 2 is handed back to the root, which folds it in with `max(depth, 2)`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "max_depth(3)", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "subtree 3 has depth 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "max_depth(3)", args: "returns 2", state: "returning" },
                { name: "max_depth(1)", args: "depth = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root folds in: max(0, 2) = 2",
          body:
            "Back at the root, the first child's depth is 2: `depth = max(0, 2) = 2`. Next child: `max_depth(2)`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "found", 3: "active" },
            },
            { kind: "calc", left: "max(0, 2)", op: "=", right: "depth", result: "2" },
          ],
        },
        {
          title: "2 and 4 are leaves → each 1",
          body:
            "`max_depth(2)` and `max_depth(4)` each have an empty children list, so each returns `1 + 0 = 1`. Folding them in: `max(2, 1) = 2` twice - the maximum never moves.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "max(2, 1)", value: "2" },
                { name: "max(2, 1)", value: "2" },
                { name: "depth", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1 + 2 = 3",
          body:
            "Finally the root adds itself: `1 + 2 = 3`. Every node was visited once - O(n) time - and the stack is only as deep as the tree, O(h) space.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "max_depth(1)", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "maximum depth" },
            { kind: "answer", label: "return", value: "3", sub: "1 → 3 → 5 (or 6)" },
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
        "if root is empty: return 0",
        "queue = deque([root]); depth = 0",
        "while queue:",
        "    depth += 1",
        "    for _ in range(len(queue)):",
        "        node = queue.popleft()",
        "        queue.extend(node.children)",
        "return depth",
      ],
      code: `from collections import deque
def max_depth(root):
    if not root:
        return 0
    queue = deque([root])
    depth = 0
    while queue:
        depth += 1
        for _ in range(len(queue)):
            node = queue.popleft()
            queue.extend(node.children)
    return depth`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "BFS flips the question: instead of measuring paths, count levels. The queue always holds exactly one level of the tree, so every finished round is one more unit of depth.\n\nStart with `queue = [1]` and `depth = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "depth", value: "0" }] },
          ],
        },
        {
          title: "Level 1: depth 0 + 1 = 1",
          body:
            "Before touching a node, increment `depth` - we are about to process level 1. Then freeze the level size: `len(queue) = 1`, so this round handles exactly one node. Children pushed later wait for the next round.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "queue", entries: [{ key: "q[0]", value: "1", state: "active" }] },
            { kind: "calc", label: "depth += 1", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "now on level 1" },
            { kind: "vars", items: [{ name: "level size", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pop 1 → enqueue 3, 2, 4",
          body:
            "Take the front node 1 out and extend the queue with its children. The queue now holds `[3, 2, 4]` - exactly the nodes of level 2, in left-to-right order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "compare", 3: "compare", 4: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3", state: "new" },
                { key: "q[1]", value: "2", state: "new" },
                { key: "q[2]", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 2: depth 1 + 1 = 2",
          body:
            "The queue is not empty, so a second level exists: `depth` becomes 2 and `len(queue) = 3` freezes `[3, 2, 4]` for this round.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "q[0]", value: "3", state: "active" },
                { key: "q[1]", value: "2" },
                { key: "q[2]", value: "4" },
              ],
            },
            { kind: "calc", label: "depth += 1", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "now on level 2" },
            { kind: "vars", items: [{ name: "level size", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Pop 3 → enqueue 5, 6",
          body:
            "First of three pops: 3 leaves the queue and its children 5, 6 join the back → `[2, 4, 5, 6]`. Notice 5 and 6 queue **behind** 2 and 4: BFS is first-in first-out, so the current level is finished before the next begins.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 2: "visited", 6: "compare", 7: "compare" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2" },
                { key: "q[1]", value: "4" },
                { key: "q[2]", value: "5", state: "new" },
                { key: "q[3]", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 and 4 → no children",
          body:
            "Both are leaves, so two more pops only shrink the queue: `[5, 6]`. The level-2 round is complete - those two nodes are the whole level 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "5" },
                { key: "q[1]", value: "6" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "2, 4" },
                { name: "pushed", value: "nothing", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Level 3: depth 2 + 1 = 3",
          body:
            "One more non-empty queue: `depth` becomes 3 and `len(queue) = 2` freezes `[5, 6]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "q[0]", value: "5", state: "active" },
                { key: "q[1]", value: "6" },
              ],
            },
            { kind: "calc", label: "depth += 1", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "now on level 3" },
            { kind: "vars", items: [{ name: "level size", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop 5 and 6 → queue empty → return 3",
          body:
            "Both leaves are removed and nothing is pushed. The queue is empty, the `while` loop stops, and the number of rounds - one per level - is the answer: `3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 6: "found", 7: "found" },
            },
            { kind: "hash", label: "queue", entries: [], emptyHint: "empty" },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(w) space" },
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
        "if root is empty: return 0",
        "best = 0",
        "stack = [(root, 1)]              # (node, its depth)",
        "while stack:",
        "    node, depth = stack.pop()",
        "    best = max(best, depth)",
        "    for child in node.children:",
        "        stack.append((child, depth + 1))",
        "return best",
      ],
      code: `def max_depth(root):
    if not root:
        return 0
    best = 0
    stack = [(root, 1)]
    while stack:
        node, depth = stack.pop()
        best = max(best, depth)
        for child in node.children:
            stack.append((child, depth + 1))
    return best`,
      steps: [
        {
          title: "Stack holds (node, depth) pairs",
          body:
            "The recursion can be simulated with an explicit stack. Each entry carries the node **and** the depth it was reached at, so no return values are needed - just keep the largest depth ever seen.\n\nStart with `(1, 1)` and `best = 0`. The deepest node is guaranteed to appear on the stack with its true depth, so remembering the maximum is enough.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(1, 1)" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pop (1, 1): best = max(0, 1) = 1",
          body:
            "Pop the only entry and unpack it: `node = 1`, `depth = 1`. Compute `max(0, 1) = 1` and store it in `best`.\n\nThe stack is empty for a moment; the children are pushed next.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1, 1)" },
                { name: "depth", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push children at depth 1 + 1 = 2",
          body:
            "Every child of 1 sits one level lower: `1 + 1 = 2`. Children are pushed in order 3, 2, 4, so 4 ends up on top of the stack and is explored first.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 2)" }, { value: "(2, 2)" }, { value: "(4, 2)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "child depth", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (4, 2): best = max(1, 2) = 2",
          body:
            "4 was reached at depth 2, deeper than the current best: `max(1, 2) = 2`. `best` grows, and 4 has no children so nothing is pushed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3, 2)" }, { value: "(2, 2)" }], topLabel: "top" },
            { kind: "calc", left: "max(1, 2)", op: "=", right: "best", result: "2", verdict: "match" },
          ],
        },
        {
          title: "Pop (2, 2): best = max(2, 2) = 2",
          body:
            "2 is also at depth 2 - a tie changes nothing, `best` only grows. Another leaf, so the stack just shrinks.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3, 2)" }], topLabel: "top" },
            { kind: "calc", left: "max(2, 2)", op: "=", right: "best", result: "2" },
          ],
        },
        {
          title: "Pop (3, 2): best stays 2",
          body:
            "The last depth-2 node: `max(2, 2) = 2`. Its children 5 and 6 are still unexplored - the next step pushes them at depth `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "max(2, 2)", op: "=", right: "best", result: "2" },
            { kind: "vars", items: [{ name: "children of 3", value: "5, 6", state: "new" }] },
          ],
        },
        {
          title: "Push 5 and 6 at depth 2 + 1 = 3",
          body:
            "Compute the child depth first: `2 + 1 = 3`. Both children go on the stack - 6 on top, because it is pushed last.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "child depth", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(5, 3)" }, { value: "(6, 3)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (6, 3): best = max(2, 3) = 3",
          body:
            "6 carries depth 3, the deepest entry so far: `max(2, 3) = 3`. No children, so the stack is down to `(5, 3)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(5, 3)" }], topLabel: "top" },
            { kind: "calc", left: "max(2, 3)", op: "=", right: "best", result: "3", verdict: "match" },
          ],
        },
        {
          title: "Pop (5, 3): max(3, 3) = 3 → return 3",
          body:
            "The last entry ties with `best`: `max(3, 3) = 3`. The stack is empty, the `while` loop ends, and `best` is returned.\n\nEach node was pushed and popped once - O(n) time - and the stack never held more than one root-to-leaf path, O(h) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space · no recursion limit" },
          ],
        },
      ],
    },
  ],
};
