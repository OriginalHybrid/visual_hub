import type { Lesson } from "../../lib/types";

export const verticalOrderTraversal: Lesson = {
  question: 987,
  statement:
    "Given the `root` of a binary tree, return its vertical order traversal: for every column index from left to right, the node values in that column. Within a column, nodes are ordered by row (top to bottom), and nodes that share the same row and column are ordered by value ascending.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "[[9], [3, 15], [20], [7]]",
    explanation:
      "Column -1 holds 9; column 0 holds 3 (row 0) then 15 (row 2); column 1 holds 20; column 2 holds 7.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Sorting", "Binary Tree"],
  approaches: [
    {
      id: "collect-triples-sort",
      name: "Collect triples + sort",
      tagline: "Walk the tree once, record (column, row, value) for every node, then one sort does all the ordering.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "triples = []",
        "def dfs(node, col, row):",
        "    if node is None: return",
        "    triples.append((col, row, node.val))",
        "    dfs(node.left,  col - 1, row + 1)",
        "    dfs(node.right, col + 1, row + 1)",
        "dfs(root, 0, 0)",
        "sort triples by (col, row, val)",
        "group triples by col → result",
        "return result",
      ],
      code: `def vertical_traversal(root):
    triples = []

    def dfs(node, col, row):
        if node is None:
            return
        triples.append((col, row, node.val))
        dfs(node.left, col - 1, row + 1)
        dfs(node.right, col + 1, row + 1)

    dfs(root, 0, 0)
    triples.sort()
    result, prev_col = [], None
    for col, row, val in triples:
        if col != prev_col:
            result.append([])
            prev_col = col
        result[-1].append(val)
    return result`,
      steps: [
        {
          title: "DFS from the root: col 0, row 0",
          body:
            "Every node gets a coordinate: `col` decreases going left and increases going right, `row` increases going down. The root starts at `(0, 0)`.\n\n`triples` will collect one `(col, row, val)` per node - the coordinate is stored *with* the value, so nothing is lost.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "five real nodes · null placeholders are not drawn",
            },
            { kind: "vars", items: [{ name: "col", value: "0" }, { name: "row", value: "0" }] },
            { kind: "matrix", label: "triples", rows: [], caption: "col · row · val" },
          ],
        },
        {
          title: "Record the root: (0, 0, 3)",
          body:
            "The coordinate is computed by the caller, so the visit itself just appends `(col, row, node.val)` = `(0, 0, 3)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "matrix", label: "triples", rows: [["0", "0", "3"]], caption: "col · row · val" },
          ],
        },
        {
          title: "Go left: col = 0 − 1 = −1",
          body:
            "A left child is one column to the left and one row down. Compute the new coordinate before recursing: `col = 0 - 1 = -1`, `row = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "row", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Record (−1, 1, 9)",
          body: "9 has no children in this tree, so the recursion returns to 3 right after this append.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "matrix",
              label: "triples",
              rows: [
                ["0", "0", "3"],
                ["−1", "1", "9"],
              ],
              states: { "1,0": "found" },
              caption: "col · row · val",
            },
          ],
        },
        {
          title: "Back to 3, go right: col = 0 + 1 = 1",
          body:
            "The right child mirrors the rule: `col = 0 + 1 = 1`, `row = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "row", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Record (1, 1, 20)",
          body: "20 is at column 1, row 1 - the only node in column 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "matrix",
              label: "triples",
              rows: [
                ["0", "0", "3"],
                ["−1", "1", "9"],
                ["1", "1", "20"],
              ],
              states: { "2,0": "found" },
              caption: "col · row · val",
            },
          ],
        },
        {
          title: "20's left child: col = 1 − 1 = 0",
          body:
            "15 goes back to column 0 even though it is deeper than the root. Column is a position, not a depth - that is exactly why row must be stored too.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "row", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Record (0, 2, 15)",
          body:
            "Now column 0 holds two triples: `(0, 0, 3)` and `(0, 2, 15)`. They differ in row, so row will decide their order later.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "matrix",
              label: "triples",
              rows: [
                ["0", "0", "3"],
                ["−1", "1", "9"],
                ["1", "1", "20"],
                ["0", "2", "15"],
              ],
              states: { "3,0": "found" },
              caption: "col · row · val",
            },
          ],
        },
        {
          title: "20's right child: col = 1 + 1 = 2",
          body:
            "`col = 1 + 1 = 2`, `row = 2`, so 7 is recorded as `(2, 2, 7)`. That is the last node - all five triples are collected.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "col", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "triples",
              rows: [
                ["0", "0", "3"],
                ["−1", "1", "9"],
                ["1", "1", "20"],
                ["0", "2", "15"],
                ["2", "2", "7"],
              ],
              states: { "4,0": "found" },
              caption: "col · row · val",
            },
          ],
        },
        {
          title: "Sort by (col, row, val)",
          body:
            "Python compares tuples left to right, so column is the first key, row second, value last. `(−1, 1, 9)` beats `(0, 0, 3)` because `−1 < 0`; inside column 0, `(0, 0, 3)` beats `(0, 2, 15)` because `0 < 2`.\n\nOne sort fixes both the column order and the top-to-bottom order inside each column.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "before (visit order)",
              rows: [
                ["0", "0", "3"],
                ["−1", "1", "9"],
                ["1", "1", "20"],
                ["0", "2", "15"],
                ["2", "2", "7"],
              ],
            },
            {
              kind: "matrix",
              label: "after (sorted)",
              rows: [
                ["−1", "1", "9"],
                ["0", "0", "3"],
                ["0", "2", "15"],
                ["1", "1", "20"],
                ["2", "2", "7"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found" },
            },
            { kind: "vars", items: [{ name: "key", value: "(col, row, val)" }] },
          ],
        },
        {
          title: "Group equal columns",
          body:
            "Walk the sorted list and start a new output row whenever the column changes. Equal columns are now adjacent, so a single pass groups them.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "buckets",
              label: "result",
              buckets: [
                { label: "col −1", items: [{ value: "9", state: "new" }] },
                { label: "col 0", items: [{ value: "3", state: "new" }, { value: "15", state: "new" }] },
                { label: "col 1", items: [{ value: "20", state: "new" }] },
                { label: "col 2", items: [{ value: "7", state: "new" }] },
              ],
            },
          ],
        },
        {
          title: "Return the columns",
          body:
            "The result is `[[9], [3, 15], [20], [7]]`. Every node is recorded once and sorted once: O(n log n) time, O(n) space.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[9], [3, 15], [20], [7]],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[9], [3, 15], [20], [7]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-buckets",
      name: "BFS + column buckets",
      tagline: "Queue nodes with their coordinates: rows arrive already ordered, then each column is sorted by (row, value).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "buckets = {}",
        "queue = deque([(root, 0, 0)])",
        "while queue:",
        "    node, col, row = queue.popleft()",
        "    buckets[col].append((row, node.val))",
        "    if node.left:  queue.append((node.left,  col - 1, row + 1))",
        "    if node.right: queue.append((node.right, col + 1, row + 1))",
        "result = []",
        "for col in sorted(buckets):",
        "    result.append([val for row, val in sorted(buckets[col])])",
        "return result",
      ],
      code: `from collections import deque

def vertical_traversal(root):
    buckets = {}
    queue = deque([(root, 0, 0)])
    while queue:
        node, col, row = queue.popleft()
        buckets.setdefault(col, []).append((row, node.val))
        if node.left:
            queue.append((node.left, col - 1, row + 1))
        if node.right:
            queue.append((node.right, col + 1, row + 1))
    result = []
    for col in sorted(buckets):
        result.append([val for row, val in sorted(buckets[col])])
    return result`,
      steps: [
        {
          title: "Queue the root at (col 0, row 0)",
          body:
            "BFS visits nodes level by level. Each queue entry carries the node together with its column and row, so no recursion is needed.\n\n`buckets` maps a column to the list of `(row, value)` pairs seen in it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "(3 · col 0, row 0)", state: "active" }] },
            { kind: "hash", label: "buckets", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Pop 3 → buckets[0] = [(0, 3)]",
          body:
            "Take the front entry and store its row and value under column 0. Before pushing the children, compute their columns: `0 - 1 = -1` for 9 and `0 + 1 = 1` for 20, both at row 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "9's col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "20's col", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "buckets",
              label: "buckets",
              buckets: [{ label: "col 0", items: [{ value: "(0, 3)", state: "new" }] }],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(9 · col −1, row 1)" },
                { key: "q[1]", value: "(20 · col 1, row 1)" },
              ],
            },
          ],
        },
        {
          title: "Pop 9 → buckets[−1] = [(1, 9)]",
          body:
            "9 sits at column −1, row 1 - the only node in that column. It has no children, so the queue just shrinks.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "buckets",
              label: "buckets",
              buckets: [
                { label: "col 0", items: [{ value: "(0, 3)" }] },
                { label: "col −1", items: [{ value: "(1, 9)", state: "new" }] },
              ],
            },
            { kind: "hash", label: "queue after", entries: [{ key: "q[0]", value: "(20 · col 1, row 1)", state: "active" }] },
          ],
        },
        {
          title: "Pop 20 → buckets[1] = [(1, 20)]",
          body:
            "20 goes to column 1 at row 1. Its children are computed from `col = 1`: 15 goes to `1 - 1 = 0` and 7 to `1 + 1 = 2`, both at row 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "calc", label: "15's col", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "7's col", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "buckets",
              label: "buckets",
              buckets: [
                { label: "col 0", items: [{ value: "(0, 3)" }] },
                { label: "col −1", items: [{ value: "(1, 9)" }] },
                { label: "col 1", items: [{ value: "(1, 20)", state: "new" }] },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(15 · col 0, row 2)" },
                { key: "q[1]", value: "(7 · col 2, row 2)" },
              ],
            },
          ],
        },
        {
          title: "Pop 15 → column 0 gains row 2",
          body:
            "Column 0 now holds two entries: `(0, 3)` from the root and `(2, 15)`. They stay as pairs - the row must travel with the value.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "buckets",
              label: "buckets",
              buckets: [
                {
                  label: "col 0",
                  items: [
                    { value: "(0, 3)", state: "active" },
                    { value: "(2, 15)", state: "active" },
                  ],
                },
                { label: "col −1", items: [{ value: "(1, 9)" }] },
                { label: "col 1", items: [{ value: "(1, 20)" }] },
              ],
            },
          ],
        },
        {
          title: "Pop 7 → buckets[2] = [(2, 7)]",
          body:
            "The queue is empty after this pop, so the traversal is done. Four columns were touched: −1, 0, 1 and 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            {
              kind: "buckets",
              label: "buckets",
              buckets: [
                {
                  label: "col 0",
                  items: [
                    { value: "(0, 3)" },
                    { value: "(2, 15)" },
                  ],
                },
                { label: "col −1", items: [{ value: "(1, 9)" }] },
                { label: "col 1", items: [{ value: "(1, 20)" }] },
                { label: "col 2", items: [{ value: "(2, 7)", state: "new" }] },
              ],
            },
            { kind: "hash", label: "queue after", entries: [], emptyHint: "empty → stop" },
          ],
        },
        {
          title: "Column order: −1 < 0 < 1 < 2",
          body:
            "A dictionary has no order, so its keys are sorted first. That fixes the left-to-right order of the output rows.\n\nOnly after the columns are ordered does anything inside a column matter.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "column order", value: "−1, 0, 1, 2" },
                { name: "rows total", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "sorted columns",
              values: [-1, 0, 1, 2],
              caption: "one output row each",
            },
          ],
        },
        {
          title: "Sort each bucket by (row, value)",
          body:
            "Inside column 0 the pairs `(0, 3)` and `(2, 15)` are compared by row first: `0 < 2`, so 3 comes before 15.\n\nIf two nodes ever share the same row **and** column, the value breaks the tie - that is the only case where equal rows need the value sort.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "col 0 bucket",
              entries: [
                { key: "row 0", value: "3", state: "active" },
                { key: "row 2", value: "15", state: "active" },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "2", result: "True", verdict: "match", verdictText: "row decides → 3 before 15" },
            {
              kind: "matrix",
              label: "sorted result",
              rows: [[9], [3, 15], [20], [7]],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return the four columns",
          body:
            "Every node is queued once and each bucket is sorted independently: O(n log n) time, O(n) space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "matrix", label: "result", rows: [[9], [3, 15], [20], [7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[9], [3, 15], [20], [7]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-nested-dict",
      name: "DFS nested dictionary",
      tagline: "Sort small groups instead of all n triples: column → row → values, each key level sorted only when read.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "lookup = {}",
        "def dfs(node, col, row):",
        "    if node is None: return",
        "    lookup[col][row].append(node.val)",
        "    dfs(node.left,  col - 1, row + 1)",
        "    dfs(node.right, col + 1, row + 1)",
        "dfs(root, 0, 0)",
        "result = []",
        "for col in sorted(lookup):",
        "    column = []",
        "    for row in sorted(lookup[col]):",
        "        column += sorted(lookup[col][row])",
        "    result.append(column)",
        "return result",
      ],
      code: `from collections import defaultdict

def vertical_traversal(root):
    lookup = defaultdict(lambda: defaultdict(list))

    def dfs(node, col, row):
        if node is None:
            return
        lookup[col][row].append(node.val)
        dfs(node.left, col - 1, row + 1)
        dfs(node.right, col + 1, row + 1)

    dfs(root, 0, 0)
    result = []
    for col in sorted(lookup):
        column = []
        for row in sorted(lookup[col]):
            column.extend(sorted(lookup[col][row]))
        result.append(column)
    return result`,
      steps: [
        {
          title: "Call dfs(3, col 0, row 0)",
          body:
            "Same coordinates as before, but now they are used as **dictionary keys** instead of being stored in a tuple: `lookup[col][row]` is a list of values.\n\nNothing is sorted during the walk - sorting happens only when a level is read.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "col", value: "0" }, { name: "row", value: "0" }] },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Store 3: lookup[0][0] = [3]",
          body:
            "The value is appended at its coordinate. `lookup` grows lazily - the nested dictionaries are created on first use.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "lookup", entries: [{ key: "col 0", value: "row 0 → [3]", state: "new" }] },
          ],
        },
        {
          title: "Go left: col = 0 − 1 = −1, row 1",
          body:
            "Compute the child's coordinate first: `col = 0 - 1 = -1`, `row = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", label: "row", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Store 9: lookup[−1][1] = [9]",
          body:
            "9 gets its own column key. It has no children, so the call returns immediately.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "col 0", value: "row 0 → [3]" },
                { key: "col −1", value: "row 1 → [9]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back to 3, go right: col = 0 + 1 = 1",
          body: "`col = 0 + 1 = 1`, `row = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "row", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Store 20: lookup[1][1] = [20]",
          body: "Column 1 has a single node, so its list holds exactly one value.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "col 0", value: "row 0 → [3]" },
                { key: "col −1", value: "row 1 → [9]" },
                { key: "col 1", value: "row 1 → [20]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "20's left child: col = 1 − 1 = 0, row 2",
          body:
            "This child returns to column 0 - the column key already exists, so only a new **row** key is created under it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "col", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "row", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Store 15: lookup[0][2] = [15]",
          body:
            "Column 0 now has two rows: `row 0 → [3]` and `row 2 → [15]`. The nesting keeps them separate until read.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "col 0", value: "row 0 → [3] · row 2 → [15]", state: "active" },
                { key: "col −1", value: "row 1 → [9]" },
                { key: "col 1", value: "row 1 → [20]" },
              ],
            },
          ],
        },
        {
          title: "20's right child: col = 1 + 1 = 2 → store 7",
          body:
            "`col = 1 + 1 = 2`, `row = 2`, so `lookup[2][2] = [7]`. The walk is complete - every node is filed under its column and row.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            { kind: "calc", label: "col", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "col 0", value: "row 0 → [3] · row 2 → [15]" },
                { key: "col −1", value: "row 1 → [9]" },
                { key: "col 1", value: "row 1 → [20]" },
                { key: "col 2", value: "row 2 → [7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sorted columns: −1, 0, 1, 2",
          body:
            "Reading starts with the outer keys in order. That is the left-to-right order of the output rows.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted columns",
              values: [-1, 0, 1, 2],
              caption: "lookup keys, sorted",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Inside column 0: rows 0 then 2",
          body:
            "For each column the row keys are sorted: `0 < 2`, so `[3]` is emitted before `[15]`. If a row held several values they would be sorted too - that is the `sorted(...)` on the innermost list.\n\nColumn after column, the rows are glued together.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "2", result: "True", verdict: "match", verdictText: "row 0 before row 2" },
            {
              kind: "matrix",
              label: "result",
              rows: [[9], [3, 15], [20], [7]],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Return the columns",
          body:
            "Each node is stored once and each key level is sorted only when read: O(n log n) time, O(n) space. This is the reference solution's shape.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "result", rows: [[9], [3, 15], [20], [7]] },
            {
              kind: "answer",
              label: "return",
              value: "[[9], [3, 15], [20], [7]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
