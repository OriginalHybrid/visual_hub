import type { Lesson } from "../../lib/types";

const TREE = [1, 2, 3, "·", 4, "·", 5];
const TREE_CAPTION = "level order · 0 = 1 (root) · 1 = 2 · 2 = 3 · 3 = null · 4 = 4 · 5 = null · 6 = 5";

export const cousinsInBinaryTree: Lesson = {
  question: 993,
  statement:
    "Given the `root` of a binary tree with unique values and two integers `x` and `y`, return true if the nodes with values `x` and `y` are cousins. Two nodes are cousins when they sit at the same depth but have different parents.",
  example: {
    input: "root = [1,2,3,null,4,null,5], x = 5, y = 4",
    output: "true",
    explanation:
      "4 (parent 2) and 5 (parent 3) are both at depth 2, and their parents differ. For root = [1,2,3,4], x = 4, y = 3 the answer is false: 4 is at depth 2 but 3 is at depth 1.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "full-map",
      name: "Record everything",
      tagline: "Walk the whole tree and store parent and depth for every node, then look up x and y.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent = {root.val: None}",
        "depth = {root.val: 0}",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    for child in (node.left, node.right):",
        "        if child:",
        "            parent[child.val] = node.val",
        "            depth[child.val] = depth[node.val] + 1",
        "            stack.append(child)",
        "return depth[x] == depth[y] and parent[x] != parent[y]",
      ],
      code: `def is_cousins(root, x, y):
    parent = {root.val: None}
    depth = {root.val: 0}
    stack = [root]
    while stack:
        node = stack.pop()
        for child in (node.left, node.right):
            if child:
                parent[child.val] = node.val
                depth[child.val] = depth[node.val] + 1
                stack.append(child)
    return depth[x] == depth[y] and parent[x] != parent[y]`,
      steps: [
        {
          title: "Record parent and depth for all",
          body:
            "Cousins are two nodes at the same depth with different parents, so the most literal solution records both facts for every node in two dictionaries.\n\nSeed them with the root: `parent[1] = None`, `depth[1] = 0`, and put 1 on the stack.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "hash", label: "parent", entries: [{ key: "1", value: "None" }] },
            { kind: "hash", label: "depth", entries: [{ key: "1", value: "0" }] },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Node 1 → children 2 and 3",
          body:
            "Pop 1. For each child compute `depth[child] = depth[1] + 1 = 0 + 1 = 1` and record `parent[child] = 1`.\n\nBoth children are pushed; a stack pops the last one pushed, so 3 goes next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "mint" },
                { from: 0, to: 2, label: "right", tone: "amber" },
              ],
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "depth",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }, { value: "3" }], topLabel: "top" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Node 3 → child 5 at depth 2",
          body:
            "Pop 3 (its left child is null). Its right child is 5: `depth[5] = depth[3] + 1 = 1 + 1 = 2` and `parent[5] = 3`.\n\nPush 5.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 2: "visited", 3: "muted", 6: "active" },
              connectors: [{ from: 2, to: 6, label: "right", tone: "amber" }],
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "3", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "depth",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "2", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }, { value: "5" }], topLabel: "top" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Node 5 is a leaf",
          body:
            "Pop 5 - no children, so nothing is recorded and nothing is pushed. The stack now holds only 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 6: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "5", value: "3" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top" },
          ],
        },
        {
          title: "Node 2 → child 4 at depth 2",
          body:
            "Pop 2. Left is null, right is 4: `depth[4] = depth[2] + 1 = 1 + 1 = 2` and `parent[4] = 2`.\n\nPush 4 - it is popped next, and since it is a leaf the stack then empties.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "visited", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "depth",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "2" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Depth check: 2 == 2",
          body:
            "The maps are complete. Look up the targets: `depth[5] = 2` and `depth[4] = 2` → `2 == 2` is True.\n\nThe first half of the return condition holds.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "compare", 6: "compare" },
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "depth",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "2", state: "found" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "y", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Parent check: 3 != 2",
          body:
            "`parent[5] = 3` and `parent[4] = 2` → `3 != 2` is True. Same depth, different parents → they are cousins.\n\n(For `root = [1,2,3,4], x = 4, y = 3`: `depth[4] = 2` but `depth[3] = 1`, so the first check already fails.)",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "found", 6: "found" },
              connectors: [
                { from: 1, to: 4, label: "parent 2", tone: "mint" },
                { from: 2, to: 6, label: "parent 3", tone: "amber" },
              ],
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "None", state: "muted" },
                { key: "2", value: "1", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "3", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "!=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "same depth, different parents",
            },
            { kind: "answer", label: "return", value: "true", sub: "4 and 5 are cousins" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS by level",
      tagline: "Process one level at a time: if x and y appear in the same level, compare their parents.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "queue = deque([(root, None)])",
        "while queue:",
        "    parents = {}",
        "    for _ in range(len(queue)):",
        "        node, parent = queue.popleft()",
        "        parents[node.val] = parent",
        "        enqueue node.left with node",
        "        enqueue node.right with node",
        "    if x in parents or y in parents:",
        "        return x in parents and y in parents and parents[x] != parents[y]",
        "return False",
      ],
      code: `from collections import deque

def is_cousins(root, x, y):
    queue = deque([(root, None)])
    while queue:
        parents = {}
        for _ in range(len(queue)):
            node, parent = queue.popleft()
            parents[node.val] = parent.val if parent else None
            if node.left:
                queue.append((node.left, node))
            if node.right:
                queue.append((node.right, node))
        if x in parents or y in parents:
            return (x in parents and y in parents
                    and parents[x] != parents[y])
    return False`,
      steps: [
        {
          title: "BFS visits one level at a time",
          body:
            "A level-order queue visits nodes in depth order: everything processed in one `for _ in range(len(queue))` pass is at the same depth. So there is no depth counter to keep - being in the same level *is* being at the same depth.\n\nThe queue starts with the root, whose parent is None.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "array",
              label: "queue",
              values: ["1 (p=None)"],
              indexLabels: ["front"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "parents", entries: [], emptyHint: "current level only" },
          ],
        },
        {
          title: "Level 0: parents {1: None}",
          body:
            "Pop 1, record `parents[1] = None`, enqueue its children 2 and 3.\n\nAfter the level, check membership: 5 in parents is False and 4 in parents is False. Neither target was seen → go to the next level.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "array",
              label: "queue",
              values: ["2 (p=1)", "3 (p=1)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "parents", entries: [{ key: "1", value: "None" }] },
            {
              kind: "vars",
              items: [
                { name: "5 in parents", value: "False", state: "muted" },
                { name: "4 in parents", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Level 1: parents {2: 1, 3: 1}",
          body:
            "Pop 2 → record parent 1, enqueue 4. Pop 3 → record parent 1, enqueue 5.\n\nMembership again: 5 and 4 are both still absent → continue.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "visited", 2: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "array",
              label: "queue",
              values: ["4 (p=2)", "5 (p=3)"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "5 in parents", value: "False", state: "muted" },
                { name: "4 in parents", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Level 2: both targets found",
          body:
            "Pop 4 → parent 2. Pop 5 → parent 3. Now 5 in parents is True **and** 4 in parents is True.\n\nBecause they appeared in the same level, their depths are equal - no depth value is ever stored.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "visited", 6: "visited" },
              caption: TREE_CAPTION,
            },
            { kind: "array", label: "queue", values: [] },
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "3", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "5 in parents", value: "True", state: "found" },
                { name: "4 in parents", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Parents: 3 != 2",
          body:
            "Same level only gives equal depth - cousins also need **different** parents. `parents[5] = 3` and `parents[4] = 2`, so `3 != 2` is True.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "parents",
              entries: [
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "3", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "!=", right: "2", result: "True" },
          ],
        },
        {
          title: "Return true",
          body:
            "Both conditions hold, so the function returns True.\n\nWith `root = [1,2,3,4], x = 4, y = 3`, level 1 contains 3 but not 4, so the membership check would return False - they are not even at the same depth.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "found", 6: "found" },
              caption: TREE_CAPTION,
            },
            { kind: "answer", label: "return", value: "true", sub: "same level · different parents" },
          ],
        },
      ],
    },
    {
      id: "one-pass-dfs",
      name: "One-pass DFS",
      tagline: "Carry parent and depth down the recursion and only record x and y - O(h) space, one traversal.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "found = {}",
        "def dfs(node, parent, depth):",
        "    if node is None or len(found) == 2:",
        "        return",
        "    if node.val == x or node.val == y:",
        "        found[node.val] = (depth, parent)",
        "    dfs(node.left, node, depth + 1)",
        "    dfs(node.right, node, depth + 1)",
        "dfs(root, None, 0)",
        "dx, px = found[x]",
        "dy, py = found[y]",
        "return dx == dy and px != py",
      ],
      code: `def is_cousins(root, x, y):
    found = {}

    def dfs(node, parent, depth):
        if node is None or len(found) == 2:
            return
        if node.val == x or node.val == y:
            found[node.val] = (depth, parent.val if parent else None)
        dfs(node.left, node, depth + 1)
        dfs(node.right, node, depth + 1)

    dfs(root, None, 0)
    dx, px = found[x]
    dy, py = found[y]
    return dx == dy and px != py`,
      steps: [
        {
          title: "One DFS, remember both targets",
          body:
            "Instead of building maps for the whole tree, carry `parent` and `depth` down the recursion and only record a node when it is `x` or `y`. The `found` dict holds at most two entries.\n\nCall `dfs(1, None, 0)`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "x = 5 and y = 4 not seen yet" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: "dfs(1)", args: "parent None · depth 0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(1): not a target → go left",
          body:
            "1 is neither x = 5 nor y = 4, so recurse into the left child with `depth + 1 = 0 + 1 = 1` and parent 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(2)", args: "parent 1 · depth 1", state: "active" },
                { name: "dfs(1)", args: "parent None · depth 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): left is None, go right",
          body:
            "2 is not a target. Its left child is None, so that call returns immediately. Then recurse right into 4 with `1 + 1 = 2` and parent 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 1: "visited", 3: "muted", 4: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(4)", args: "parent 2 · depth 2", state: "active" },
                { name: "dfs(2)", args: "parent 1 · depth 1", state: "waiting" },
                { name: "dfs(1)", args: "parent None · depth 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): 4 == y → record it",
          body:
            "4 is y, so store `found[4] = (depth, parent) = (2, 2)`. Its children are None, and the frame unwinds back to dfs(2) and then dfs(1).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "found" },
              caption: TREE_CAPTION,
            },
            { kind: "hash", label: "found", entries: [{ key: "4", value: "(depth 2, parent 2)", state: "new" }] },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(4)", args: "returns", state: "returning" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at dfs(1): go right",
          body:
            "The left subtree is done. Python continues with the right call `dfs(3, 1, 1)` - `depth + 1 = 0 + 1 = 1`, parent 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(3)", args: "parent 1 · depth 1", state: "active" },
                { name: "dfs(1)", args: "parent None · depth 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): right child 5",
          body:
            "3 is not a target and its left child is None. Recurse right into 5 with `1 + 1 = 2` and parent 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 2: "visited", 5: "muted", 6: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(5)", args: "parent 3 · depth 2", state: "active" },
                { name: "dfs(3)", args: "parent 1 · depth 1", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(5): 5 == x → record it",
          body:
            "5 is x → `found[5] = (2, 3)`. Now `len(found) == 2`, so the guard at the top of every later call stops the recursion immediately.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 6: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "4", value: "(depth 2, parent 2)" },
                { key: "5", value: "(depth 2, parent 3)", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs(5)", args: "returns", state: "returning" },
                { name: "dfs(3)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Same depth? 2 == 2",
          body:
            "Unpack `found[5] = (2, 3)` and `found[4] = (2, 2)`: `dx = 2, dy = 2` → `2 == 2` is True.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "4", value: "(depth 2, parent 2)", state: "found" },
                { key: "5", value: "(depth 2, parent 3)", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "2" },
                { name: "dy", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
          ],
        },
        {
          title: "Different parents? 3 != 2",
          body:
            "`px = 3` and `py = 2` → `3 != 2` is True. Both conditions hold → return True.\n\nOnly one traversal was needed and the call stack is O(h) deep - the best space bound of the three approaches.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 4: "found", 6: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "px", value: "3" },
                { name: "py", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "!=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "same depth, different parents",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
