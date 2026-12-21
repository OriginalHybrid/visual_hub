import type { Lesson } from "../../lib/types";

export const binaryTreeLevelOrderII: Lesson = {
  question: 107,
  statement:
    "Given the `root` of a binary tree, return its level order traversal from the bottom up: the values of the deepest level first (left to right), then the next level up, and finally the root level.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "[[15, 7], [9, 20], [3]]",
    explanation: "Top-down the levels are [[3], [9, 20], [15, 7]]; bottom-up is that list reversed.",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-reverse",
      name: "BFS + reverse",
      tagline: "Collect the tree level by level into rows, then flip the list of rows.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if not root: return []",
        "result, level = [], [root]",
        "while level:",
        "    vals, next_level = [], []",
        "    for node in level:",
        "        vals.append(node.val)",
        "        if node.left: next_level.append(node.left)",
        "        if node.right: next_level.append(node.right)",
        "    result.append(vals)",
        "    level = next_level",
        "return result[::-1]",
      ],
      code: `def level_order_bottom(root):
    if not root:
        return []
    result, level = [], [root]
    while level:
        vals, next_level = [], []
        for node in level:
            vals.append(node.val)
            if node.left:
                next_level.append(node.left)
            if node.right:
                next_level.append(node.right)
        result.append(vals)
        level = next_level
    return result[::-1]`,
      steps: [
        {
          title: "Start: level = [root]",
          body:
            "Breadth-first search keeps one list per level: `level` holds the nodes of the current row and `next_level` collects their children. `result` stores finished rows.\n\nBefore the loop, `level = [root]` - just node 3.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "level", value: "[3]", state: "active" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Read 3, queue its children",
          body:
            "For the only node in level 0: append its value to `vals`, then check both children. `3.left = 9` and `3.right = 20` both exist, so each joins `next_level`.\n\nThis level gives `vals = [3]` and `next_level = [9, 20]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "3.left", value: "9 → queue" },
                { name: "3.right", value: "20 → queue" },
                { name: "vals", value: "[3]" },
                { name: "next_level", value: "[9, 20]" },
              ],
            },
          ],
        },
        {
          title: "Level 0 saved: result = [[3]]",
          body:
            "`result.append(vals)` stores the row, then `level = next_level` moves the loop to `[9, 20]`.\n\nRows are collected **top-down** - the reverse only happens at the very end.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "result", entries: [{ key: "0", value: "[3]", state: "new" }] },
            { kind: "vars", items: [{ name: "level", value: "[9, 20]", state: "active" }] },
          ],
        },
        {
          title: "Level 1: 20 queues 15 and 7",
          body:
            "Process `[9, 20]`: 9 has no children, 20 has both. So `vals = [9, 20]` and `next_level = [15, 7]`.\n\nEvery node of the row contributes exactly one value; only parents contribute children.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "active", 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "9.left", value: "None" },
                { name: "20.left", value: "15 → queue" },
                { name: "20.right", value: "7 → queue" },
                { name: "vals", value: "[9, 20]" },
                { name: "next_level", value: "[15, 7]" },
              ],
            },
          ],
        },
        {
          title: "result = [[3], [9, 20]]",
          body: "One more row is stored and `level` becomes `[15, 7]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "result", entries: [{ key: "0", value: "[3]" }, { key: "1", value: "[9, 20]", state: "new" }] },
            { kind: "vars", items: [{ name: "level", value: "[15, 7]", state: "active" }] },
          ],
        },
        {
          title: "Level 2: 15 and 7 have no children",
          body:
            "Both nodes are leaves: `vals = [15, 7]` and `next_level` stays empty.\n\nThis is the last level - after it there is nothing left to queue.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "found", 6: "found" },
            },
            { kind: "vars", items: [{ name: "vals", value: "[15, 7]" }, { name: "next_level", value: "[]" }] },
          ],
        },
        {
          title: "result = [[3], [9, 20], [15, 7]]",
          body: "The deepest row is stored, and `level` becomes empty.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[9, 20]" },
                { key: "2", value: "[15, 7]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "while level → stop",
          body:
            "The loop re-checks `level`. An empty list is falsy, so the loop ends here.\n\nEvery one of the 5 nodes was enqueued once and read once - linear work in total.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "level", value: "[] → falsy", state: "muted" }, { name: "loop", value: "ends", state: "muted" }] },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "visited" },
            },
          ],
        },
        {
          title: "Reverse: deepest level first",
          body:
            "`result[::-1]` flips the rows: `[[15, 7], [9, 20], [3]]`.\n\nEquivalently, push each row onto a stack and read it from the top - exactly what the stack shows, top first.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "rows pushed top-down",
              items: [{ value: "[3]" }, { value: "[9, 20]" }, { value: "[15, 7]" }],
              topLabel: "read first",
            },
            { kind: "answer", label: "return", value: "[[15, 7], [9, 20], [3]]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-depth",
      name: "DFS with depth",
      tagline: "Walk depth-first, but file every value under its depth - reverse the rows at the end.",
      time: "O(n)",
      space: "O(h) call stack, plus the result",
      pseudocode: [
        "levels = []",
        "def visit(node, depth):",
        "    if node is None:",
        "        return",
        "    if depth == len(levels):",
        "        levels.append([])",
        "    levels[depth].append(node.val)",
        "    visit(node.left, depth + 1)",
        "    visit(node.right, depth + 1)",
        "visit(root, 0)",
        "return levels[::-1]",
      ],
      code: `def level_order_bottom(root):
    levels = []
    def visit(node, depth):
        if node is None:
            return
        if depth == len(levels):
            levels.append([])
        levels[depth].append(node.val)
        visit(node.left, depth + 1)
        visit(node.right, depth + 1)
    visit(root, 0)
    return levels[::-1]`,
      steps: [
        {
          title: "Start: visit(3, 0)",
          body:
            "A depth-first walk visits nodes in a completely different order, but every node still knows its depth. `levels[d]` collects the values seen at depth d.\n\nEnter the root at depth 0.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "visit(3, 0)", state: "active" }] },
            { kind: "vars", items: [{ name: "levels", value: "[]" }] },
          ],
        },
        {
          title: "depth 0 == len(levels) 0 → store 3",
          body:
            "The first time a depth is seen, `len(levels) == depth`, so a fresh row is appended. Then `3` is written into row 0.\n\n`0 == 0` → True, so `levels = [[3]]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "append a new row" },
            { kind: "hash", label: "levels", entries: [{ key: "0", value: "[3]", state: "new" }] },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Left first: visit(9, 1)",
          body:
            "Depth-first dives left before touching the right sibling: `visit(9, 1)` goes on top of the frame for 3.\n\nThe depth grows by one with every step down.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(9, 1)", args: "depth 1", state: "active" },
                { name: "visit(3, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "levels", value: "[[3]]" }] },
          ],
        },
        {
          title: "depth 1 == len(levels) 1 → store 9",
          body: "`len(levels)` is 1 and `depth` is 1 → True: append a new row, then write `9` into it. `levels = [[3], [9]]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "append a new row" },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[9]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9's children are None → return",
          body:
            "`visit(None, 2)` is called twice. `node is None` is True, so both calls return immediately and the frame for 9 is finished.\n\nNo row was created for depth 2, because those calls never get past the first check.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 3: "compare", 4: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(None, 2)", args: "left and right child", state: "returning" },
                { name: "visit(9, 1)", args: "returns", state: "returning" },
                { name: "visit(3, 0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "9.left", value: "None" }, { name: "9.right", value: "None" }] },
          ],
        },
        {
          title: "Back at 3: visit(20, 1)",
          body:
            "After the whole left subtree is exhausted, the right call finally runs: `visit(20, 1)`.\n\nDepth is 1 again - not 3 - because depth counts distance from the root, not visit order.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(20, 1)", args: "depth 1", state: "active" },
                { name: "visit(3, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "depth 1 ≠ len(levels) 2 → reuse row 1",
          body:
            "Now `len(levels) = 2` while `depth = 1`, so `1 == 2` is False: row 1 already exists. `20` is appended next to `9`: `levels[1] = [9, 20]`.\n\nDFS reached 20 late, but it still lands in the correct row.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "2", result: "False", verdictText: "row exists - just append" },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[9, 20]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Dive into 20's left: visit(15, 2)",
          body: "`visit(20.left, 2)` - one level deeper, left child first.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "visited", 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(15, 2)", args: "depth 2", state: "active" },
                { name: "visit(20, 1)", args: "waiting", state: "waiting" },
                { name: "visit(3, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "depth 2 == len(levels) 2 → store 15",
          body: "`2 == 2` → True: row 2 is created and `15` goes in. `levels = [[3], [9, 20], [15]]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "append a new row" },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[9, 20]" },
                { key: "2", value: "[15]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Then 7 joins row 2",
          body:
            "`visit(7, 2)`: `2 == 3` is False, so `7` is appended to the existing row 2 → `[15, 7]`.\n\nEvery node now sits in the row for its depth.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "3", result: "False", verdictText: "row exists - just append" },
            {
              kind: "hash",
              label: "levels",
              entries: [
                { key: "0", value: "[3]" },
                { key: "1", value: "[9, 20]" },
                { key: "2", value: "[15, 7]", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "found" },
            },
          ],
        },
        {
          title: "Reverse the rows",
          body:
            "`levels[::-1]` flips top-down into bottom-up: `[[15, 7], [9, 20], [3]]`.\n\nSame answer as BFS, but the visit order was completely different - only the depth mattered.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "rows by depth",
              items: [{ value: "[3]" }, { value: "[9, 20]" }, { value: "[15, 7]" }],
              topLabel: "first in answer",
            },
            { kind: "answer", label: "return", value: "[[15, 7], [9, 20], [3]]", sub: "O(n) time · O(h) recursion" },
          ],
        },
      ],
    },
  ],
};
