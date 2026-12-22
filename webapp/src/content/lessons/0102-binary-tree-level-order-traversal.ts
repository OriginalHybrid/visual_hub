import type { Lesson } from "../../lib/types";

export const binaryTreeLevelOrder: Lesson = {
  question: 102,
  statement:
    "Given the `root` of a binary tree, return its level-order traversal: a list of lists where each inner list holds the values of one level, read left to right, from the root down.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "[[3], [9, 20], [15, 7]]",
    explanation: "Level 0 is [3], level 1 is [9, 20], level 2 is [15, 7].",
  },
  tags: ["Tree", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "dfs-depth",
      name: "DFS with depth",
      tagline: "Walk every node depth-first, but carry the depth and append each value to the list for that depth.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "def dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(result):",
        "        result.append([])",
        "    result[depth].append(node.val)",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 0)",
        "return result",
      ],
      code: `def level_order(root):
    result = []
    def dfs(node, depth):
        if node is None:
            return
        if depth == len(result):
            result.append([])
        result[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)
    dfs(root, 0)
    return result`,
      steps: [
        {
          title: "Start: dfs(3, 0)",
          body:
            "Depth-first search can still produce level order - it just carries each node's `depth` along. The first call is `dfs(root, 0)`: node 3 at depth 0.\n\nThe tree: 3 is the root, its children are 9 and 20, and 20 has children 15 and 7.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3, 0)", args: "depth = 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Level 0 does not exist yet",
          body:
            "Before storing, check whether level `depth` exists yet. `len(result)` is 0 and `depth` is 0, so they are equal: a fresh empty list is appended for level 0.\n\nDFS visits depths in increasing order, so `depth` can never be larger than `len(result)` - equality is the only case that creates a list.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3, 0)", args: "depth = 0", state: "active" }],
            },
            { kind: "calc", label: "level 0 exists?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Store 3 → [[3]]",
          body:
            "`result[0].append(3)` puts the root value into level 0. The call then recurses into the left child: `dfs(9, 1)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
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
                { name: "dfs(9, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(3, 0)", args: "depth = 0", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[3]],
              states: { "0,0": "found" },
              caption: "one list per level",
            },
          ],
        },
        {
          title: "dfs(9, 1): depth 1 == len 1",
          body:
            "Level 1 does not exist yet: `len(result)` is 1 and `depth` is 1 - equal again - so an empty list is appended for level 1 before 9 is stored.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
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
                { name: "dfs(9, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 1 exists?", left: "1", op: "==", right: "1", result: "True" },
            { kind: "matrix", label: "result", rows: [[3]] },
          ],
        },
        {
          title: "Store 9 → [[3], [9]]",
          body:
            "`result[1].append(9)` fills level 1. Both children of 9 are missing, so the next two calls are `dfs(None, 2)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "matrix", label: "result", rows: [[3], [9]], states: { "1,0": "found" } },
            { kind: "vars", items: [{ name: "next calls", value: "dfs(None, 2) ×2" }] },
          ],
        },
        {
          title: "dfs(None, 2) returns instantly",
          body:
            "The guard `if node is None: return` fires before any list work, and the frame pops. The second missing child does the same right after.\n\nThat guard is what makes tree recursion safe at the leaves.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(None, 2)", state: "returning" },
                { name: "dfs(9, 1)", state: "active" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "20 joins level 1",
          body:
            "Back at the root, the right call is `dfs(20, 1)`. Now `len(result)` is 2, so `1 == 2` is false - no new list - and 20 is appended to level 1: `[[3], [9, 20]]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(20, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 1 exists?", left: "1", op: "==", right: "2", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20]],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "15 opens level 2",
          body:
            "`dfs(15, 2)`: `len(result)` is 2 and `depth` is 2 - equal - so level 2 is created and 15 lands in it: `[[3], [9, 20], [15]]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(15, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(20, 1)", state: "waiting" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 2 exists?", left: "2", op: "==", right: "2", result: "True" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20], [15]],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "7 joins level 2",
          body:
            "`dfs(7, 2)` arrives when `len(result)` is already 3, so `2 == 3` is false - level 2 exists and 7 is appended next to 15.\n\nEvery level was opened exactly once, by the first node to reach it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(20, 1)", state: "waiting" },
                { name: "dfs(3, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20], [15, 7]],
              states: { "2,0": "found", "2,1": "found" },
            },
          ],
        },
        {
          title: "Return the levels",
          body:
            "All five nodes were stored exactly once, grouped by depth: `[[3], [9, 20], [15, 7]]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [9, 20], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [9, 20], [15, 7]]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-depth-pairs",
      name: "Queue of (node, depth)",
      tagline: "Breadth-first, but each queued entry carries its own depth - no level bookkeeping needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([(root, 0)])",
        "while queue:",
        "    node, depth = queue.popleft()",
        "    if depth == len(result):",
        "        result.append([])",
        "    result[depth].append(node.val)",
        "    if node.left: queue.append((node.left, depth + 1))",
        "    if node.right: queue.append((node.right, depth + 1))",
        "return result",
      ],
      code: `from collections import deque
def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([(root, 0)])
    while queue:
        node, depth = queue.popleft()
        if depth == len(result):
            result.append([])
        result[depth].append(node.val)
        if node.left:
            queue.append((node.left, depth + 1))
        if node.right:
            queue.append((node.right, depth + 1))
    return result`,
      steps: [
        {
          title: "Queue the root with depth 0",
          body:
            "A BFS queue processes nodes first-in first-out. Each entry is a pair `(node, depth)` so the code always knows which level it is filling.\n\nThe deque starts with just the root.",
          pseudoLine: 1,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why carry depth?",
            text: "A bare queue has no idea where one level ends - the depth label on each node answers that question directly.",
          },
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "(3, 0)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop the front: (3, 0)",
          body:
            "`queue.popleft()` removes the oldest entry and unpacks it into `node = 3`, `depth = 0`. The queue is empty for a moment.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue before pop",
              entries: [{ key: "q[0]", value: "(3, 0)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "depth", value: "0" },
              ],
            },
          ],
        },
        {
          title: "depth 0 == len 0 → store 3, push 9 and 20",
          body:
            "The depth check passes, so level 0 is created and 3 is stored: `[[3]]`. Then the children are queued with `depth + 1` - first 9, then 20.\n\nQueue after the pushes: `[(9, 1), (20, 1)]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "new level?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "matrix", label: "result", rows: [[3]], states: { "0,0": "found" } },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(9, 1)", state: "new" },
                { key: "q[1]", value: "(20, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (9, 1)",
          body: "Next in line is 9 with depth 1. The queue shrinks to `[(20, 1)]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue before pop",
              entries: [
                { key: "q[0]", value: "(9, 1)", state: "active" },
                { key: "q[1]", value: "(20, 1)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "9" },
                { name: "depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "depth 1 == len 1 → store 9",
          body:
            "Level 1 must be created before 9 can go in: `[[3], [9]]`. Node 9 has no children, so nothing is queued.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True" },
            { kind: "matrix", label: "result", rows: [[3], [9]], states: { "1,0": "found" } },
            { kind: "hash", label: "queue after", entries: [{ key: "q[0]", value: "(20, 1)" }] },
          ],
        },
        {
          title: "20 joins level 1",
          body:
            "Pop `(20, 1)`: now `len(result)` is 2, so `1 == 2` is false - level 1 already exists and 20 is appended: `[[3], [9, 20]]`.\n\nIts children 15 and 7 enter the queue with depth 2.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20]],
              states: { "1,0": "found", "1,1": "found" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(15, 2)", state: "new" },
                { key: "q[1]", value: "(7, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "15 opens level 2",
          body:
            "Pop `(15, 2)`: `2 == len(result) = 2` is true, so level 2 is created and 15 stored: `[[3], [9, 20], [15]]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20], [15]],
              states: { "2,0": "found" },
            },
            { kind: "hash", label: "queue after", entries: [{ key: "q[0]", value: "(7, 2)" }] },
          ],
        },
        {
          title: "7 completes level 2",
          body:
            "Pop `(7, 2)`: `2 == 3` is false, so 7 is appended to the existing level 2 → `[[3], [9, 20], [15, 7]]`. The queue is now empty.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20], [15, 7]],
              states: { "2,0": "found", "2,1": "found" },
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Queue empty → return",
          body:
            "`while queue` fails and the result is returned. Each node was enqueued once and dequeued once: O(n) total.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [9, 20], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [9, 20], [15, 7]]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-level-size",
      name: "BFS with level size",
      tagline: "One queue of nodes. Snapshot its length at the start of each level and pop exactly that many.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "queue = deque([root])",
        "while queue:",
        "    level = []",
        "    for _ in range(len(queue)):    # exactly this level",
        "        node = queue.popleft()",
        "        level.append(node.val)",
        "        if node.left: queue.append(node.left)",
        "        if node.right: queue.append(node.right)",
        "    result.append(level)",
        "return result",
      ],
      code: `from collections import deque
def level_order(root):
    if root is None:
        return []
    result = []
    queue = deque([root])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,
      steps: [
        {
          title: "Queue starts with the root",
          body:
            "The classic BFS: a queue of nodes only - no depth labels. The level boundaries come from measuring the queue itself.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "levels: 3 · 9 20 · 15 7",
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "3", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Level 0: len(queue) = 1",
          body:
            "Before touching anything, freeze the size: `1`. The `for` loop will pop exactly one node - every node currently queued belongs to this level, because children are only queued inside the loop.\n\nThat is the key invariant of this approach.",
          pseudoLine: 4,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the snapshot works",
            text: "range(len(queue)) is evaluated once, at loop start. Nodes pushed during the loop do not extend it - they wait for the next level.",
          },
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue",
              entries: [{ key: "q[0]", value: "3", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "level size", value: "1" },
                { name: "level", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → level [3]; push 9, 20",
          body:
            "`popleft()` gives 3, it is appended to `level`, and both children are queued: `[9, 20]`.\n\nLevel 0 now holds `[3]` while the queue holds the next level.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "9", state: "new" },
                { key: "q[1]", value: "20", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "[3]", state: "found" }] },
          ],
        },
        {
          title: "Append the finished level",
          body:
            "The inner loop is done, so `level = [3]` is complete and is appended to the result: `[[3]]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3]],
              states: { "0,0": "found" },
              caption: "result = list of levels",
            },
          ],
        },
        {
          title: "Level 1: len(queue) = 2",
          body:
            "The queue now holds exactly the two nodes of level 1, so the loop will run twice: 9, then 20.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "q[0]", value: "9", state: "active" },
                { key: "q[1]", value: "20" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "level size", value: "2" },
                { name: "level", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pop 9 → level [9]",
          body:
            "First of the two pops: 9 is collected and has no children, so the queue only shrinks: `[20]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [{ key: "q[0]", value: "20", state: "active" }],
            },
            { kind: "vars", items: [{ name: "level", value: "[9]" }] },
          ],
        },
        {
          title: "Pop 20 → level [9, 20]; push 15, 7",
          body:
            "Second pop: 20 is collected and its children 15 and 7 are queued. The inner loop has now run exactly twice, as measured.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "15", state: "new" },
                { key: "q[1]", value: "7", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "[9, 20]", state: "found" }] },
          ],
        },
        {
          title: "Append [9, 20]",
          body:
            "Result becomes `[[3], [9, 20]]`. Note how the level arrived fully formed - the size snapshot decided it.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[3], [9, 20]],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Level 2: two pops → [15, 7]",
          body:
            "`len(queue)` is 2 again. Pop 15, then 7 - neither has children, so the queue empties.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "level", value: "[15, 7]", state: "found" }] },
          ],
        },
        {
          title: "Append the last level",
          body:
            "The final level completes the result. With the queue empty the outer loop ends and `[[3], [9, 20], [15, 7]]` is returned.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "result", rows: [[3], [9, 20], [15, 7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[3], [9, 20], [15, 7]]",
              sub: "O(n) time · O(w) space",
            },
          ],
        },
      ],
    },
  ],
};
