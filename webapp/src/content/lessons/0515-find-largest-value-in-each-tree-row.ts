import type { Lesson } from "../../lib/types";

export const findLargestValueInEachTreeRow: Lesson = {
  question: 515,
  statement:
    "Given the `root` of a binary tree, return an array holding the largest value in each row of the tree. Rows are 0-indexed from the root downward, and an empty tree returns `[]`.",
  example: {
    input: "root = [1, 3, 2, 5, 3, null, 9]",
    output: "[1, 3, 9]",
    explanation: "Row 0: max(1) = 1 · Row 1: max(3, 2) = 3 · Row 2: max(5, 3, 9) = 9.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-rows",
      name: "Collect rows, then max",
      tagline: "Run a plain BFS that stores every row as a list, then take the maximum of each list at the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "levels = []",
        "queue = [root]",
        "while queue:",
        "    row = []",
        "    for each node currently in queue:",
        "        node = pop front",
        "        row.append(node.val)",
        "        push node.left and node.right if present",
        "    levels.append(row)",
        "return [max(row) for row in levels]",
      ],
      code: `from collections import deque

def largest_values(root):
    if not root:
        return []
    levels = []
    q = deque([root])
    while q:
        row = []
        for _ in range(len(q)):
            node = q.popleft()
            row.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        levels.append(row)
    return [max(row) for row in levels]`,
      steps: [
        {
          title: "Queue the root",
          body:
            "BFS visits the tree one row at a time: at the start of each outer loop the queue holds **exactly one row**. This first version does the most literal thing - save every row as a list in `levels`, and only afterwards take each list's maximum.\n\nThe tree below is drawn with its real shape - a missing child simply has no node.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
              caption: "root 1 · children 3 and 2",
            },
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "levels", value: "[]" }] },
          ],
        },
        {
          title: "Row 0: pop 1, queue 3 and 2",
          body:
            "`q.popleft()` removes the front node 1 and appends its value to `row`. Its two children become the next row, queued left to right: 3 then 2.\n\nThe inner loop repeats `len(q)` times - measured before any child was pushed - so it runs exactly once for this row.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "compare" },
                { label: "2", parent: 0, side: "R", state: "compare" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3", state: "new" },
                { key: "q[1]", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "row", value: "[1]", state: "found" }] },
          ],
        },
        {
          title: "Store row [1]",
          body:
            "The inner loop finished, so `row = [1]` is complete and gets appended: `levels = [[1]]`.\n\nNothing has been maximized yet - this approach keeps every value it ever sees.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "levels",
              rows: [[1, "·", "·"]],
              states: { "0,0": "found" },
              caption: "one row per level, padded with · for display",
            },
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "q[0]", value: "3", state: "active" },
                { key: "q[1]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Row 1: pop 3, queue 5 and 3",
          body:
            "Next row: the queue snapshot is 2, so the inner loop runs twice. First pop 3 - it becomes `row[0]` and its children 5 (left) and 3 (right) join the back of the queue.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "L", state: "compare" },
                { label: "3", parent: 1, side: "R", state: "compare" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "active" },
                { key: "q[1]", value: "5", state: "new" },
                { key: "q[2]", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "row", value: "[3]" }] },
          ],
        },
        {
          title: "Row 1: pop 2, queue 9",
          body:
            "Second iteration of row 1: pop 2, so `row = [3, 2]`. Node 2 has no left child and one real child, 9, which is queued.\n\nAfter this the queue is exactly row 2: `[5, 3, 9]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "5", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
                { key: "q[2]", value: "9", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "row", value: "[3, 2]", state: "found" }] },
          ],
        },
        {
          title: "Store row [3, 2]",
          body: "Second row complete: `levels = [[1], [3, 2]]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "levels",
              rows: [
                [1, "·", "·"],
                [3, 2, "·"],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Row 2: pop 5, 3 and 9",
          body:
            "The last row has three nodes and none of them has a child, so three pops produce `row = [5, 3, 9]` and leave the queue empty.\n\nThat emptiness will end the outer `while` loop.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", state: "visited" },
                { label: "3", parent: 1, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "row", value: "[5, 3, 9]", state: "found" }] },
          ],
        },
        {
          title: "Store row [5, 3, 9]",
          body: "All three rows are collected: `levels = [[1], [3, 2], [5, 3, 9]]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "levels",
              rows: [
                [1, "·", "·"],
                [3, 2, "·"],
                [5, 3, 9],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Row 1 max: max(3, 2) = 3",
          body:
            "Now the list comprehension runs over `levels`. Row 0 holds a single value, so its max is trivially 1. Row 1 is `[3, 2]`: compare the two values - `max(3, 2) = 3`.\n\nOnly now does the computation happen; the rows were just storage.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "levels",
              rows: [
                [1, "·", "·"],
                [3, 2, "·"],
                [5, 3, 9],
              ],
              states: { "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "row 1", left: "3", op: "max", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "maxima", value: "[1, 3]" }] },
          ],
        },
        {
          title: "Row 2 max: 5 → 9",
          body:
            "Row 2 is `[5, 3, 9]`, so the max needs two comparisons: first `max(5, 3) = 5`, then the winner against 9: `max(5, 9) = 9`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "levels",
              rows: [
                [1, "·", "·"],
                [3, 2, "·"],
                [5, 3, 9],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", left: "5", op: "max", right: "3", result: "5" },
            { kind: "calc", left: "5", op: "max", right: "9", result: "9" },
            { kind: "vars", items: [{ name: "maxima", value: "[1, 3, 9]", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 3, 9]",
          body:
            "Every row was stored in full and then reduced - correct, but memory held all n values at once. The next approaches can do better.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "array", label: "row maxima", values: [1, 3, 9], indexLabels: ["row 0", "row 1", "row 2"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 9]",
              sub: "O(n) time · O(n) space (all rows kept)",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-depth",
      name: "DFS with depth index",
      tagline: "Walk depth-first but carry the depth, and update the answer slot for that depth in place.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "def dfs(node, depth):",
        "    if node is None: return",
        "    if depth == len(result):",
        "        result.append(node.val)",
        "    else:",
        "        result[depth] = max(result[depth], node.val)",
        "    dfs(node.left, depth + 1)",
        "    dfs(node.right, depth + 1)",
        "dfs(root, 0)",
        "return result",
      ],
      code: `def largest_values(root):
    result = []

    def dfs(node, depth):
        if not node:
            return
        if depth == len(result):
            result.append(node.val)
        else:
            result[depth] = max(result[depth], node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return result`,
      steps: [
        {
          title: "Start dfs(1, 0)",
          body:
            "Recursion can also solve this: pass the `depth` along and index into `result` directly. The first node to reach a depth **creates** that row, every later node at the same depth only **competes** with the value already there.\n\nWe start at the root: node 1, depth 0.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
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
          title: "Does row 0 exist? 0 == 0",
          body:
            "Before storing, check whether the row already exists: compare `depth` with `len(result)`. Both are 0, so row 0 does not exist yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 0)", args: "depth = 0", state: "active" }],
            },
            { kind: "calc", label: "new row?", left: "depth = 0", op: "==", right: "len(result) = 0", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Store 1 → [1]",
          body:
            "The row is created with 1 as its first candidate: `result = [1]`. Then the left child is visited: `dfs(3, 1)` pushes a new frame.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result (one slot per row)",
              values: [1],
              indexLabels: ["row 0"],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3, 1): depth 1 == len 1 → store 3",
          body:
            "At node 3, depth 1 equals `len(result) = 1`, so row 1 is created with value 3: `result = [1, 3]`.\n\nThe check `1 == 1` is computed first; only then is the value appended.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "depth = 1", op: "==", right: "len(result) = 1", result: "True" },
            { kind: "array", label: "result", values: [1, 3], indexLabels: ["row 0", "row 1"], states: { 1: "found" } },
          ],
        },
        {
          title: "dfs(5, 2): depth 2 == len 2 → store 5",
          body:
            "Go left again to node 5 at depth 2. `2 == 2`, so row 2 is created with 5: `result = [1, 3, 5]`.\n\nNow the recursion turns around - 5 has no children.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L", state: "active" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "depth = 2", op: "==", right: "len(result) = 2", result: "True" },
            { kind: "array", label: "result", values: [1, 3, 5], indexLabels: ["row 0", "row 1", "row 2"], states: { 2: "found" } },
          ],
        },
        {
          title: "Back to 3 at depth 2: compare 5 vs 3",
          body:
            "The right child of 3 is node 3, also at depth 2. This time `depth == len(result)` is false (2 ≠ 3) - row 2 already exists - so the only question is whether the newcomer beats the stored value.\n\nCompute the comparison first: `max(5, 3) = 5`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L", state: "visited" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(3, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "result[2]", left: "5", op: "max", right: "3", result: "5" },
            { kind: "array", label: "result", values: [1, 3, 5], indexLabels: ["row 0", "row 1", "row 2"] },
          ],
        },
        {
          title: "Keep the larger → row 2 stays 5",
          body:
            "The computed max is 5, so `result[2]` is overwritten with 5 - the same value it already had. A smaller node changes nothing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 5],
              indexLabels: ["row 0", "row 1", "row 2"],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "result[2]", value: "still 5" }] },
          ],
        },
        {
          title: "dfs(2, 1): compare 3 vs 2",
          body:
            "Back up to the root and descend right: node 2 at depth 1. Row 1 exists (`1 ≠ 3`), so compute `max(3, 2)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 1)", args: "depth = 1", state: "active" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "result[1]", left: "3", op: "max", right: "2", result: "3" },
          ],
        },
        {
          title: "Keep 3 → row 1 unchanged",
          body: "`max(3, 2) = 3`, so row 1 keeps 3. The right child 9 is visited next.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 5],
              indexLabels: ["row 0", "row 1", "row 2"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "dfs(9, 2): compare 5 vs 9",
          body:
            "Node 9 also sits at depth 2. Compute `max(5, 9)` before touching the row.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", state: "visited" },
                { label: "3", parent: 1, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(9, 2)", args: "depth = 2", state: "active" },
                { name: "dfs(2, 1)", state: "waiting" },
                { name: "dfs(1, 0)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "result[2]", left: "5", op: "max", right: "9", result: "9" },
          ],
        },
        {
          title: "Overwrite row 2 with 9",
          body:
            "`max(5, 9) = 9`, so `result[2]` becomes 9: `result = [1, 3, 9]`.\n\nEvery node updated exactly one slot - no row lists were ever stored.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 9],
              indexLabels: ["row 0", "row 1", "row 2"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Return [1, 3, 9]",
          body: "All nodes were visited; the depth-indexed array holds the maximum of each row.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 9], indexLabels: ["row 0", "row 1", "row 2"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 9]",
              sub: "O(n) time · O(h) stack + O(rows) result",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-running-max",
      name: "BFS with running max",
      tagline: "One queue, one level at a time, tracking the maximum while popping - no row lists at all.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "result = []",
        "queue = [root]",
        "while queue:",
        "    level_max = -infinity",
        "    for each node currently in queue:",
        "        node = pop front",
        "        level_max = max(level_max, node.val)",
        "        push node.left and node.right if present",
        "    result.append(level_max)",
        "return result",
      ],
      code: `from collections import deque

def largest_values(root):
    if not root:
        return []
    result = []
    q = deque([root])
    while q:
        level_max = float("-inf")
        for _ in range(len(q)):
            node = q.popleft()
            level_max = max(level_max, node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        result.append(level_max)
    return result`,
      steps: [
        {
          title: "Queue the root",
          body:
            "The BFS from the first approach, but instead of storing each row, keep a single `level_max` while popping. When the row is exhausted, that one number is appended.\n\nStart with the root in the queue.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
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
          title: "Row 0: level_max = −∞",
          body:
            "Before scanning a row, reset the candidate: `level_max = float(\"-inf\")`. Any real node value beats it, so the first pop always sets it.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "level_max", value: "−∞", state: "active" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1: max(−∞, 1) = 1",
          body:
            "Pop 1 and fold it into the running maximum: `max(−∞, 1) = 1`. Then queue its children 3 and 2 for the next row.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "compare" },
                { label: "2", parent: 0, side: "R", state: "compare" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "level_max", left: "−∞", op: "max", right: "1", result: "1" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3", state: "new" },
                { key: "q[1]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 0 max is 1 → result [1]",
          body: "The inner loop ends after one pop, so `level_max = 1` is appended: `result = [1]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "array", label: "result", values: [1], indexLabels: ["row 0"], states: { 0: "found" } },
          ],
        },
        {
          title: "Row 1: level_max = −∞ again",
          body:
            "The queue now holds both nodes of row 1: `[3, 2]`. The running maximum is reset - each row starts fresh.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "queue",
              entries: [
                { key: "q[0]", value: "3", state: "active" },
                { key: "q[1]", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "level_max", value: "−∞", state: "active" }] },
          ],
        },
        {
          title: "Pop 3: max(−∞, 3) = 3",
          body: "First of row 1: `max(−∞, 3) = 3`. Children 5 and 3 are queued behind 2.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "5", parent: 1, side: "L", state: "compare" },
                { label: "3", parent: 1, side: "R", state: "compare" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "−∞", op: "max", right: "3", result: "3" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "2", state: "active" },
                { key: "q[1]", value: "5", state: "new" },
                { key: "q[2]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: max(3, 2) = 3",
          body:
            "Second of row 1: `max(3, 2) = 3` - 2 does not beat 3, so `level_max` stays 3. Child 9 joins the queue.\n\nThis is the whole advantage: the maximum is decided as the row streams by.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", left: "3", op: "max", right: "2", result: "3" },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "5", state: "new" },
                { key: "q[1]", value: "3", state: "new" },
                { key: "q[2]", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 1 max is 3 → result [1, 3]",
          body: "Two pops done, append 3: `result = [1, 3]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "array", label: "result", values: [1, 3], indexLabels: ["row 0", "row 1"], states: { 1: "found" } },
          ],
        },
        {
          title: "Row 2: 5, then max(5, 3) = 5, max(5, 9) = 9",
          body:
            "Three pops, three folds. The first pop sets `level_max = max(−∞, 5) = 5`; then `max(5, 3) = 5`; then `max(5, 9) = 9`.\n\nNo children remain, so the queue empties after this row.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", state: "visited" },
                { label: "3", parent: 1, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", left: "5", op: "max", right: "3", result: "5" },
            { kind: "calc", left: "5", op: "max", right: "9", result: "9" },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Append 9 → return [1, 3, 9]",
          body:
            "`result = [1, 3, 9]`. The queue is empty, the outer loop ends, and the accumulated maxima are returned.\n\nEach node was popped once and folded once: O(n) time, and the queue never holds more than one level - O(width) extra space.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 9], indexLabels: ["row 0", "row 1", "row 2"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "[1, 3, 9]",
              sub: "O(n) time · O(w) queue space",
            },
          ],
        },
      ],
    },
  ],
};
