import type { Lesson } from "../../lib/types";

export const nAryTreeLevelOrder: Lesson = {
  question: 429,
  statement:
    "Given the root of an N-ary tree, return its level order traversal: a list of lists where each inner list holds the values of one level, read left to right, from the root down. Each node stores its children in `node.children`, so a node can have any number of them.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "[[1],[3,2,4],[5,6]]",
    explanation:
      "1 has children 3, 2, 4 and 3 has children 5, 6. A null ends one node's children list, so the serialization reads level by level.",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search"],
  approaches: [
    {
      id: "dfs-depth",
      name: "DFS with depth",
      tagline: "Walk depth-first, but carry each node's depth and append its value to the list for that depth.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "def dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(result): result.append([])",
        "    result[depth].append(node.val)",
        "    for child in node.children:",
        "        dfs(child, depth + 1)",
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
        for child in node.children:
            dfs(child, depth + 1)
    dfs(root, 0)
    return result`,
      steps: [
        {
          title: "Start: dfs(1, 0)",
          body:
            "Level order reads the tree row by row, yet depth-first search can produce it too - each call just carries the `depth` of its node. The first call is `dfs(root, 0)`: node 1 at depth 0.\n\nThe tree is shown in its serialized form: `∅` ends one node's children list, so `3 2 4` are the children of 1 and `5 6` are the children of 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
              caption: "serialized level by level: 1 · ∅ · 3 2 4 · ∅ · 5 6",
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
          title: "Level 0 does not exist yet",
          body:
            "Before storing anything, check whether level `depth` exists: `len(result)` is 0 and `depth` is 0, so `0 == 0` is True - a fresh empty list is appended for level 0.\n\nDFS visits depths in increasing order, so `depth` can never jump past `len(result)`: equality is the only case that creates a level.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 0)", args: "depth = 0", state: "active" }],
            },
            { kind: "calc", label: "level 0 exists?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Store 1 → [[1]]",
          body:
            "`result[0].append(1)` fills level 0. Then the `for` loop starts the recursive calls for 1's children - first `dfs(3, 1)`.\n\nThe parent frame stays on the call stack, waiting for its children to finish.",
          pseudoLine: 5,
          codeLine: 8,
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
                { name: "dfs(3, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "matrix", label: "result", rows: [[1]], states: { "0,0": "found" } },
          ],
        },
        {
          title: "dfs(3, 1): level 1 is missing",
          body:
            "`len(result)` is 1 and `depth` is 1: `1 == 1` is True, so level 1 is created before 3 is stored.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 1 exists?", left: "1", op: "==", right: "1", result: "True" },
            { kind: "matrix", label: "result", rows: [[1]] },
          ],
        },
        {
          title: "Store 3 → [[1], [3]]",
          body:
            "`result[1].append(3)` puts 3 in level 1. 3 has children 5 and 6, so the next call is `dfs(5, 2)`.",
          pseudoLine: 5,
          codeLine: 8,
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
                { name: "dfs(5, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "matrix", label: "result", rows: [[1], [3]], states: { "1,0": "found" } },
          ],
        },
        {
          title: "dfs(5, 2): level 2 is missing",
          body: "`len(result)` is 2 and `depth` is 2 → True: level 2 is created.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 2 exists?", left: "2", op: "==", right: "2", result: "True" },
            { kind: "matrix", label: "result", rows: [[1], [3]] },
          ],
        },
        {
          title: "Store 5 → [[1], [3], [5]]",
          body:
            "5 lands in level 2. Its children list is empty, so the loop makes no further calls - `dfs(6, 2)` runs next from 3's children.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "visited", 7: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "matrix", label: "result", rows: [[1], [3], [5]], states: { "2,0": "found" } },
          ],
        },
        {
          title: "dfs(6, 2): 2 == 3 is False",
          body:
            "Now `len(result)` is 3 - level 2 already exists - so `2 == 3` is False and no new list is appended.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "level 2 exists?", left: "2", op: "==", right: "3", result: "False" },
            { kind: "matrix", label: "result", rows: [[1], [3], [5]] },
          ],
        },
        {
          title: "Store 6 → [[1], [3], [5, 6]]",
          body:
            "`result[2].append(6)` completes level 2. 3's whole subtree is done, so the calls unwind back to the root.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6, 2)", args: "depth = 2", state: "returning" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1], [3], [5, 6]],
              states: { "2,0": "found", "2,1": "found" },
            },
          ],
        },
        {
          title: "2 and 4 complete level 1",
          body:
            "Back in the root's loop the remaining children run: `dfs(2, 1)` finds `1 == 3` False and appends 2; `dfs(4, 1)` does the same for 4.\n\nLevel 1 becomes `[3, 2, 4]` - left-to-right order is preserved because children are visited in list order.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 3: "found", 4: "found", 6: "visited", 7: "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1], [3, 2, 4], [5, 6]],
              states: { "1,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Return the levels",
          body:
            "Every node was stored exactly once, grouped by depth: `[[1], [3, 2, 4], [5, 6]]`. One pass over the tree, O(n) time; the call stack is O(h) deep.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "result", rows: [[1], [3, 2, 4], [5, 6]] },
            {
              kind: "answer",
              label: "return",
              value: "[[1],[3,2,4],[5,6]]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-node-depth",
      name: "Queue of (node, depth)",
      tagline: "Breadth-first, but each queued entry carries its own depth - no level bookkeeping needed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([(root, 0)])",
        "while queue:",
        "    node, depth = queue.popleft()",
        "    if depth == len(result): result.append([])",
        "    result[depth].append(node.val)",
        "    for child in node.children:",
        "        queue.append((child, depth + 1))",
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
        for child in node.children:
            queue.append((child, depth + 1))
    return result`,
      steps: [
        {
          title: "Queue the root with depth 0",
          body:
            "BFS processes nodes first-in first-out, which is exactly level order. Each entry is a pair `(node, depth)` so the code always knows which level it is filling.\n\nThe deque starts with `(1, 0)`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "(1, 0)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop the front: (1, 0)",
          body:
            "`popleft()` removes the oldest entry and unpacks it: `node = 1`, `depth = 0`. The queue is empty for a moment.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "queue before pop",
              entries: [{ key: "q[0]", value: "(1, 0)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "depth", value: "0" },
              ],
            },
          ],
        },
        {
          title: "depth 0 == len 0 → store 1, enqueue children",
          body:
            "`0 == 0` is True, so level 0 is created and 1 goes in: `[[1]]`. Then every child is pushed with `depth + 1` - 3, then 2, then 4.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "compare", 3: "compare", 4: "compare" },
            },
            { kind: "calc", label: "new level?", left: "0", op: "==", right: "0", result: "True" },
            { kind: "matrix", label: "result", rows: [[1]], states: { "0,0": "found" } },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(3, 1)", state: "new" },
                { key: "q[1]", value: "(2, 1)", state: "new" },
                { key: "q[2]", value: "(4, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop the front: (3, 1)",
          body: "Next in line is 3 at depth 1. The queue shrinks to `[(2, 1), (4, 1)]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "queue before pop",
              entries: [
                { key: "q[0]", value: "(3, 1)", state: "active" },
                { key: "q[1]", value: "(2, 1)" },
                { key: "q[2]", value: "(4, 1)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "depth 1 == len 1 → store 3, enqueue 5 and 6",
          body:
            "Level 1 is created, 3 is stored, and its children 5 and 6 join the **back** of the queue with depth 2. Because BFS is FIFO they wait behind 2 and 4.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "1", result: "True" },
            { kind: "matrix", label: "result", rows: [[1], [3]], states: { "1,0": "found" } },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(2, 1)" },
                { key: "q[1]", value: "(4, 1)" },
                { key: "q[2]", value: "(5, 2)", state: "new" },
                { key: "q[3]", value: "(6, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2, 1): 1 == 2 is False → append 2",
          body:
            "Level 1 already exists (`len(result)` is 2), so 2 is simply appended: `[[1], [3, 2]]`. 2 has no children - nothing is enqueued.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "2", result: "False" },
            { kind: "matrix", label: "result", rows: [[1], [3, 2]], states: { "1,1": "found" } },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(4, 1)" },
                { key: "q[1]", value: "(5, 2)" },
                { key: "q[2]", value: "(6, 2)" },
              ],
            },
          ],
        },
        {
          title: "Pop (4, 1): 1 == 3 is False → append 4",
          body:
            "Same story: level 1 exists, 4 is appended → `[[1], [3, 2, 4]]`. The queue now holds only depth-2 nodes: `[(5, 2), (6, 2)]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new level?", left: "1", op: "==", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1], [3, 2, 4]],
              states: { "1,2": "found" },
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(5, 2)" },
                { key: "q[1]", value: "(6, 2)" },
              ],
            },
          ],
        },
        {
          title: "Pop (5, 2): 2 == 2 is True → store 5",
          body:
            "Level 2 is created and 5 stored: `[[1], [3, 2, 4], [5]]`. 5 has no children.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "2", result: "True" },
            { kind: "matrix", label: "result", rows: [[1], [3, 2, 4], [5]], states: { "2,0": "found" } },
            {
              kind: "hash",
              label: "queue after",
              entries: [{ key: "q[0]", value: "(6, 2)" }],
            },
          ],
        },
        {
          title: "Pop (6, 2): 2 == 3 is False → append 6",
          body:
            "6 joins level 2 → `[[1], [3, 2, 4], [5, 6]]`. The queue is empty, so the while loop ends.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new level?", left: "2", op: "==", right: "3", result: "False" },
            {
              kind: "matrix",
              label: "result",
              rows: [[1], [3, 2, 4], [5, 6]],
              states: { "2,1": "found" },
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Queue empty → return",
          body:
            "Each node was enqueued once and dequeued once: O(n) total, with the queue holding at most one level plus its children.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "result", rows: [[1], [3, 2, 4], [5, 6]] },
            {
              kind: "answer",
              label: "return",
              value: "[[1],[3,2,4],[5,6]]",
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
        "        queue.extend(node.children)",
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
            queue.extend(node.children)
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
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Level 0: len(queue) = 1",
          body:
            "Before touching anything, freeze the size: `len(queue)` is 1. The `for` loop will pop exactly one node - every node currently queued belongs to this level, because children are only queued inside the loop.\n\nThat is the key invariant of this approach.",
          pseudoLine: 4,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the snapshot works",
            text: "range(len(queue)) is evaluated once, at loop start. Nodes pushed during the loop do not extend it - they wait for the next level.",
          },
          visual: [
            { kind: "hash", label: "queue", entries: [{ key: "q[0]", value: "1", state: "active" }] },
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
          title: "Pop 1 → level [1]; extend 3, 2, 4",
          body:
            "`popleft()` gives 1, which is appended to `level`. Its three children are pushed to the back of the queue: `[3, 2, 4]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "compare", 3: "compare", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "level", value: "[1]", state: "found" }] },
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
          title: "Append the finished level",
          body:
            "The inner loop ran exactly once, so `level = [1]` is complete: `result.append(level)` gives `[[1]]`.\n\nThe next `while` iteration measures the queue again - now 3.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "result", rows: [[1]], states: { "0,0": "found" } },
            {
              kind: "vars",
              items: [
                { name: "next level size", value: "3" },
                { name: "level", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Level 1: pop 3 → extend 5, 6",
          body:
            "First of three pops: 3 joins `level` and its children 5, 6 are queued → queue `[2, 4, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "compare", 7: "compare" },
            },
            { kind: "vars", items: [{ name: "level", value: "[3]" }] },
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
          title: "Pop 2 → level [3, 2]",
          body: "Second pop: 2 has no children, so the queue only shrinks to `[4, 5, 6]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "level", value: "[3, 2]" }] },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "4", state: "active" },
                { key: "q[1]", value: "5" },
                { key: "q[2]", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Pop 4 → level [3, 2, 4]",
          body:
            "Third and last pop of this level: 4 also has no children. The queue is `[5, 6]` - measured next round as size 2.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "level", value: "[3, 2, 4]", state: "found" }] },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "5" },
                { key: "q[1]", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Append [3, 2, 4]",
          body: "Result becomes `[[1], [3, 2, 4]]`. The level arrived fully formed - the size snapshot decided it.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[1], [3, 2, 4]],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Level 2: two pops → [5, 6]",
          body:
            "`len(queue)` is 2. Pop 5, then 6 - neither has children, so the queue empties as `level` fills: `[5, 6]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, "∅", 3, 2, 4, "∅", 5, 6],
              indexLabels: ["root", "|", "1.0", "1.1", "1.2", "|", "3.0", "3.1"],
              states: { 0: "visited", 2: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "level", value: "[5, 6]", state: "found" }] },
          ],
        },
        {
          title: "Queue empty → return",
          body:
            "The last level completes the result. With the queue empty the outer loop ends and `[[1], [3, 2, 4], [5, 6]]` is returned.\n\nThe queue never holds more than one level's worth of nodes: O(w) space, O(n) time.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "result", rows: [[1], [3, 2, 4], [5, 6]] },
            {
              kind: "answer",
              label: "return",
              value: "[[1],[3,2,4],[5,6]]",
              sub: "O(n) time · O(w) space",
            },
          ],
        },
      ],
    },
  ],
};
