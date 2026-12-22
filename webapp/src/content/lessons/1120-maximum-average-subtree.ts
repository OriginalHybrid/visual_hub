import type { Lesson } from "../../lib/types";

export const maximumAverageSubtree: Lesson = {
  question: 1120,
  statement:
    "Given the `root` of a binary tree, return the maximum average value of any subtree. A subtree is a node together with all of its descendants, and the average of a tree is the sum of its values divided by the number of nodes.",
  example: {
    input: "root = [5, 6, 1]",
    output: "6.0",
    explanation:
      "Node 6 averages 6 / 1 = 6.0, node 1 averages 1.0, and the whole tree averages (5 + 6 + 1) / 3 = 4.0 - the maximum is 6.0.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every node, re-walk its whole subtree to get sum and size, then average.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "def total(node):",
        "    if node is None: return 0, 0",
        "    s1, n1 = total(node.left)",
        "    s2, n2 = total(node.right)",
        "    return s1 + s2 + node.val, n1 + n2 + 1",
        "best, stack = 0.0, [root]",
        "while stack:",
        "    node = stack.pop()",
        "    if node is None: continue",
        "    s, n = total(node)          # re-walk this subtree",
        "    avg = s / n",
        "    best = max(best, avg)",
        "    stack += [node.left, node.right]",
        "return best",
      ],
      code: `def maximum_average_subtree(root):
    best, stack = 0.0, [root]

    def total(node):
        if node is None:
            return 0, 0
        s1, n1 = total(node.left)
        s2, n2 = total(node.right)
        return s1 + s2 + node.val, n1 + n2 + 1

    while stack:
        node = stack.pop()
        if node is None:
            continue
        s, n = total(node)
        avg = s / n
        best = max(best, avg)
        stack += [node.left, node.right]

    return best`,
      steps: [
        {
          title: "Every node roots a subtree",
          body:
            "Each of the 3 nodes here roots exactly one subtree: 5 (the whole tree), 6 and 1. The brute force keeps a stack of nodes and, for each one, re-walks its entire subtree to get its sum and size.\n\nStart with `best = 0.0` and the root pushed on the stack.",
          pseudoLine: 6,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active" },
              caption: "index 0 = 5 (root) · index 1 = 6 (left) · index 2 = 1 (right)",
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0.0" }] },
          ],
        },
        {
          title: "Pop 5 - total(5) walks all 3 nodes",
          body:
            "`total(5)` adds both child subtrees and the node itself: `6 + 1 + 5 = 12`, with `1 + 1 + 1 = 3` nodes counted.\n\nThe count is essential - the average is the sum divided by the number of nodes, not the sum alone.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "frames", label: "total() call", frames: [{ name: "total", args: "node=5", state: "active" }] },
            { kind: "calc", label: "sum", left: "6 + 1", op: "+", right: "5", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "12" },
                { name: "count", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Average at 5: 12 / 3 = 4.0",
          body: "Compute the average before comparing it with anything: `12 / 3 = 4.0`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "12", op: "/", right: "3", result: "4.0" },
            { kind: "vars", items: [{ name: "avg", value: "4.0" }] },
          ],
        },
        {
          title: "best = max(0.0, 4.0) = 4.0",
          body:
            "Now the comparison: 4.0 beats the initial record, so `best` becomes 4.0. Only after that are 5's children pushed for later.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "0.0",
              op: "max",
              right: "4.0",
              result: "4.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "4.0", state: "found" }] },
          ],
        },
        {
          title: "Pop 1 - total(1) = 1",
          body:
            "The stack now holds `[6, 1]`, so 1 pops first (LIFO). It has no children, so its subtree is just itself: `0 + 0 + 1 = 1`, size 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 2: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "6" }], topLabel: "top" },
            { kind: "frames", label: "total() call", frames: [{ name: "total", args: "node=1", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "1" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Average at 1: 1 / 1 = 1.0",
          body: "`1 / 1 = 1.0` - a single-node subtree always averages exactly its value.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 2: "active" },
            },
            { kind: "calc", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "max(4.0, 1.0) = 4.0 - unchanged",
          body: "1.0 is smaller than the record, so `best` stays 4.0.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "4.0",
              op: "max",
              right: "1.0",
              result: "4.0",
              verdict: "too-small",
              verdictText: "1.0 < 4.0 → keep 4.0",
            },
            { kind: "vars", items: [{ name: "best", value: "4.0" }] },
          ],
        },
        {
          title: "Pop 6 - total(6) = 6",
          body:
            "The last node has no children either: `0 + 0 + 6 = 6`, size 1. Notice the wasted work - 5's subtree already contained 6 and 1, yet they are walked again.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            { kind: "frames", label: "total() call", frames: [{ name: "total", args: "node=6", state: "active" }] },
            { kind: "calc", label: "sum", left: "0 + 0", op: "+", right: "6", result: "6" },
          ],
        },
        {
          title: "Average at 6: 6 / 1 = 6.0",
          body: "`6 / 1 = 6.0` - bigger than anything seen so far.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            { kind: "calc", left: "6", op: "/", right: "1", result: "6.0" },
          ],
        },
        {
          title: "max(4.0, 6.0) = 6.0 - new best",
          body: "6.0 wins, so `best` becomes 6.0. The stack is empty and the loop ends.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "visited", 1: "active", 2: "visited" },
            },
            {
              kind: "calc",
              left: "4.0",
              op: "max",
              right: "6.0",
              result: "6.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "6.0", state: "found" }] },
          ],
        },
        {
          title: "Return 6.0",
          body:
            "The best average over all subtrees is 6.0, from the leaf 6. On a skewed tree every node re-walks a long chain, which is why this costs O(n²).",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "answer", label: "return", value: "6.0", sub: "subtree at node 6 · 6 / 1" },
          ],
        },
      ],
    },
    {
      id: "post-order",
      name: "Post-order (sum, count)",
      tagline: "One DFS that returns each subtree's sum and size, so a parent reuses its children's work.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node):",
        "    if node is None: return 0, 0",
        "    s1, n1 = dfs(node.left)",
        "    s2, n2 = dfs(node.right)",
        "    s = s1 + s2 + node.val",
        "    n = n1 + n2 + 1",
        "    avg = s / n",
        "    best = max(best, avg)",
        "    return s, n",
        "dfs(root)",
        "return best",
      ],
      code: `def maximum_average_subtree(root):
    best = 0.0

    def dfs(node):
        nonlocal best
        if node is None:
            return 0, 0
        s1, n1 = dfs(node.left)
        s2, n2 = dfs(node.right)
        s = s1 + s2 + node.val
        n = n1 + n2 + 1
        avg = s / n
        best = max(best, avg)
        return s, n

    dfs(root)
    return best`,
      steps: [
        {
          title: "Children first, then the node",
          body:
            "Post-order DFS solves both child subtrees before touching the node, and each call returns `(sum, count)` for its subtree. The parent then reuses those two numbers instead of walking anything again.\n\nStart at the root 5 with `best = 0.0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active" },
              caption: "index 0 = 5 (root) · index 1 = 6 (left) · index 2 = 1 (right)",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=5", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0.0" }] },
          ],
        },
        {
          title: "Descend into 5.left = 6",
          body:
            "The first line of `dfs(5)` calls `dfs(5.left)`. `5.left` is 6, so a new frame is pushed and 5 waits for its left child's result.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=6", state: "active" },
                { name: "dfs", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 6: no children → sum 6, size 1",
          body:
            "Both `6.left` and `6.right` are `None`, so the base case returns `(0, 0)` twice. Adding the node itself: `s = 0 + 0 + 6 = 6` and `n = 0 + 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=None", state: "returning" },
                { name: "dfs", args: "node=6", state: "waiting" },
                { name: "dfs", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "calc", label: "sum", left: "0 + 0", op: "+", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "Average at 6: 6 / 1 = 6.0",
          body: "Compute the average of this subtree before comparing: `6 / 1 = 6.0`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "6", op: "/", right: "1", result: "6.0" },
            {
              kind: "vars",
              items: [
                { name: "s", value: "6" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = max(0.0, 6.0) = 6.0",
          body: "The first real candidate becomes the record: `best = 6.0`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "calc",
              left: "0.0",
              op: "max",
              right: "6.0",
              result: "6.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "6.0", state: "found" }] },
          ],
        },
        {
          title: "dfs(1): sum 1, size 1",
          body:
            "`dfs(6)` returns `(6, 1)` and 5 stores it as `s1, n1`. Then 5 calls its right child: `dfs(1)`.\n\n1 has no children either, so `s = 0 + 0 + 1 = 1` and `n = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "found", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1", state: "active" },
                { name: "dfs", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "calc", label: "sum", left: "0 + 0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "s1, n1 (from left)", value: "6, 1" }] },
          ],
        },
        {
          title: "Average at 1: 1 / 1 = 1.0",
          body: "`1 / 1 = 1.0`, computed before any comparison.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "found", 2: "active" },
            },
            { kind: "calc", left: "1", op: "/", right: "1", result: "1.0" },
          ],
        },
        {
          title: "max(6.0, 1.0) = 6.0 - unchanged",
          body: "1.0 cannot beat 6.0, so `best` stays 6.0.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "compare", 1: "found", 2: "active" },
            },
            {
              kind: "calc",
              left: "6.0",
              op: "max",
              right: "1.0",
              result: "6.0",
              verdict: "too-small",
              verdictText: "1.0 < 6.0 → keep 6.0",
            },
            { kind: "vars", items: [{ name: "best", value: "6.0" }] },
          ],
        },
        {
          title: "Back at 5: 6 + 1 + 5 = 12, size 3",
          body:
            "Both children returned: `s1 = 6, n1 = 1` and `s2 = 1, n2 = 1`. The root combines them with its own value: `s = 6 + 1 + 5 = 12` and `n = 1 + 1 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active", 1: "found", 2: "found" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=5", state: "active" }] },
            { kind: "calc", label: "sum", left: "6 + 1", op: "+", right: "5", result: "12" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Average at 5: 12 / 3 = 4.0",
          body: "`12 / 3 = 4.0` - the average of the whole tree.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "active", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "12", op: "/", right: "3", result: "4.0" },
          ],
        },
        {
          title: "max(6.0, 4.0) = 6.0 - no change",
          body: "4.0 loses to the record, so `best` stays 6.0. Every node has now been processed once.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "6.0",
              op: "max",
              right: "4.0",
              result: "6.0",
              verdict: "too-small",
              verdictText: "4.0 < 6.0 → keep 6.0",
            },
            { kind: "vars", items: [{ name: "best", value: "6.0", state: "found" }] },
          ],
        },
        {
          title: "Return 6.0",
          body:
            "Each node is visited exactly once and its sum/count is reused by its parent - O(n) time, with O(h) recursion space.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 6, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "6.0", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
