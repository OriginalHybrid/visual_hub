import type { Lesson } from "../../lib/types";

export const binaryTreeVerticalOrder: Lesson = {
  question: 314,
  statement:
    "Given the `root` of a binary tree, return its vertical order traversal as a list of columns. Columns are ordered from leftmost to rightmost, and inside one column nodes are ordered from top to bottom.",
  example: {
    input: "root = [3,9,20,null,null,15,7]",
    output: "[[9],[3,15],[20],[7]]",
    explanation:
      "The tree is 3 at the root, children 9 (left) and 20 (right); 20 has children 15 (left) and 7 (right). Column -1 holds 9, column 0 holds 3 then 15, column 1 holds 20, column 2 holds 7.",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "dfs-sort",
      name: "DFS + sort",
      tagline: "Record (column, row, value) for every node, then sort and group. Simple and correct, but the sort costs extra.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "entries = []",
        "dfs(node, row, col):",
        "    if node is None: return",
        "    entries.append((col, row, node.val))",
        "    dfs(node.left, row + 1, col - 1)",
        "    dfs(node.right, row + 1, col + 1)",
        "dfs(root, 0, 0)",
        "entries.sort()",
        "group entries by column",
        "return the groups, left to right",
      ],
      code: `def vertical_order(root):
    entries = []

    def dfs(node, row, col):
        if node is None:
            return
        entries.append((col, row, node.val))
        dfs(node.left, row + 1, col - 1)
        dfs(node.right, row + 1, col + 1)

    dfs(root, 0, 0)
    entries.sort()
    groups = {}
    for col, row, val in entries:
        groups.setdefault(col, []).append(val)
    return [groups[c] for c in sorted(groups)]`,
      steps: [
        {
          title: "Root gets row 0, col 0",
          body:
            "Vertical order needs two coordinates per node: `row` (how deep - top to bottom) and `col` (horizontal position). The root starts at `(row 0, col 0)`.\n\nFrom a parent at column `c`, the left child sits at `c - 1` and the right child at `c + 1`. The DFS walks every node and records one triple per node.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(3)", args: "row=0 · col=0", state: "active" }] },
            { kind: "vars", items: [{ name: "row", value: "0" }, { name: "col", value: "0" }] },
          ],
        },
        {
          title: "Record 3 - children move ±1",
          body:
            "Append `(col, row, val) = (0, 0, 3)` to `entries`. Before recursing, compute where the children will land: `0 - 1 = -1` for the left child and `0 + 1 = +1` for the right child.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "entries grouped by col", entries: [{ key: "0", value: "(row 0) 3", state: "new" }] },
            { kind: "calc", label: "left child col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "right child col", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Left child 9 → column -1",
          body:
            "The left call is `dfs(9, row 1, col -1)`, so 9 is recorded as `(-1, 1, 9)`. 9 is a leaf - both children are `None` - so this branch returns immediately.",
          pseudoLine: 5,
          codeLine: 8,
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
                { name: "dfs(9)", args: "row=1 · col=-1", state: "active" },
                { name: "dfs(3)", args: "row=0 · col=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "entries grouped by col",
              entries: [
                { key: "-1", value: "(row 1) 9", state: "new" },
                { key: "0", value: "(row 0) 3" },
              ],
            },
          ],
        },
        {
          title: "Right child 20 → column +1",
          body:
            "Back at the root, the right call gets `col = +1`: `dfs(20, 1, 1)` records `(1, 1, 20)`. Then 20 computes its own children's columns: `1 - 1 = 0` and `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(20)", args: "row=1 · col=1", state: "active" },
                { name: "dfs(3)", args: "row=0 · col=0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "entries grouped by col", entries: [{ key: "-1", value: "(row 1) 9" }, { key: "0", value: "(row 0) 3" }, { key: "1", value: "(row 1) 20", state: "new" }] },
            { kind: "calc", label: "left child col", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "right child col", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "15 joins column 0",
          body:
            "The left child of 20 is 15, at `col = 0` and `row = 2`, so entries get `(0, 2, 15)`. Column 0 now holds two values - 3 from row 0 and 15 from row 2 - and the row number is what will keep them in the right order.",
          pseudoLine: 5,
          codeLine: 8,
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
                { name: "dfs(15)", args: "row=2 · col=0", state: "active" },
                { name: "dfs(20)", args: "row=1 · col=1", state: "waiting" },
                { name: "dfs(3)", args: "row=0 · col=0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "entries grouped by col", entries: [{ key: "-1", value: "(row 1) 9" }, { key: "0", value: "3 (row 0), 15 (row 2)", state: "new" }, { key: "1", value: "(row 1) 20" }] },
          ],
        },
        {
          title: "7 lands in column +2",
          body:
            "The right child of 20 gets `(1 + 1) = 2`: `dfs(7, 2, 2)` records `(2, 2, 7)`. That is the rightmost column, so the DFS is done.\n\nAll five triples, in the order they were recorded: `(0,0,3)`, `(-1,1,9)`, `(1,1,20)`, `(0,2,15)`, `(2,2,7)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "active" },
            },
            {
              kind: "array",
              label: "entries (insertion order)",
              values: ["(0,0,3)", "(-1,1,9)", "(1,1,20)", "(0,2,15)", "(2,2,7)"],
              caption: "(col, row, val)",
            },
          ],
        },
        {
          title: "Sort by column, then row",
          body:
            "`entries.sort()` compares tuples left to right: column first, then row. Column 0's two entries are reordered so that 3 (row 0) comes before 15 (row 2).\n\nThis sort is exactly what makes the approach O(n log n) instead of O(n).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "before sort",
              values: ["(0,0,3)", "(-1,1,9)", "(1,1,20)", "(0,2,15)", "(2,2,7)"],
            },
            {
              kind: "array",
              label: "after sort",
              values: ["(-1,1,9)", "(0,0,3)", "(0,2,15)", "(1,1,20)", "(2,2,7)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Group equal columns",
          body:
            "Walk the sorted list and append each value to the bucket for its column: `groups[-1] = [9]`, `groups[0] = [3, 15]`, `groups[1] = [20]`, `groups[2] = [7]`.\n\nBecause the list is sorted by (col, row), each bucket is automatically top to bottom.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "-1", value: "[9]", state: "new" },
                { key: "0", value: "[3, 15]", state: "new" },
                { key: "1", value: "[20]", state: "new" },
                { key: "2", value: "[7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the groups in column order",
          body:
            "Sorted keys give the columns from left to right, so the answer is `[[9], [3, 15], [20], [7]]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "-1", value: "[9]", state: "found" },
                { key: "0", value: "[3, 15]", state: "found" },
                { key: "1", value: "[20]", state: "found" },
                { key: "2", value: "[7]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[[9], [3, 15], [20], [7]]", sub: "columns -1, 0, 1, 2" },
          ],
        },
      ],
    },
    {
      id: "bfs-map",
      name: "BFS + column map",
      tagline: "Visit level by level so each column is filled top to bottom, then sort the column keys.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "cols = {}",
        "queue = deque([(root, 0)])",
        "while queue:",
        "    node, col = queue.popleft()",
        "    cols[col].append(node.val)",
        "    for child, c in ((left, col-1), (right, col+1)):",
        "        if child: queue.append((child, c))",
        "return [cols[c] for c in sorted(cols)]",
      ],
      code: `from collections import deque

def vertical_order(root):
    if root is None:
        return []
    cols = {}
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        cols.setdefault(col, []).append(node.val)
        for child, c in ((node.left, col - 1), (node.right, col + 1)):
            if child:
                queue.append((child, c))
    return [cols[c] for c in sorted(cols)]`,
      steps: [
        {
          title: "BFS queue starts at the root",
          body:
            "Breadth-first search visits nodes level by level, which is exactly top to bottom. Each queue item is a `(node, col)` pair - the column travels with the node.\n\nInitialize the queue with `(3, 0)` and an empty map `cols`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "array", label: "queue", values: ["(3, 0)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "hash", label: "cols", entries: [], emptyHint: "nothing recorded yet" },
          ],
        },
        {
          title: "Pop 3 → append to column 0",
          body:
            "`popleft()` gives `(3, 0)`, so 3 is appended to `cols[0]`. Before pushing children, compute their columns: `0 - 1 = -1` and `0 + 1 = +1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited" },
            },
            { kind: "array", label: "queue", values: [], caption: "popped 3 - the children are pushed next" },
            { kind: "hash", label: "cols", entries: [{ key: "0", value: "[3]", state: "new" }] },
            { kind: "calc", label: "left child col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "right child col", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Push 9 and 20",
          body:
            "Both children exist, so the queue receives `(9, -1)` and `(20, +1)`. FIFO order means 9 is popped before 20 - the next level is processed left to right.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "queue", values: ["(9, -1)", "(20, 1)"], pointers: [{ name: "front", index: 0 }], states: { 0: "active" } },
            { kind: "hash", label: "cols", entries: [{ key: "0", value: "[3]" }] },
          ],
        },
        {
          title: "Pop 9 → column -1 gets 9",
          body:
            "`(9, -1)` leaves the queue and 9 is appended to `cols[-1]`. 9 has no children, so the `if child:` check skips both `None`s and nothing new is pushed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            { kind: "array", label: "queue", values: ["(20, 1)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "hash", label: "cols", entries: [{ key: "-1", value: "[9]", state: "new" }, { key: "0", value: "[3]" }] },
          ],
        },
        {
          title: "Pop 20 → column 1 gets 20",
          body:
            "20 is appended to `cols[1]`. Compute the children columns from `col = 1`: `1 - 1 = 0` for 15 and `1 + 1 = 2` for 7.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active" },
            },
            { kind: "array", label: "queue", values: [], caption: "popped 20 - both children are pushed next" },
            { kind: "hash", label: "cols", entries: [{ key: "-1", value: "[9]" }, { key: "0", value: "[3]" }, { key: "1", value: "[20]", state: "new" }] },
            { kind: "calc", label: "left child col", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "right child col", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Push 15 and 7",
          body:
            "The queue becomes `[(15, 0), (7, 2)]`. Notice 15 is at row 2 yet is appended to column 0 after 3 - BFS still processes rows in increasing order, so every column stays top to bottom.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "compare", 6: "compare" },
            },
            { kind: "array", label: "queue", values: ["(15, 0)", "(7, 2)"], pointers: [{ name: "front", index: 0 }], states: { 0: "active" } },
          ],
        },
        {
          title: "Drain the queue: 15 then 7",
          body:
            "Pop 15: append to `cols[0]` → `[3, 15]`; no children. Pop 7: append to `cols[2]` → `[7]`; no children.\n\nThe queue is empty and every node has been placed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "array", label: "queue", values: [] },
            {
              kind: "hash",
              label: "cols",
              entries: [
                { key: "-1", value: "[9]" },
                { key: "0", value: "[3, 15]", state: "new" },
                { key: "1", value: "[20]" },
                { key: "2", value: "[7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the keys and return",
          body:
            "The map keys are -1, 0, 1, 2 - sorting them puts the columns left to right: `[[9], [3, 15], [20], [7]]`.\n\nBFS already guaranteed the top-to-bottom order inside each column; only the keys need ordering.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "cols (sorted keys)",
              entries: [
                { key: "-1", value: "[9]", state: "found" },
                { key: "0", value: "[3, 15]", state: "found" },
                { key: "1", value: "[20]", state: "found" },
                { key: "2", value: "[7]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[[9], [3, 15], [20], [7]]" },
          ],
        },
      ],
    },
    {
      id: "bfs-offsets",
      name: "BFS + column offsets",
      tagline: "Track the leftmost and rightmost column during BFS, then index every column directly - no key sort at all.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cols, lo, hi = {}, 0, 0",
        "queue = deque([(root, 0)])",
        "while queue:",
        "    node, col = queue.popleft()",
        "    cols[col].append(node.val)",
        "    lo, hi = min(lo, col), max(hi, col)",
        "    push children at col-1 and col+1",
        "result = [[] for _ in range(hi - lo + 1)]",
        "for col, values in cols.items():",
        "    result[col - lo] = values",
        "return result",
      ],
      code: `from collections import deque

def vertical_order(root):
    if root is None:
        return []
    cols, lo, hi = {}, 0, 0
    queue = deque([(root, 0)])
    while queue:
        node, col = queue.popleft()
        cols.setdefault(col, []).append(node.val)
        lo, hi = min(lo, col), max(hi, col)
        for child, c in ((node.left, col - 1), (node.right, col + 1)):
            if child:
                queue.append((child, c))
    result = [[] for _ in range(hi - lo + 1)]
    for col, values in cols.items():
        result[col - lo] = values
    return result`,
      steps: [
        {
          title: "Columns span from lo to hi",
          body:
            "Instead of a dictionary plus a key sort, keep the current column range `[lo, hi]` while running BFS. The leftmost column ever seen is `lo`, the rightmost is `hi`.\n\nStart with the root at column 0, so `lo = hi = 0`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "array", label: "queue", values: ["(3, 0)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "0" }] },
          ],
        },
        {
          title: "Pop 3 → column 0",
          body:
            "3 is appended to `cols[0]`. Its column is 0, so the range does not change: `min(0, 0) = 0` and `max(0, 0) = 0`.\n\nThen compute where the children go: `0 - 1 = -1` and `0 + 1 = +1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "cols", entries: [{ key: "0", value: "[3]", state: "new" }] },
            { kind: "vars", items: [{ name: "lo", value: "min(0, 0) = 0" }, { name: "hi", value: "max(0, 0) = 0" }] },
            { kind: "calc", label: "left child col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "right child col", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Push both children",
          body:
            "The queue becomes `[(9, -1), (20, 1)]`. Nothing is dropped: every column that appears will be seen later, so the final `lo`/`hi` will cover all of them.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "array", label: "queue", values: ["(9, -1)", "(20, 1)"], pointers: [{ name: "front", index: 0 }], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop 9 → lo drops to -1",
          body:
            "9 lands in `cols[-1]`. Its column is -1, and `min(0, -1) = -1`, so `lo` moves left. `hi` is untouched: `max(0, -1) = 0`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            { kind: "hash", label: "cols", entries: [{ key: "-1", value: "[9]", state: "new" }, { key: "0", value: "[3]" }] },
            { kind: "vars", items: [{ name: "lo", value: "min(0, -1) = -1", state: "new" }, { name: "hi", value: "max(0, -1) = 0" }] },
          ],
        },
        {
          title: "Pop 20 → hi rises to 1",
          body:
            "20 lands in `cols[1]`, so `hi = max(0, 1) = 1`. Compute the children's columns: `1 - 1 = 0` and `1 + 1 = 2`, then push 15 and 7.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active" },
            },
            { kind: "hash", label: "cols", entries: [{ key: "-1", value: "[9]" }, { key: "0", value: "[3]" }, { key: "1", value: "[20]", state: "new" }] },
            { kind: "vars", items: [{ name: "lo", value: "-1" }, { name: "hi", value: "max(0, 1) = 1", state: "new" }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop 15 and 7 → hi = 2",
          body:
            "15 goes to column 0 and 7 to column 2. For 7: `max(1, 2) = 2`, so `hi` becomes 2. The queue is now empty.\n\nFinal range: `lo = -1`, `hi = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "visited", 6: "active" },
            },
            {
              kind: "hash",
              label: "cols",
              entries: [
                { key: "-1", value: "[9]" },
                { key: "0", value: "[3, 15]", state: "new" },
                { key: "1", value: "[20]" },
                { key: "2", value: "[7]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "-1" }, { name: "hi", value: "max(1, 2) = 2", state: "new" }] },
          ],
        },
        {
          title: "How many columns? 2 - (-1) + 1",
          body:
            "The width is `hi - lo + 1`. Compute it in two steps: `2 - (-1) = 3`, then `3 + 1 = 4`. So `result` is four empty lists.\n\nColumn `c` will live at index `c - lo`, which shifts -1 to index 0.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "hi - lo", left: "2", op: "−", right: "-1", result: "3" },
            { kind: "calc", label: "width", left: "3", op: "+", right: "1", result: "4" },
            { kind: "array", label: "result", values: ["[]", "[]", "[]", "[]"], indexLabels: [0, 1, 2, 3], caption: "index = col - lo" },
          ],
        },
        {
          title: "Place each column by offset",
          body:
            "For every column compute `col - lo` before assigning: `-1 - (-1) = 0`, `0 - (-1) = 1`, `1 - (-1) = 2`, `2 - (-1) = 3`.\n\nThen `result[index] = values` fills all four slots in one pass - no sorting.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "col -1", left: "-1", op: "−", right: "-1", result: "0" },
            { kind: "calc", label: "col 0", left: "0", op: "−", right: "-1", result: "1" },
            { kind: "calc", label: "col 2", left: "2", op: "−", right: "-1", result: "3" },
            {
              kind: "array",
              label: "result",
              values: ["[9]", "[3, 15]", "[20]", "[7]"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "index = col - lo",
            },
          ],
        },
        {
          title: "Return the offset array",
          body:
            "Every node was appended once and each column assigned once: O(n) time. The answer is `[[9], [3, 15], [20], [7]]`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[9]", "[3, 15]", "[20]", "[7]"],
              indexLabels: [-1, 0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "the small label is the original column",
            },
            { kind: "answer", label: "return", value: "[[9], [3, 15], [20], [7]]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
