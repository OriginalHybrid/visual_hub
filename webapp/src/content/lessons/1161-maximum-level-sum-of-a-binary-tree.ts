import type { Lesson } from "../../lib/types";

export const maximumLevelSum: Lesson = {
  question: 1161,
  statement:
    "Given the `root` of a binary tree, the level of the root is 1, its children are level 2, and so on. Return the smallest level `x` such that the sum of the node values on level `x` is maximal.",
  example: {
    input: "root = [1,7,0,7,-8,null,null]",
    output: "2",
    explanation: "Level sums: level 1 → 1, level 2 → 7 + 0 = 7, level 3 → 7 + (−8) = −1. The maximum is 7 at level 2.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "dfs-level-sums",
      name: "DFS + level sums",
      tagline: "Walk every node once, add its value into a slot for its depth, then pick the best slot.",
      time: "O(n)",
      space: "O(h + levels)",
      pseudocode: [
        "level_sums = []",
        "dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(level_sums): level_sums.append(0)",
        "    level_sums[depth] += node.val",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 0)",
        "return index of max(level_sums) + 1",
      ],
      code: `def max_level_sum(root):
    level_sums = []
    def dfs(node, depth):
        if not node:
            return
        if depth == len(level_sums):
            level_sums.append(0)
        level_sums[depth] += node.val
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)
    dfs(root, 0)
    return level_sums.index(max(level_sums)) + 1`,
      steps: [
        {
          title: "Start the walk: dfs(1, 0)",
          body:
            "A level sum is just the total of all node values at the same depth. A DFS can visit every node and add its value into `level_sums[depth]`, creating the slot the first time a depth appears.\n\nDepth is 0-based inside the algorithm; the answer will convert it back to LeetCode's 1-based levels.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "7", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
              caption: "level order [1, 7, 0, 7, −8] · missing children omitted",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1 depth=0", state: "active" }],
            },
            { kind: "hash", label: "level_sums", entries: [], emptyHint: "no levels yet" },
          ],
        },
        {
          title: "Add 1 at depth 0",
          body:
            "`depth = 0` equals `len(level_sums) = 0`, so a slot for level 1 is appended first, then the value is added: `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "7", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "level 1 total" },
            {
              kind: "hash",
              label: "level_sums",
              entries: [{ key: "level 1", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Recurse left: dfs(7, 1)",
          body:
            "After recording 1, DFS dives into the left subtree. `1.left = 7`, so `dfs(7, depth 1)` is pushed while the frame for 1 waits.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=7 depth=1", state: "active" },
                { name: "dfs", args: "node=1 depth=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "level_sums",
              entries: [{ key: "level 1", value: "1" }],
            },
          ],
        },
        {
          title: "Add 7 at depth 1",
          body:
            "`depth = 1` equals `len(level_sums) = 1`, so level 2 gets its first slot: `0 + 7 = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7", verdictText: "level 2 total" },
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Recurse left again: dfs(7, 2)",
          body:
            "7 has a left child 7, so the walk goes one level deeper - a third level is about to appear in the table.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L", state: "active" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=7 depth=2", state: "active" },
                { name: "dfs", args: "node=7 depth=1", state: "waiting" },
                { name: "dfs", args: "node=1 depth=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Add 7 at depth 2",
          body:
            "`depth = 2` equals `len = 2`: append a slot for level 3, then `0 + 7 = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L", state: "active" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7", verdictText: "level 3 total" },
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7" },
                { key: "level 3", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Right child −8: 7 + (−8) = −1",
          body:
            "The left child of 7 is done, so the walk returns and takes the right edge to −8 at depth 2. Level 3 already has a slot, so the value is simply added: `7 + (-8) = -1`.\n\nNegative node values are exactly why a level sum can be negative.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L", state: "found" },
                { label: "−8", parent: 1, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=-8 depth=2", state: "active" },
                { name: "dfs", args: "node=7 depth=1", state: "waiting" },
                { name: "dfs", args: "node=1 depth=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "7", op: "+", right: "(−8)", result: "−1", verdictText: "level 3 total" },
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7" },
                { key: "level 3", value: "−1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back to level 2: 7 + 0 = 7",
          body:
            "Both children of 7 are done, then the root's right child 0 is visited at depth 1. Level 2 already exists, so its sum grows: `7 + 0 = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "active" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=0 depth=1", state: "active" },
                { name: "dfs", args: "node=1 depth=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7", verdictText: "level 2 total" },
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7", state: "found" },
                { key: "level 3", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Compare the level sums",
          body:
            "The walk is over: `[1, 7, -1]`. Take the maximum: 7 - and note it sits at index 1. This comparison happens before any decision about the answer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "level_sums",
              entries: [
                { key: "level 1", value: "1" },
                { key: "level 2", value: "7", state: "found" },
                { key: "level 3", value: "−1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "max", value: "7", state: "found" },
                { name: "index", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return index + 1 = 2",
          body:
            "LeetCode levels start at 1, so the 0-based index is shifted: `1 + 1 = 2`. Level 2 holds 7 + 0 = 7, the largest sum.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "level 2 · sum 7" },
          ],
        },
      ],
    },
    {
      id: "bfs-per-level",
      name: "BFS per level",
      tagline: "Process the queue one level at a time, sum each level, and keep the best as you go.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "q = [root], level = 1",
        "best_level, best_sum = 1, -inf",
        "while q is not empty:",
        "    total = 0",
        "    for each node of this level:",
        "        total += node.val",
        "        enqueue children",
        "    if total > best_sum:",
        "        best_level, best_sum = level, total",
        "    level += 1",
        "return best_level",
      ],
      code: `from collections import deque
def max_level_sum(root):
    q = deque([root])
    best_level, best_sum = 1, float("-inf")
    level = 1
    while q:
        total = 0
        for _ in range(len(q)):
            node = q.popleft()
            total += node.val
            for child in (node.left, node.right):
                if child:
                    q.append(child)
        if total > best_sum:
            best_level, best_sum = level, total
        level += 1
    return best_level`,
      steps: [
        {
          title: "Start: queue [1], best = −inf",
          body:
            "BFS processes the tree one level at a time, which is exactly the shape the question asks about. The queue starts with the root, `level` counts from 1, and `best_sum` is −∞ so the first level always wins.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "7", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
              caption: "level order [1, 7, 0, 7, −8] · missing children omitted",
            },
            { kind: "array", label: "queue", values: [1] },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1" },
                { name: "best_level", value: "1" },
                { name: "best_sum", value: "−inf" },
              ],
            },
          ],
        },
        {
          title: "Level 1 sum: 0 + 1 = 1",
          body:
            "`len(q) = 1`, so the inner loop pops exactly one node: 1. Its value is added to the fresh total: `0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "compare" },
                { label: "7", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            { kind: "array", label: "queue", values: [1], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "level 1 total" },
          ],
        },
        {
          title: "1 > −inf → best = level 1",
          body:
            "Compare first: `1 > -inf` is True. Only now update the best pair to `(1, 1)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "old best_sum", value: "−inf" },
                { name: "1 > −inf", value: "True", state: "found" },
                { name: "best_level", value: "1", state: "found" },
                { name: "best_sum", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 1's children",
          body:
            "While processing 1, its children are pushed for the next round: 7 then 0. The queue becomes [7, 0] - the next level, left to right.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "7", parent: 0, side: "L", state: "compare" },
                { label: "0", parent: 0, side: "R", state: "compare" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: [7, 0],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Level 2 sum: 7 + 0 = 7",
          body:
            "`len(q) = 2`, so both nodes are popped: total starts at 0, becomes `0 + 7 = 7`, then `7 + 0 = 7`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "7", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R", state: "active" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            { kind: "array", label: "queue", values: [7, 0], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7", verdictText: "level 2 total" },
          ],
        },
        {
          title: "7 > 1 → best = level 2",
          body:
            "`7 > 1` is True, so the best pair becomes `(2, 7)`. Level 1 is no longer the leader.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Ties keep the earliest level",
            text: "The update uses strictly greater. If two levels had the same sum, the smaller level number would stay - exactly what the question asks for.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "7", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
                { label: "7", parent: 1, side: "L" },
                { label: "−8", parent: 1, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7" },
                { name: "old best_sum", value: "1" },
                { name: "7 > 1", value: "True", state: "found" },
                { name: "best_level", value: "2", state: "found" },
                { name: "best_sum", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 3 sum: 7 + (−8) = −1",
          body:
            "Children of 7 are enqueued (7 and −8), 0 has none: queue = [7, -8]. Add them: `7 + (-8) = -1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "7", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R", state: "visited" },
                { label: "7", parent: 1, side: "L", state: "active" },
                { label: "−8", parent: 1, side: "R", state: "active" },
              ],
            },
            { kind: "array", label: "queue", values: [7, -8], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", left: "7", op: "+", right: "(−8)", result: "−1", verdictText: "level 3 total" },
          ],
        },
        {
          title: "−1 > 7 is False → keep level 2",
          body:
            "Compare before deciding: `-1 > 7` is False, so `best_level` and `best_sum` stay at 2 and 7. A negative level can never beat a positive one.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "−1" },
                { name: "best_sum", value: "7" },
                { name: "−1 > 7", value: "False", state: "found" },
                { name: "best_level", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → return 2",
          body:
            "No nodes remain, so the loop ends. Level 2 has the maximal sum 7, and it is the smallest such level.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty" },
            { kind: "answer", label: "return", value: "2", sub: "level sums 1, 7, −1 · O(n) time · O(w) space" },
          ],
        },
      ],
    },
  ],
};
