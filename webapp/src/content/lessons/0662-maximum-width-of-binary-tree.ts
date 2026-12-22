import type { Lesson } from "../../lib/types";

export const maximumWidthOfBinaryTree: Lesson = {
  question: 662,
  statement:
    "Given the `root` of a binary tree, return its maximum width. The width of a level is the number of positions between its leftmost and rightmost non-null nodes - null gaps in between count, nulls outside the ends do not.",
  example: {
    input: "root = [1,3,2,5,3,null,9]",
    output: "4",
    explanation: "Level 2 is 5, 3, null, 9 between its ends: 4 positions wide. Levels 0 and 1 are 1 and 2 wide.",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "level-lists",
      name: "Level lists with nulls",
      tagline: "Build each level including null placeholders, trim the ends, and measure what is left.",
      time: "O(n) nodes but O(2^h) slots",
      space: "O(2^h)",
      pseudocode: [
        "best, level = 0, [root]",
        "while level contains a real node:",
        "    drop None entries at the front",
        "    drop None entries at the back",
        "    best = max(best, len(level))",
        "    nxt = []",
        "    for node in level:",
        "        add node.left and node.right to nxt (None for a None node)",
        "    level = nxt",
        "return best",
      ],
      code: `def width_of_binary_tree(root):
    best, level = 0, [root]
    while any(level):
        while level[0] is None:
            level.pop(0)
        while level[-1] is None:
            level.pop()
        best = max(best, len(level))
        nxt = []
        for node in level:
            if node:
                nxt += [node.left, node.right]
            else:
                nxt += [None, None]
        level = nxt
    return best`,
      steps: [
        {
          title: "Build each level literally",
          body:
            "The most direct idea: keep a list of the current level **including null placeholders**, so gaps between nodes stay visible. After trimming nulls at both ends, the width is simply the list length.\n\nStart with `level = [root]` and `best = 0`.",
          pseudoLine: 1,
          codeLine: 2,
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
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "level", value: "[1]" }] },
          ],
        },
        {
          title: "Level 0: [1] → width 1",
          body:
            "Nothing to trim. `len(level) = 1`, so `best = max(0, 1) = 1`.\n\nExpanding the root gives the next level `[3, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "next level", value: "[3, 2]" }] },
          ],
        },
        {
          title: "Level 1: [3, 2] → width 2",
          body:
            "Trim nothing, measure: `best = max(1, 2) = 2`.\n\nExpanding 3 gives [5, 3]; expanding 2 gives [None, 9] - so the next level is `[5, 3, None, 9]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "5", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }, { name: "next level", value: "[5, 3, None, 9]" }] },
          ],
        },
        {
          title: "Level 2: [5, 3, None, 9] → width 4",
          body:
            "Neither end is null, so nothing is trimmed - the interior placeholder stays and **counts**: it is a hole between real nodes.\n\n`len(level) = 4`, so `best = max(2, 4) = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L", state: "active" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "9", parent: 2, side: "R", state: "active" },
              ],
              caption: "level 2: 5, 3, null, 9 - the hole still counts",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Expand again: everything is None",
          body:
            "All three real nodes are leaves, and each null placeholder also adds two nulls. The next level has 8 entries, all None, so `any(level)` is false and the loop stops.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "muted" },
                { label: "3", parent: 0, side: "L", state: "muted" },
                { label: "2", parent: 0, side: "R", state: "muted" },
                { label: "5", parent: 1, side: "L", state: "muted" },
                { label: "3", parent: 1, side: "R", state: "muted" },
                { label: "9", parent: 2, side: "R", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "next level", value: "8 × None", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "The widest level was the last one. But the bookkeeping is exponential in disguise: a level can hold up to `2^depth` entries even when it has three real nodes.\n\nWe only need the **positions** of the first and last node - the next approaches track indexes instead of padding.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "level 2 spans 5, 3, null, 9" },
          ],
        },
      ],
    },
    {
      id: "dfs-leftmost",
      name: "DFS + leftmost index",
      tagline: "Number nodes like a heap, remember the first index seen at each depth, and the width of any node is i − leftmost + 1.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "leftmost = {}",
        "def dfs(node, i, depth):",
        "    if node is None: return 0",
        "    if depth not in leftmost:",
        "        leftmost[depth] = i",
        "    width = i - leftmost[depth] + 1",
        "    left = dfs(node.left, 2 * i, depth + 1)",
        "    right = dfs(node.right, 2 * i + 1, depth + 1)",
        "    return max(width, left, right)",
        "return dfs(root, 1, 0)",
      ],
      code: `def width_of_binary_tree(root):
    leftmost = {}

    def dfs(node, i, depth):
        if not node:
            return 0
        if depth not in leftmost:
            leftmost[depth] = i
        width = i - leftmost[depth] + 1
        left = dfs(node.left, 2 * i, depth + 1)
        right = dfs(node.right, 2 * i + 1, depth + 1)
        return max(width, left, right)

    return dfs(root, 1, 0)`,
      steps: [
        {
          title: "Number the nodes like a heap",
          body:
            "Give every node a position: root `1`, and a node at `i` has children `2i` and `2i + 1`. Null children leave holes in the numbering - exactly the gaps a width must count.\n\nOur tree: 1→1, 3→2, 2→3, 5→4, 3→5, 9→7. Position 6 is the hole under 2's left child.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited", tag: "i=1" },
                { label: "3", parent: 0, side: "L", state: "visited", tag: "i=2" },
                { label: "2", parent: 0, side: "R", tag: "i=3" },
                { label: "5", parent: 1, side: "L", state: "active", tag: "i=4" },
                { label: "3", parent: 1, side: "R", tag: "i=5" },
                { label: "9", parent: 2, side: "R", tag: "i=7" },
              ],
              caption: "the small number under each node is its heap index",
            },
            { kind: "vars", items: [{ name: "root", value: "i = 1" }] },
          ],
        },
        {
          title: "The left spine fixes each leftmost",
          body:
            "DFS goes left first, so the first node seen at any depth is the leftmost one. Store its index the first time only.\n\nDown the left spine: `leftmost[0] = 1`, `leftmost[1] = 2`, `leftmost[2] = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "leftmost: depth → first index",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2" },
                { key: "2", value: "4", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, i=4, depth=2)", args: "leftmost[2] = 4", state: "active" },
                { name: "dfs(3, i=2, depth=1)", state: "waiting" },
                { name: "dfs(1, i=1, depth=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 5: 4 − 4 + 1",
          body:
            "Every node computes `width = i − leftmost[depth] + 1` before doing anything else.\n\nAt the first depth-2 leaf: `4 − 4 + 1 = 1` - it is alone at its depth so far.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4 − 4", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, i=4, depth=2)", args: "width = 1", state: "active" },
                { name: "dfs(3, i=2, depth=1)", state: "waiting" },
                { name: "dfs(1, i=1, depth=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 3: 5 − 4 + 1 = 2",
          body:
            "The next node at depth 2 is 3, with index 5. `leftmost[2]` is still 4 - it is never overwritten.\n\nCompute `5 − 4 + 1 = 2`: two positions between the span ends, so the width is 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5 − 4", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Node 9: 7 − 4 + 1 = 4",
          body:
            "Under 2's right child: `2·3 + 1 = 7`. Compute first: `7 − 4 + 1 = 4`.\n\nFour beats every width so far, so it becomes the maximum - and no null was ever stored.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "7 − 4", op: "+", right: "1", result: "4" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=1" },
                { label: "3", parent: 0, side: "L", tag: "i=2" },
                { label: "2", parent: 0, side: "R", tag: "i=3" },
                { label: "5", parent: 1, side: "L", state: "active", tag: "i=4" },
                { label: "3", parent: 1, side: "R", tag: "i=5" },
                { label: "9", parent: 2, side: "R", state: "active", tag: "i=7" },
              ],
              caption: "i = 4 → i = 7 spans 4 positions",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Every subtree reports its best",
          body:
            "`dfs` returns `max(width, left, right)`, so each call passes the best width found anywhere below it back up. The root call returns 4.\n\nEvery node is visited once with O(1) work, and the stack is O(h) deep - already optimal, just recursive.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, i=1, depth=0)", args: "returns max(1, 2, 4) = 4", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-level-index",
      name: "BFS level indexing",
      tagline: "Queue (node, index) pairs level by level: width = last index − first index + 1.",
      time: "O(n)",
      space: "O(max width)",
      pseudocode: [
        "best = 0",
        "q = queue with (root, 1)",
        "while q is not empty:",
        "    first = last = None",
        "    repeat len(q) times:",
        "        node, i = q.popleft()",
        "        if first is None:",
        "            first = i",
        "        last = i",
        "        enqueue (child, 2i) and (child, 2i+1) when they exist",
        "    best = max(best, last - first + 1)",
        "return best",
      ],
      code: `from collections import deque

def width_of_binary_tree(root):
    best = 0
    q = deque([(root, 1)])
    while q:
        first = last = None
        for _ in range(len(q)):
            node, i = q.popleft()
            if first is None:
                first = i
            last = i
            if node.left:
                q.append((node.left, 2 * i))
            if node.right:
                q.append((node.right, 2 * i + 1))
        best = max(best, last - first + 1)
    return best`,
      steps: [
        {
          title: "One level at a time",
          body:
            "The DFS version had to remember `leftmost` for every depth. BFS processes a whole level before the next one, so the first node dequeued is the leftmost and the last is the rightmost.\n\nQueue entries are `(node, index)` pairs; start with `[(1, 1)]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "queue: node → index", entries: [{ key: "1", value: "i = 1", state: "new" }] },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "i=1" },
                { label: "3", parent: 0, side: "L", tag: "i=2" },
                { label: "2", parent: 0, side: "R", tag: "i=3" },
                { label: "5", parent: 1, side: "L", tag: "i=4" },
                { label: "3", parent: 1, side: "R", tag: "i=5" },
                { label: "9", parent: 2, side: "R", tag: "i=7" },
              ],
            },
          ],
        },
        {
          title: "Level 0: first node = 1",
          body:
            "`first` and `last` are reset for every level. The first dequeue is the root: `(node, i) = (1, 1)`, so `first = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "queue: node → index", entries: [], emptyHint: "dequeued (1, 1)" },
            { kind: "vars", items: [{ name: "first", value: "1", state: "active" }] },
          ],
        },
        {
          title: "last = 1 → width 1",
          body:
            "The same node is also the last one of the level: `last = 1`.\n\nWidth = `1 − 1 + 1 = 1`, so `best = 1`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1 − 1", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "last", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Enqueue the children",
          body:
            "While processing a node, push its children with doubled indexes: left `2i`, right `2i + 1`.\n\nRoot 1 pushes `(3, 2)` and `(2, 3)`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "queue: node → index",
              entries: [
                { key: "3", value: "i = 2", state: "new" },
                { key: "2", value: "i = 3", state: "new" },
              ],
            },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=1" },
                { label: "3", parent: 0, side: "L", state: "active", tag: "i=2" },
                { label: "2", parent: 0, side: "R", state: "active", tag: "i=3" },
                { label: "5", parent: 1, side: "L", tag: "i=4" },
                { label: "3", parent: 1, side: "R", tag: "i=5" },
                { label: "9", parent: 2, side: "R", tag: "i=7" },
              ],
            },
          ],
        },
        {
          title: "Level 1: first = 2",
          body: "Dequeue 3 first: `first = 2`. The queue still holds `(2, 3)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "queue: node → index", entries: [{ key: "2", value: "i = 3" }] },
            { kind: "vars", items: [{ name: "first", value: "2", state: "active" }] },
          ],
        },
        {
          title: "last = 3 → width 2",
          body:
            "Dequeue 2: `last = 3`.\n\nWidth = `3 − 2 + 1 = 2`; `best = max(1, 2) = 2`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3 − 2", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2" },
                { name: "last", value: "3" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Level 2 queue: a hole appears",
          body:
            "Enqueue the grandchildren: 5 → 4, 3 → 5, and 9 → 7. Node 2's left child is null, so position **6 is never queued**.\n\nThat missing index is exactly the gap the width must include.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "queue: node → index",
              entries: [
                { key: "5", value: "i = 4", state: "new" },
                { key: "3", value: "i = 5", state: "new" },
                { key: "9", value: "i = 7", state: "new" },
              ],
            },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=1" },
                { label: "3", parent: 0, side: "L", tag: "i=2" },
                { label: "2", parent: 0, side: "R", tag: "i=3" },
                { label: "5", parent: 1, side: "L", state: "active", tag: "i=4" },
                { label: "3", parent: 1, side: "R", state: "active", tag: "i=5" },
                { label: "9", parent: 2, side: "R", state: "active", tag: "i=7" },
              ],
              caption: "position 6 is never queued - the hole under 2",
            },
          ],
        },
        {
          title: "Level 2: 7 − 4 + 1 = 4",
          body:
            "First dequeued is 5 at i=4; last is 9 at i=7.\n\nCompute: `7 − 4 + 1 = 4` → `best = 4`. The null at 6 sits inside the span and counts.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "7 − 4", op: "+", right: "1", result: "4" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "i=1" },
                { label: "3", parent: 0, side: "L", tag: "i=2" },
                { label: "2", parent: 0, side: "R", tag: "i=3" },
                { label: "5", parent: 1, side: "L", state: "active", tag: "i=4" },
                { label: "3", parent: 1, side: "R", state: "active", tag: "i=5" },
                { label: "9", parent: 2, side: "R", state: "active", tag: "i=7" },
              ],
              caption: "i = 4 .. 7 spans the whole level",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "No more children, so the queue empties and the loop ends. Every node entered and left the queue once: O(n) time; the queue holds at most one level, and no recursion is used.\n\nFinal answer:",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n) time · O(max width) space" }],
        },
      ],
    },
  ],
};
