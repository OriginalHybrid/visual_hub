import type { Lesson } from "../../lib/types";

export const printBinaryTree: Lesson = {
  question: 655,
  statement:
    "Given the root of a binary tree, return a string matrix that lays the tree out on a grid. The grid has `h` rows and `w = 2^h - 1` columns, where `h` is the tree's height. The root is placed in the middle of row 0, and each child is placed in the middle of the half-range its parent hands to it. Every empty slot is an empty string.",
  example: {
    input: "root = [1,2]",
    output: '[["","1",""],["2","",""]]',
    explanation: "Height 2 → width 3. Root 1 sits at (0, 1); its only child 2 sits at (1, 0).",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Matrix", "Binary Tree"],
  approaches: [
    {
      id: "bfs-offsets",
      name: "Level order with offsets",
      tagline: "Measure the tree, then place each node and spread its children half a row-gap away.",
      time: "O(h·2^h)",
      space: "O(h·2^h)",
      pseudocode: [
        "h = height(root)",
        "w = 2 ** h - 1",
        'grid = [[""] * w for _ in range(h)]',
        "queue = [(root, 0, (w - 1) // 2)]",
        "while queue:",
        "    node, row, col = queue.pop(0)",
        "    grid[row][col] = str(node.val)",
        "    gap = 2 ** (h - row - 1) // 2",
        "    if node.left:  queue.append((node.left, row + 1, col - gap))",
        "    if node.right: queue.append((node.right, row + 1, col + gap))",
        "return grid",
      ],
      code: `def print_tree(root):
    def height(node):
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))

    h = height(root)
    w = 2 ** h - 1
    grid = [[""] * w for _ in range(h)]
    queue = [(root, 0, (w - 1) // 2)]
    while queue:
        node, row, col = queue.pop(0)
        grid[row][col] = str(node.val)
        gap = 2 ** (h - row - 1) // 2
        if node.left:
            queue.append((node.left, row + 1, col - gap))
        if node.right:
            queue.append((node.right, row + 1, col + gap))
    return grid`,
      steps: [
        {
          title: "Height of [1,2] is 2",
          body:
            "The grid needs one row per level. `height(1) = 1 + max(height(2), height(None))`, and `height(2) = 1 + max(0, 0)` - a leaf is 1. So `max(1, 0) + 1 = 2` rows.\n\nThe tree itself is just two nodes: 1 is the root and 2 is its left child.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
              ],
              caption: "1 is the root · 2 is its left child",
            },
            { kind: "calc", label: "height", left: "max(1, 0)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Width = 2^2 − 1 = 3",
          body:
            "Each level doubles the number of slots and adds one: `w = 2^h − 1 = 3`. The grid starts as 2 rows of 3 empty strings.\n\nFor h = 2 that is exactly the three columns `0, 1, 2`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: [["", "", ""], ["", "", ""]], caption: "2 rows × 3 columns, all empty" },
            { kind: "calc", left: "2 ** 2", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "h", value: "2" }, { name: "w", value: "3" }] },
          ],
        },
        {
          title: "Root column: (3 − 1) // 2 = 1",
          body:
            "The root is centered: `(w − 1) // 2 = 2 // 2 = 1`. The queue starts with the root, row 0, column 1.\n\nOnly the coordinates are computed here - the cell is not written yet.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "", ""], ["", "", ""]],
              states: { "0,1": "active" },
              caption: "target slot (row 0, col 1)",
            },
            { kind: "calc", left: "3 − 1", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "queue", value: "[(1, 0, 1)]" }] },
          ],
        },
        {
          title: "Write 1 at (0,1)",
          body:
            "Pop `(1, 0, 1)` and write `\"1\"` into `grid[0][1]`. The root is placed - an array cell becomes a real character in the grid.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "node", value: "1" }, { name: "row", value: "0" }, { name: "col", value: "1" }] },
          ],
        },
        {
          title: "Gap on row 0 = 1",
          body:
            "Children sit half of this row's spacing away. Row 0 slots are `2^(h−row−1) = 2` apart, so `gap = 2 // 2 = 1`.\n\nLeft child → `col − gap`, right child → `col + gap`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found" },
              caption: "row 0: spacing 2 · gap 1",
            },
            { kind: "calc", left: "2 ** 1", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "row", value: "0" }, { name: "gap", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Left child → col 1 − 1 = 0",
          body:
            "Node 1 has a left child 2, so its column is computed first: `1 − 1 = 0`. It is enqueued as `(2, 1, 0)`.\n\nThere is no right child, so `col + gap` is never used.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found", "1,0": "active" },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "queue", value: "[(2, 1, 0)]" }] },
          ],
        },
        {
          title: "Write 2 at (1,0)",
          body:
            "Pop `(2, 1, 0)` and write `\"2\"` into `grid[1][0]`. Node 2 is a leaf, so no children are enqueued - the queue empties.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "tree",
              label: "root",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "The queue is empty, so every node has been placed. Return the 2 × 3 grid.\n\nCost: the grid has `h·2^h` cells, and each node is processed once - the output size dominates.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["","1",""],["2","",""]]',
              sub: "h = 2 · w = 3",
            },
          ],
        },
      ],
    },
    {
      id: "path-index",
      name: "Path index formula",
      tagline: "At depth d the k-th node always sits at column (2k+1)·2^(h−d−1) − 1 - no ranges needed.",
      time: "O(h·2^h)",
      space: "O(h·2^h)",
      pseudocode: [
        "h = height(root)",
        'grid = [[""] * (2 ** h - 1) for _ in range(h)]',
        "def place(node, depth, k):",
        "    if not node: return",
        "    col = (2 * k + 1) * 2 ** (h - depth - 1) - 1",
        "    grid[depth][col] = str(node.val)",
        "    place(node.left,  depth + 1, 2 * k)",
        "    place(node.right, depth + 1, 2 * k + 1)",
        "place(root, 0, 0)",
        "return grid",
      ],
      code: `def print_tree(root):
    def height(node):
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))

    h = height(root)
    grid = [[""] * (2 ** h - 1) for _ in range(h)]

    def place(node, depth, k):
        if not node:
            return
        col = (2 * k + 1) * 2 ** (h - depth - 1) - 1
        grid[depth][col] = str(node.val)
        place(node.left, depth + 1, 2 * k)
        place(node.right, depth + 1, 2 * k + 1)

    place(root, 0, 0)
    return grid`,
      steps: [
        {
          title: "k is a heap-style index",
          body:
            "Number the nodes like a heap: root `k = 0`, left child `2k`, right child `2k + 1`. At depth `d` there are `2^d` possible positions, numbered `k = 0 ... 2^d − 1`.\n\nFor [1,2]: root is `(depth 0, k 0)` and 2 is `(depth 1, k 0)`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: [
                { label: "1", state: "active", tag: "d0 · k0" },
                { label: "2", parent: 0, side: "L", state: "visited", tag: "d1 · k0" },
              ],
            },
            { kind: "matrix", label: "grid", rows: [["", "", ""], ["", "", ""]], caption: "h = 2 rows · w = 3 columns" },
          ],
        },
        {
          title: "Width = 2^2 − 1 = 3",
          body:
            "The height is 2, so the grid is 2 rows of `2^2 − 1 = 3` columns. Depth 0 has one slot, depth 1 has two.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: [["", "", ""], ["", "", ""]] },
            { kind: "calc", left: "2 ** 2", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Root: (2·0 + 1)·2^1 − 1 = 1",
          body:
            "Plug `depth = 0, k = 0` into the formula: `(2k + 1)` picks an odd multiple and `2^(h−depth−1)` is the spacing at this depth - `2^1 = 2`. So `1·2 − 1 = 1`.\n\nThis is the column, computed before anything is written.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "", ""], ["", "", ""]],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "(2·0 + 1)·2^1", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "k", value: "0" }] },
          ],
        },
        {
          title: "Write 1 at (0,1)",
          body: "`grid[0][1] = \"1\"`. Then recurse: left gets `k = 2·0 = 0`, right gets `k = 2·0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found" },
            },
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "place(2, depth=1, k=0)", state: "active" },
                { name: "place(1, depth=0, k=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left child: 1·2^0 − 1 = 0",
          body:
            "For 2: `depth = 1, k = 0`. The spacing halves to `2^(2−1−1) = 2^0 = 1`, so the column is `1·1 − 1 = 0`.\n\nEven without knowing the parent's column, the formula lands exactly one slot to the left.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found", "1,0": "active" },
            },
            { kind: "calc", left: "(2·0 + 1)·2^0", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Write 2 at (1,0)",
          body:
            "`grid[1][0] = \"2\"`. Node 2 is a leaf, so both recursive calls receive `None` and return immediately.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "tree",
              label: "root",
              nodes: [
                { label: "1", state: "found", tag: "d0 · k0" },
                { label: "2", parent: 0, side: "L", state: "found", tag: "d1 · k0" },
              ],
            },
          ],
        },
        {
          title: "Right slot: col 2, but node is None",
          body:
            "Back at the root, the right call is `place(None, depth=1, k=1)`. The formula would give `(2·1 + 1)·2^0 − 1 = 2` - a valid column - but the first check `if not node: return` stops it.\n\nSo column 2 exists and stays empty. That is the difference between the grid and the tree.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found", "1,2": "muted" },
              caption: "the slot at (1,2) is never written",
            },
            { kind: "calc", left: "(2·1 + 1)·2^0", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Contrast: deeper tree [1,2,3,null,4]",
          body:
            "With h = 3 the spacing is 4 at depth 0, 2 at depth 1, 1 at depth 2. Node 3 is `(depth 1, k 1)` → `3·2 − 1 = 5`. Node 4 is `(depth 2, k 1)` → `3·1 − 1 = 2`.\n\nNote 4 sits at column 2, left of 3 at column 5 - the k index already encodes the path.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "1", "", "", ""],
                ["", "2", "", "", "", "3", ""],
                ["", "", "4", "", "", "", ""],
              ],
              states: { "0,3": "found", "1,1": "found", "1,5": "found", "2,2": "found" },
              caption: "h = 3 · w = 7",
            },
            { kind: "calc", label: "node 3", left: "(2·1 + 1)·2^1", op: "−", right: "1", result: "5" },
            { kind: "calc", label: "node 4", left: "(2·1 + 1)·2^0", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Return the grid",
          body:
            "Every real node was written at its formula column; the missing ones left their slots empty. Return the grid. Each node is visited once and the grid costs `h·2^h` memory.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["","1",""],["2","",""]]',
              sub: "O(h·2^h) time · O(h·2^h) space",
            },
          ],
        },
      ],
    },
    {
      id: "recursive-bounds",
      name: "Recursive range placement",
      tagline: "Hand each node a [left, right] range: it takes the middle and passes the two halves down.",
      time: "O(h·2^h)",
      space: "O(h·2^h)",
      pseudocode: [
        "h = height(root)",
        "w = 2 ** h - 1",
        'grid = [[""] * w for _ in range(h)]',
        "def place(node, row, left, right):",
        "    if not node: return",
        "    mid = (left + right) // 2",
        "    grid[row][mid] = str(node.val)",
        "    place(node.left,  row + 1, left, mid - 1)",
        "    place(node.right, row + 1, mid + 1, right)",
        "place(root, 0, 0, w - 1)",
        "return grid",
      ],
      code: `def print_tree(root):
    def height(node):
        if not node:
            return 0
        return 1 + max(height(node.left), height(node.right))

    h = height(root)
    w = 2 ** h - 1
    grid = [[""] * w for _ in range(h)]

    def place(node, row, left, right):
        if not node:
            return
        mid = (left + right) // 2
        grid[row][mid] = str(node.val)
        place(node.left, row + 1, left, mid - 1)
        place(node.right, row + 1, mid + 1, right)

    place(root, 0, 0, w - 1)
    return grid`,
      steps: [
        {
          title: "Height 2 → width 3",
          body:
            "Again measure first: two levels, so `w = 2^2 − 1 = 3`. The grid is empty until a node claims its middle slot.\n\nThe key idea of this approach: a node never computes a column from a formula - its range already tells it where the middle is.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: [["", "", ""], ["", "", ""]] },
            { kind: "calc", left: "2 ** 2", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "h", value: "2" }, { name: "w", value: "3" }] },
          ],
        },
        {
          title: "Root owns [0..2]",
          body:
            "Start with `place(root, row=0, left=0, right=2)` - the root owns the entire first row. Every call receives the range it is allowed to occupy.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "", ""], ["", "", ""]],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "row 0 · range [0..2]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "place(1, row=0, [0..2])", state: "active" }],
            },
          ],
        },
        {
          title: "Mid = (0 + 2) // 2 = 1",
          body:
            "The middle of the range is the node's column: `(0 + 2) // 2 = 1`. Computed first, written next.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "", ""], ["", "", ""]],
              states: { "0,1": "active" },
            },
            { kind: "calc", left: "0 + 2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Write 1 at (0,1)",
          body: "`grid[0][1] = \"1\"`. The root is placed exactly in the center of its range.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found" },
            },
          ],
        },
        {
          title: "Hand out the halves",
          body:
            "The left child gets `[left..mid−1] = [0..0]`, the right child gets `[mid+1..right] = [2..2]`. The parent's column is excluded - each child lives strictly on one side.\n\nLeft is called first, so it goes on top of the stack.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found", "1,0": "compare", "1,2": "muted" },
              caption: "left half [0..0] · right half [2..2]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2, row=1, [0..0])", state: "active" },
                { name: "place(1, row=0, [0..2])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mid = (0 + 0) // 2 = 0",
          body: "For the left child the range is a single slot, so the middle is 0: `(0 + 0) // 2 = 0`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["", "", ""]],
              states: { "0,1": "found", "1,0": "active" },
            },
            { kind: "calc", left: "0 + 0", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Write 2 at (1,0)",
          body:
            "`grid[1][0] = \"2\"`. Its two child ranges `[0..−1]` and `[1..0]` are empty, so those calls return immediately at the `if not node` check.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "place(2, row=1, [0..0])", state: "returning" },
                { name: "place(1, row=0, [0..2])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right range [2..2] has no node",
          body:
            "Back at the root, the right call is `place(None, row=1, [2..2])`. The range is valid, but the node is `None`, so nothing is written - `(1,2)` stays empty.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found", "1,2": "muted" },
              caption: "range exists · node is None",
            },
          ],
        },
        {
          title: "Contrast: [1,2,3,null,4]",
          body:
            "With h = 3 the root range is `[0..6]` → mid 3. Node 2 gets `[0..2]` → mid 1, and 4 gets `[2..2]` → mid 2. Node 3 gets `[4..6]` → mid 5.\n\nNotice how each range shrinks by exactly the parent's column - no powers of two anywhere.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "1", "", "", ""],
                ["", "2", "", "", "", "3", ""],
                ["", "", "4", "", "", "", ""],
              ],
              states: { "0,3": "found", "1,1": "found", "1,5": "found", "2,2": "found" },
              caption: "root [0..6] · 2 [0..2] · 4 [2..2] · 3 [4..6]",
            },
          ],
        },
        {
          title: "Return the grid",
          body:
            "All calls returned, every node was written once. Return the grid.\n\nTime and space are both O(h·2^h) - dominated by the output grid, not by the tree walk.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [["", "1", ""], ["2", "", ""]],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["","1",""],["2","",""]]',
              sub: "O(h·2^h) time · O(h·2^h) space",
            },
          ],
        },
      ],
    },
  ],
};
