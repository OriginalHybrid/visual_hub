import type { Lesson } from "../../lib/types";

export const createBinaryTreeFromDescriptions: Lesson = {
  question: 2196,
  statement:
    "You are given a 2D integer array `descriptions` where `descriptions[i] = [parent_i, child_i, isLeft_i]` says that `child_i` is the left child (`isLeft_i = 1`) or the right child (`isLeft_i = 0`) of `parent_i`. All values are unique and the triples describe exactly one binary tree - construct it and return its root.",
  example: {
    input: "descriptions = [[20,15,1],[20,17,0],[50,20,1],[50,80,0],[80,19,1]]",
    output: "[50, 20, 80, 15, 17, 19]",
    explanation:
      "50 is the root because it is never a child. 20 gets 15 on the left and 17 on the right; 80 gets 19 on the left.",
  },
  tags: ["Array", "Hash Table", "Tree", "Binary Tree"],
  approaches: [
    {
      id: "node-map",
      name: "Node map + children set",
      tagline: "Create a node per value on first sight, splice each edge in, and the value never used as a child is the root.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes, children = {}, set()",
        "for parent, child, is_left in descriptions:",
        "    p = nodes.setdefault(parent, TreeNode(parent))",
        "    c = nodes.setdefault(child, TreeNode(child))",
        "    if is_left: p.left = c",
        "    else:       p.right = c",
        "    children.add(child)",
        "root = next(v for v in nodes if v not in children)",
        "return root",
      ],
      code: `def create_binary_tree(descriptions):
    nodes, children = {}, set()
    for parent, child, is_left in descriptions:
        p = nodes.setdefault(parent, TreeNode(parent))
        c = nodes.setdefault(child, TreeNode(child))
        if is_left:
            p.left = c
        else:
            p.right = c
        children.add(child)
    root = next(v for v in nodes if v not in children)
    return root`,
      steps: [
        {
          title: "Two tables drive the build",
          body:
            "Each triple `[parent, child, isLeft]` is one edge. `nodes` maps a value to its `TreeNode`, and `children` collects every value that gets attached as somebody's child.\n\nWhoever never enters `children` must be the root - that is the whole trick for finding it at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              caption: "isLeft: 1 = left child, 0 = right child",
            },
            { kind: "hash", label: "nodes", entries: [], emptyHint: "no nodes yet" },
            { kind: "vars", items: [{ name: "children", value: "{}" }] },
          ],
        },
        {
          title: "First triple: create 20 and 15",
          body:
            "Take `[20, 15, 1]`. `setdefault` returns the existing node for a value or creates a fresh `TreeNode` - both values are new here, so two nodes appear.\n\nNothing is linked yet; the next step decides which slot 15 takes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "20", value: "TreeNode(20)", state: "active" },
                { key: "15", value: "TreeNode(15)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{}" }] },
          ],
        },
        {
          title: "isLeft = 1 → 20.left = 15",
          body:
            "`is_left` is 1, so 15 goes into 20's **left** slot. Then 15 is added to `children` - from now on it can never be the root.\n\n`children = {15}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "1,0": "visited", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "tree",
              label: "the tree so far",
              nodes: [
                { label: "20", state: "active" },
                { label: "15", parent: 0, side: "L", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{15}" }] },
          ],
        },
        {
          title: "20 → 17 goes right",
          body:
            "`[20, 17, 0]`: 20 already exists, 17 is new. `is_left = 0` sends 17 to the **right** slot, so 20 now has both children.\n\n`children = {15, 17}`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "2,0": "visited", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "tree",
              label: "the tree so far",
              nodes: [
                { label: "20", state: "active" },
                { label: "15", parent: 0, side: "L" },
                { label: "17", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{15, 17}" }] },
          ],
        },
        {
          title: "50 becomes 20's parent",
          body:
            "`[50, 20, 1]` creates 50 and links 20 as its left child. 20 keeps its own subtree - attaching a node as a child never touches its descendants.\n\n`children = {15, 17, 20}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "3,0": "found", "3,1": "active", "3,2": "found" },
            },
            {
              kind: "tree",
              label: "the tree so far",
              nodes: [
                { label: "50", state: "active" },
                { label: "20", parent: 0, side: "L" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{15, 17, 20}" }] },
          ],
        },
        {
          title: "50's right child is 80",
          body:
            "`[50, 80, 0]`: 80 is new and `is_left = 0` fills 50's right slot. Both of 50's children are now in place.\n\n`children = {15, 17, 20, 80}`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "4,0": "found", "4,1": "active", "4,2": "found" },
            },
            {
              kind: "tree",
              label: "the tree so far",
              nodes: [
                { label: "50", state: "active" },
                { label: "20", parent: 0, side: "L" },
                { label: "80", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{15, 17, 20, 80}" }] },
          ],
        },
        {
          title: "19 hangs under 80",
          body:
            "The last triple `[80, 19, 1]` makes 19 the left child of 80. Six nodes exist and five of them are children.\n\n`children = {15, 17, 19, 20, 80}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "5,0": "found", "5,1": "active", "5,2": "found" },
            },
            {
              kind: "tree",
              label: "the tree so far",
              nodes: [
                { label: "50" },
                { label: "20", parent: 0, side: "L" },
                { label: "80", parent: 0, side: "R" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
                { label: "19", parent: 2, side: "L", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "children", value: "{15, 17, 19, 20, 80}" }] },
          ],
        },
        {
          title: "The root is the missing value",
          body:
            "Compare the node values `{15, 17, 19, 20, 50, 80}` with `children`: every value except 50 appears as a child.\n\nSo the set difference leaves exactly `{50}` - 50 has no parent and must be the root.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "50", state: "found" },
                { label: "20", parent: 0, side: "L", state: "muted" },
                { label: "80", parent: 0, side: "R", state: "muted" },
                { label: "15", parent: 1, side: "L", state: "muted" },
                { label: "17", parent: 1, side: "R", state: "muted" },
                { label: "19", parent: 2, side: "L", state: "muted" },
              ],
              caption: "only 50 has no incoming edge",
            },
            {
              kind: "vars",
              items: [
                { name: "nodes", value: "{15, 17, 19, 20, 50, 80}" },
                { name: "children", value: "{15, 17, 19, 20, 80}" },
                { name: "difference", value: "{50}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return node 50",
          body:
            "Return the node stored for 50. Every triple was handled once, so the build costs `O(n)` time, and the tables hold at most `n` nodes: `O(n)` space.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the finished tree",
              nodes: [
                { label: "50", state: "found" },
                { label: "20", parent: 0, side: "L" },
                { label: "80", parent: 0, side: "R" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
                { label: "19", parent: 2, side: "L" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "TreeNode(50)",
              sub: "level order [50, 20, 80, 15, 17, 19]",
            },
          ],
        },
      ],
    },
    {
      id: "tables-bfs",
      name: "Child tables + BFS",
      tagline: "Store edges in left/right dictionaries, find the parentless value, then build the tree level by level with a queue.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left, right, has_parent = {}, {}, set()",
        "for parent, child, is_left in descriptions:",
        "    table = left if is_left else right",
        "    table[parent] = child",
        "    has_parent.add(child)",
        "root_val = next(v for v in left.keys() | right.keys()",
        "                if v not in has_parent)",
        "root, queue = TreeNode(root_val), [root]",
        "while queue:",
        "    node = queue.pop(0)",
        "    if node.val in left:",
        "        node.left = TreeNode(left[node.val]); queue.append(node.left)",
        "    if node.val in right:",
        "        node.right = TreeNode(right[node.val]); queue.append(node.right)",
        "return root",
      ],
      code: `def create_binary_tree(descriptions):
    left, right, has_parent = {}, {}, set()
    for parent, child, is_left in descriptions:
        table = left if is_left else right
        table[parent] = child
        has_parent.add(child)
    root_val = next(v for v in left.keys() | right.keys()
                    if v not in has_parent)
    root = TreeNode(root_val)
    queue = [root]
    while queue:
        node = queue.pop(0)
        if node.val in left:
            node.left = TreeNode(left[node.val])
            queue.append(node.left)
        if node.val in right:
            node.right = TreeNode(right[node.val])
            queue.append(node.right)
    return root`,
      steps: [
        {
          title: "Record edges in left / right tables",
          body:
            "A different bookkeeping: do not link nodes while reading - store each edge in a lookup table. `left[parent] = child` when `isLeft = 1`, otherwise `right[parent] = child`; `has_parent` collects the child values.\n\nFirst triple `[20, 15, 1]`: `left[20] = 15` and `has_parent = {15}`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "20", value: "15", state: "new" }],
            },
            { kind: "hash", label: "right", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "has_parent", value: "{15}" }] },
          ],
        },
        {
          title: "20's right child is 17",
          body:
            "`[20, 17, 0]` fills the other table: `right[20] = 17`. The two tables together remember both child slots.\n\n`has_parent = {15, 17}`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "20", value: "15", state: "muted" }],
            },
            {
              kind: "hash",
              label: "right",
              entries: [{ key: "20", value: "17", state: "new" }],
            },
            { kind: "vars", items: [{ name: "has_parent", value: "{15, 17}" }] },
          ],
        },
        {
          title: "50 is a parent on both sides",
          body:
            "Rows three and four both start with 50: `[50, 20, 1]` gives `left[50] = 20`, and `[50, 80, 0]` gives `right[50] = 80`. Both 20 and 80 join `has_parent`.\n\n`has_parent = {15, 17, 20, 80}`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: {
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "4,0": "active",
                "4,1": "active",
                "4,2": "active",
              },
            },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "20", value: "15", state: "muted" },
                { key: "50", value: "20", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "20", value: "17", state: "muted" },
                { key: "50", value: "80", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "has_parent", value: "{15, 17, 20, 80}" }] },
          ],
        },
        {
          title: "80 → 19 finishes the tables",
          body:
            "`[80, 19, 1]` adds `left[80] = 19`. Every description has been stored, and `has_parent` ends as `{15, 17, 19, 20, 80}`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "descriptions",
              rows: [
                ["parent", "child", "isLeft"],
                [20, 15, 1],
                [20, 17, 0],
                [50, 20, 1],
                [50, 80, 0],
                [80, 19, 1],
              ],
              states: { "5,0": "active", "5,1": "active", "5,2": "active" },
            },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "20", value: "15", state: "muted" },
                { key: "50", value: "20", state: "muted" },
                { key: "80", value: "19", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "20", value: "17", state: "muted" },
                { key: "50", value: "80", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "has_parent", value: "{15, 17, 19, 20, 80}" }] },
          ],
        },
        {
          title: "Root = key without a parent",
          body:
            "Candidate values are the keys of `left` and `right`: `{20, 50, 80}`. Removing everything in `has_parent` leaves only 50.\n\n`root_val = 50`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "50", state: "found" },
                { label: "20", parent: 0, side: "L", state: "muted" },
                { label: "80", parent: 0, side: "R", state: "muted" },
                { label: "15", parent: 1, side: "L", state: "muted" },
                { label: "17", parent: 1, side: "R", state: "muted" },
                { label: "19", parent: 2, side: "L", state: "muted" },
              ],
              caption: "50 is the only value that is never a child",
            },
            {
              kind: "vars",
              items: [
                { name: "keys", value: "{20, 50, 80}" },
                { name: "has_parent", value: "{15, 17, 19, 20, 80}" },
                { name: "root_val", value: "50", state: "found" },
              ],
            },
          ],
        },
        {
          title: "BFS queue starts at 50",
          body:
            "Build the root node and seed a queue with it. The queue always holds nodes whose children have not been attached yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [{ label: "50", state: "active" }],
            },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "50", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "Pop 50 → attach 20 and 80",
          body:
            "Pop the front node, 50. `50 in left` creates 20 and appends it, then `50 in right` creates 80 and appends it.\n\nQueue: `[20, 80]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "50", state: "visited" },
                { label: "20", parent: 0, side: "L", state: "found" },
                { label: "80", parent: 0, side: "R", state: "found" },
              ],
            },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "20", state: "active" }, { value: "80" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "Pop 20 → attach 15 and 17",
          body:
            "20 is next. Its left-table entry is 15 and its right-table entry is 17, so both nodes are created and queued.\n\nQueue: `[80, 15, 17]`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "50" },
                { label: "20", parent: 0, side: "L", state: "visited" },
                { label: "80", parent: 0, side: "R" },
                { label: "15", parent: 1, side: "L", state: "found" },
                { label: "17", parent: 1, side: "R", state: "found" },
              ],
            },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "80", state: "active" }, { value: "15" }, { value: "17" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "Pop 80 → attach 19",
          body:
            "80 has only a left-table entry, 19, so only the left child is created. Nothing is added for its right side.\n\nQueue: `[15, 17, 19]` - all leaves now.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "50" },
                { label: "20", parent: 0, side: "L" },
                { label: "80", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
                { label: "19", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "15", state: "active" }, { value: "17" }, { value: "19" }],
              frontLabel: "front",
              backLabel: "back",
            },
          ],
        },
        {
          title: "Queue empty → return the root",
          body:
            "Each leaf pop attaches nothing, so the queue drains and the root already owns the whole tree. Every description was read once and every node queued once: `O(n)` time and space.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the finished tree",
              nodes: [
                { label: "50", state: "found" },
                { label: "20", parent: 0, side: "L" },
                { label: "80", parent: 0, side: "R" },
                { label: "15", parent: 1, side: "L" },
                { label: "17", parent: 1, side: "R" },
                { label: "19", parent: 2, side: "L" },
              ],
            },
            { kind: "queue", label: "queue", items: [], frontLabel: "front", backLabel: "back" },
            {
              kind: "answer",
              label: "return",
              value: "TreeNode(50)",
              sub: "the parentless value is the root",
            },
          ],
        },
      ],
    },
  ],
};
