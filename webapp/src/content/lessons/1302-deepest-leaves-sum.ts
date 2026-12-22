import type { Lesson } from "../../lib/types";

export const deepestLeavesSum: Lesson = {
  question: 1302,
  statement:
    "Given the `root` of a binary tree, return the sum of the values of its deepest leaves - the nodes at the maximum depth, which by definition have no children.",
  example: {
    input: "root = [1, 2, 3, 4, 5, null, 6, 7, null, null, null, null, 8]",
    output: "15",
    explanation: "The deepest level holds the leaves 7 and 8: 7 + 8 = 15.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "sums-per-depth",
      name: "Sums per depth",
      tagline: "Walk once, keep a running sum for every depth, then return the sum of the deepest key.",
      time: "O(n)",
      space: "O(h + d)",
      pseudocode: [
        "sums = {}",
        "dfs(node, depth):",
        "    if node is None: return",
        "    sums[depth] = sums.get(depth, 0) + node.val",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 1)",
        "return sums[max(sums)]",
      ],
      code: `def deepest_leaves_sum(root):
    sums = {}

    def dfs(node, depth):
        if not node:
            return
        sums[depth] = sums.get(depth, 0) + node.val
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 1)
    return sums[max(sums)]`,
      steps: [
        {
          title: "dfs(1, 1): sums[1] = 0 + 1 = 1",
          body:
            "The simplest idea: every node adds its value into a bucket named by its depth. Start at the root - depth 1, bucket empty, so `sums[1] = 0 + 1 = 1`.\n\nThe tree hangs from its root; a missing child simply has no branch.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
              caption: "root 1 · children 2 and 3",
            },
            { kind: "calc", label: "sums[1]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [{ key: "1", value: "1", state: "new" }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 1)", state: "active" }] },
          ],
        },
        {
          title: "dfs(2, 2): sums[2] = 2",
          body:
            "Go left. Node 2 sits at depth 2 - a brand-new bucket, so `sums[2] = 0 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[2]", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(2, 2)", state: "active" }, { name: "dfs(1, 1)", state: "waiting" }],
            },
          ],
        },
        {
          title: "dfs(4, 3): sums[3] = 4",
          body:
            "Left again: node 4 at depth 3 creates the third bucket: `sums[3] = 0 + 4 = 4`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[3]", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "4", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 3)", state: "active" },
                { name: "dfs(2, 2)", state: "waiting" },
                { name: "dfs(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(7, 4): sums[4] = 7",
          body:
            "Node 7 is a leaf at depth 4 - the first node of the deepest level: `sums[4] = 0 + 7 = 7`.\n\nIts children are `∅`, so the recursion turns around and heads back up.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "active" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[4]", left: "0", op: "+", right: "7", result: "7" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "4" },
                { key: "4", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(5, 3): sums[3] = 4 + 5 = 9",
          body:
            "Back up at node 2, descend right: node 5 is at depth 3, whose bucket already holds 4.\n\n`sums[3] = 4 + 5 = 9` - the bucket accumulates every node at that depth.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "visited" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[3]", left: "4", op: "+", right: "5", result: "9" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "9", state: "active" },
                { key: "4", value: "7" },
              ],
            },
          ],
        },
        {
          title: "dfs(3, 2): sums[2] = 2 + 3 = 5",
          body:
            "The left subtree is done; now the root's right child. Node 3 is at depth 2: `sums[2] = 2 + 3 = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[2]", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "5", state: "active" },
                { key: "3", value: "9" },
                { key: "4", value: "7" },
              ],
            },
          ],
        },
        {
          title: "dfs(6, 3): sums[3] = 9 + 6 = 15",
          body:
            "Node 3's left child is `∅`, its right child is 6 at depth 3: `sums[3] = 9 + 6 = 15`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R", state: "active" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "sums[3]", left: "9", op: "+", right: "6", result: "15" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "5" },
                { key: "3", value: "15", state: "active" },
                { key: "4", value: "7" },
              ],
            },
          ],
        },
        {
          title: "dfs(8, 4): sums[4] = 7 + 8 = 15",
          body:
            "The last node, 8, is also at depth 4: `sums[4] = 7 + 8 = 15`.\n\nBoth depth-4 nodes are leaves, so the depth-4 bucket is exactly the deepest leaves' sum.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 3, side: "L", state: "visited" },
                { label: "8", parent: 5, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "sums[4]", left: "7", op: "+", right: "8", result: "15" },
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "5" },
                { key: "3", value: "15" },
                { key: "4", value: "15", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return the deepest bucket: 15",
          body:
            "The traversal is over. The deepest key is `4`, and `sums[4] = 15`, so `sums[max(sums)]` returns 15.\n\nThis padded every depth with a sum - the next approach keeps only one running total.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "sums by depth",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "5", state: "muted" },
                { key: "3", value: "15", state: "muted" },
                { key: "4", value: "15", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "15", sub: "sum of the deepest leaves 7 + 8" },
          ],
        },
      ],
    },
    {
      id: "one-pass-dfs",
      name: "One-pass DFS",
      tagline: "Track the deepest depth seen so far and a running total - reset the total whenever a deeper node appears.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best_depth, total = 0, 0",
        "dfs(node, depth):",
        "    if node is None: return",
        "    if depth > best_depth:",
        "        best_depth, total = depth, node.val",
        "    elif depth == best_depth:",
        "        total += node.val",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 1)",
        "return total",
      ],
      code: `def deepest_leaves_sum(root):
    best_depth, total = 0, 0

    def dfs(node, depth):
        nonlocal best_depth, total
        if not node:
            return
        if depth > best_depth:
            best_depth, total = depth, node.val
        elif depth == best_depth:
            total += node.val
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 1)
    return total`,
      steps: [
        {
          title: "Initialize: best 0, total 0",
          body:
            "No dictionary this time - just two numbers: the deepest depth seen so far and the sum collected at exactly that depth.\n\nDepth starts at 1 for the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1): 1 > 0 → best 1, total 1",
          body:
            "At the root, `depth = 1` beats `best_depth = 0`: this is the first node of a new, deeper level, so the record is replaced by `best_depth = 1, total = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "depth 1", op: ">", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "1", state: "new" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, 2): 2 > 1 → best 2, total 2",
          body:
            "Deeper again: `2 > 1`, so the total is replaced - not added to - with node 2's value: `total = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "depth 2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "2", state: "new" },
                { name: "total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(4, 3): 3 > 2 → best 3, total 4",
          body:
            "Node 4 at depth 3: `3 > 2` → `best_depth = 3`, `total = 4`.\n\nThe earlier total (2) is discarded - only the deepest level counts.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "depth 3", op: ">", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "3", state: "new" },
                { name: "total", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(7, 4): 4 > 3 → best 4, total 7",
          body:
            "The first leaf, node 7 at depth 4: `4 > 3` → `best_depth = 4`, `total = 7`.\n\nFrom here on, only nodes at depth 4 can change `total`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "active" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", left: "depth 4", op: ">", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "4", state: "new" },
                { name: "total", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 5 at depth 3: 3 < 4 → ignored",
          body:
            "Backtracking visits node 5 at depth 3. It is **shallower** than the record, so neither branch of the if runs: `3 > 4` is false and `3 == 4` is false.\n\nThe nodes 3 (depth 2) and 6 (depth 3) visited later are ignored the same way.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L", state: "visited" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "depth 3",
              op: "<",
              right: "best 4",
              result: "True",
              verdict: "too-small",
              verdictText: "shallower level - skip",
            },
          ],
        },
        {
          title: "dfs(8, 4): 4 == 4 → total 7 + 8 = 15",
          body:
            "Node 8 is at depth 4 - exactly the record. The `elif` fires and the value is **added**: `total = 7 + 8 = 15`.\n\nAll earlier depth-4 nodes already contributed, so the total is now the full deepest-level sum.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 3, side: "L", state: "visited" },
                { label: "8", parent: 5, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "7", op: "+", right: "8", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "best_depth", value: "4" },
                { name: "total", value: "15", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "Every node was visited once and only two numbers were carried along: O(n) time, O(h) stack space - no per-depth dictionary.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "15", sub: "deepest leaves 7 + 8" }],
        },
      ],
    },
    {
      id: "bfs-level-order",
      name: "BFS level order",
      tagline: "Sweep the tree row by row; when the queue empties, the last row's sum is the answer.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "q = deque([root])",
        "level_sum = 0",
        "while q:",
        "    level_sum = 0",
        "    for each node currently in q:",
        "        node = q.popleft()",
        "        level_sum += node.val",
        "        push node.left and node.right if present",
        "return level_sum",
      ],
      code: `from collections import deque

def deepest_leaves_sum(root):
    q = deque([root])
    level_sum = 0
    while q:
        level_sum = 0
        for _ in range(len(q)):
            node = q.popleft()
            level_sum += node.val
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return level_sum`,
      steps: [
        {
          title: "Queue the root",
          body:
            "BFS reads the tree one row at a time: at the start of each outer loop the queue holds **exactly one row**. The root alone is row 1.\n\n`level_sum` starts at 0 and will be overwritten for every row.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "level_sum", value: "0" }] },
          ],
        },
        {
          title: "Depth 1: sum 1, queue 2 and 3",
          body:
            "Reset `level_sum = 0`, then pop the only node of row 1: `level_sum = 0 + 1 = 1`. Its children 2 and 3 become row 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "level_sum", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Depth 2: 2 + 3 = 5",
          body:
            "Row 2 has two nodes: `level_sum = 2 + 3 = 5`. Their children 4, 5 and 6 form row 3 - note that `null` children are simply not enqueued.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R", state: "compare" },
                { label: "6", parent: 2, side: "R", state: "compare" },
                { label: "7", parent: 3, side: "L" },
                { label: "8", parent: 5, side: "R" },
              ],
            },
            { kind: "calc", label: "level_sum", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4", state: "new" },
                { key: "q[1]", value: "5", state: "new" },
                { key: "q[2]", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Depth 3: 4 + 5 + 6 = 15",
          body:
            "Row 3 has three nodes: `4 + 5 + 6 = 15`. Only 4 and 6 have children, so row 4 is `[7, 8]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 3, side: "L", state: "compare" },
                { label: "8", parent: 5, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", label: "level_sum", left: "4 + 5", op: "+", right: "6", result: "15" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "7", state: "new" },
                { key: "q[1]", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Depth 4: 7 + 8 = 15, queue empties",
          body:
            "The last row: `7 + 8 = 15`. Neither node has a child, so nothing is enqueued and the queue becomes empty.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 3, side: "L", state: "visited" },
                { label: "8", parent: 5, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "level_sum", left: "7", op: "+", right: "8", result: "15" },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Loop ends → return 15",
          body:
            "`while q` stops because the queue is empty. `level_sum` was overwritten at every row and never cleared afterwards, so it still holds the **last** row's sum: 15.\n\nEach node was enqueued and popped once - O(n) time, with the queue never wider than one level, O(w) space.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [{ name: "level_sum", value: "15 (last row)", state: "found" }],
            },
            { kind: "answer", label: "return", value: "15", sub: "O(n) time · O(w) queue space" },
          ],
        },
      ],
    },
  ],
};
