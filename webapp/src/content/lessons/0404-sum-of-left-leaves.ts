import type { Lesson } from "../../lib/types";

export const sumOfLeftLeaves: Lesson = {
  question: 404,
  statement:
    "Given the `root` of a binary tree, return the sum of all left leaves. A leaf is a node with no children, and a left leaf is a leaf that is the **left** child of its parent - so the flag \"am I a left child?\" has to travel with every node.",
  example: {
    input: "root = [3,9,20,null,null,15,7]",
    output: "24",
    explanation:
      "The left leaves are 9 (left child of 3) and 15 (left child of 20), so the sum is 9 + 15 = 24. The leaf 7 is a right child and does not count.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-then-sum",
      name: "Collect then sum",
      tagline: "Walk the whole tree, collect every value that is a left leaf, then add the list up.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "found = []",
        "def walk(node, is_left):",
        "    if node is None: return",
        "    if is_left and node is a leaf:",
        "        found.append(node.val)",
        "    walk(node.left, True)",
        "    walk(node.right, False)",
        "walk(root, False)",
        "return sum(found)",
      ],
      code: `def sum_of_left_leaves(root):
    found = []

    def walk(node, is_left):
        if node is None:
            return
        if is_left and node.left is None and node.right is None:
            found.append(node.val)
        walk(node.left, True)
        walk(node.right, False)

    walk(root, False)
    return sum(found)`,
      steps: [
        {
          title: "Walk every node with a side flag",
          body:
            "The most literal plan: visit every node carrying two facts - the node itself and whether it arrived as a left child. `found` collects the values that qualify.\n\nThe call starts at the root with `is_left = False`, because the root is nobody's child.",
          pseudoLine: 8,
          codeLine: 12,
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
              caption: "root 3 · left 9 · right 20 · 20's children 15 and 7",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk", args: "node=3 · is_left=False", state: "active" }],
            },
            { kind: "array", label: "found", values: [], caption: "nothing collected yet" },
          ],
        },
        {
          title: "At 3: is_left is False → skip",
          body:
            "At node 3 the condition `is_left and ...` short-circuits: `is_left` is False, so the leaf tests are not even evaluated and nothing is appended.\n\nAfter the check, the walk descends into the left child - this time with `is_left = True`.",
          pseudoLine: 4,
          codeLine: 7,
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
            { kind: "vars", items: [{ name: "is_left", value: "False", state: "muted" }, { name: "appended", value: "nothing" }] },
          ],
        },
        {
          title: "Descend left: walk(9, True)",
          body:
            "`walk(node.left, True)` - the flag flips to True because 9 is the left child of 3. The frame for 3 stays on the stack, waiting for this call to finish.",
          pseudoLine: 6,
          codeLine: 9,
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
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "node=9 · is_left=True", state: "active" },
                { name: "walk", args: "node=3 · is_left=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 9: leaf and left → append 9",
          body:
            "Compute both halves before deciding: `is_left` is True, and `9.left is None and 9.right is None` is also True - 9 has no children, so it is a leaf. The whole condition is True → append `9`.\n\nIts two child calls, `walk(None, True)` and `walk(None, False)`, hit the `node is None` guard and return immediately.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "is_left", value: "True" },
                { name: "leaf?", value: "True" },
                { name: "condition", value: "True and True = True", state: "found" },
              ],
            },
            { kind: "array", label: "found", values: [9], states: { 0: "active" } },
          ],
        },
        {
          title: "Back at 3: descend right",
          body:
            "The left subtree is finished, so 3 continues with `walk(node.right, False)` - 20 is a right child, so its flag is False.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "visited" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk", args: "node=20 · is_left=False", state: "active" },
                { name: "walk", args: "node=3 · is_left=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 20: not a left child",
          body:
            "At 20 the flag is False again, so the append is skipped - even though 20 is not a leaf anyway (it has 15 and 7).\n\nThe walk continues into 20's left child with `is_left = True`.",
          pseudoLine: 4,
          codeLine: 7,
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
            { kind: "vars", items: [{ name: "is_left", value: "False", state: "muted" }, { name: "appended", value: "nothing" }] },
          ],
        },
        {
          title: "At 15: leaf and left → append 15",
          body:
            "15 arrived from the left, and both of its children are missing - so `is_left and leaf` is True and `15` is appended. `found` becomes `[9, 15]`.",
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
            {
              kind: "vars",
              items: [
                { name: "is_left", value: "True" },
                { name: "leaf?", value: "True" },
                { name: "condition", value: "True and True = True", state: "found" },
              ],
            },
            { kind: "array", label: "found", values: [9, 15], states: { 1: "active" } },
          ],
        },
        {
          title: "At 7: a leaf, but on the right",
          body:
            "7 is a leaf, but it is the **right** child of 20, so `is_left` is False and the condition fails. Nothing is appended.\n\nThis is exactly why the flag travels with the node: being a leaf is not enough.",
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
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
            },
            { kind: "vars", items: [{ name: "is_left", value: "False", state: "muted" }, { name: "leaf?", value: "True" }, { name: "appended", value: "nothing" }] },
          ],
        },
        {
          title: "Return sum([9, 15]) = 24",
          body:
            "The walk is over: `found = [9, 15]`, and `sum(found) = 24`.\n\nTwo passes over the data - collect, then add - simple and correct, but it stores every qualifying value first.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "out" },
              ],
            },
            { kind: "array", label: "found", values: [9, 15], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "24", sub: "9 + 15" },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Process nodes level by level from a queue of (node, is_left) pairs, adding to the total on the fly.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "if root is None: return 0",
        "total = 0",
        "queue = deque([(root, False)])",
        "while queue:",
        "    node, is_left = queue.popleft()",
        "    if node is a leaf:",
        "        if is_left: total += node.val",
        "        continue",
        "    if node.left: queue.append((node.left, True))",
        "    if node.right: queue.append((node.right, False))",
        "return total",
      ],
      code: `from collections import deque

def sum_of_left_leaves(root):
    if root is None:
        return 0
    total = 0
    queue = deque([(root, False)])
    while queue:
        node, is_left = queue.popleft()
        if node.left is None and node.right is None:
            if is_left:
                total += node.val
            continue
        if node.left:
            queue.append((node.left, True))
        if node.right:
            queue.append((node.right, False))
    return total`,
      steps: [
        {
          title: "The queue carries the side flag",
          body:
            "Breadth-first: a queue of `(node, is_left)` pairs, processed front to back. `total` accumulates directly - no list of found values.\n\nStart with the root, which is not a left child.",
          pseudoLine: 3,
          codeLine: 7,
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
            { kind: "list", label: "queue", nodes: ["(3, F)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 3: not a leaf",
          body:
            "Pop `(3, False)`. The leaf check `3.left is None and 3.right is None` fails because 3 has children - so the sum is untouched and the children are enqueued.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "list", label: "queue", nodes: [], pointers: [] },
            { kind: "vars", items: [{ name: "popped", value: "(3, F)" }, { name: "leaf?", value: "False", state: "muted" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Push 9 as a left child",
          body:
            "`node.left` exists → push `(9, True)`. Left children are tagged True at the moment they enter the queue.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "list", label: "queue", nodes: ["(9, T)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "pushed", value: "(9, True)", state: "new" }] },
          ],
        },
        {
          title: "Push 20 as a right child",
          body:
            "`node.right` exists → push `(20, False)`. The queue is now `[(9, T), (20, F)]`, front on the left.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "list", label: "queue", nodes: ["(9, T)", "(20, F)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "pushed", value: "(20, False)", state: "new" }] },
          ],
        },
        {
          title: "Pop 9: leaf and left → total 9",
          body:
            "Pop `(9, True)`. The leaf check passes - both children are None. Then `is_left` is True, so add: `total = 0 + 9 = 9`. The `continue` skips the enqueue lines entirely.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: ["(20, F)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", label: "total += 9", left: "0", op: "+", right: "9", result: "9", verdict: "match", verdictText: "left leaf counted" },
          ],
        },
        {
          title: "Pop 20: not a leaf",
          body:
            "Pop `(20, False)`: it has children 15 and 7, so it is not a leaf and nothing is added.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "list", label: "queue", nodes: [], pointers: [] },
            { kind: "vars", items: [{ name: "popped", value: "(20, F)" }, { name: "leaf?", value: "False", state: "muted" }, { name: "total", value: "9" }] },
          ],
        },
        {
          title: "Push 15 as a left child",
          body: "`20.left` exists → push `(15, True)`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "list", label: "queue", nodes: ["(15, T)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "pushed", value: "(15, True)", state: "new" }] },
          ],
        },
        {
          title: "Push 7 as a right child",
          body: "`20.right` exists → push `(7, False)`. Queue: `[(15, T), (7, F)]`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "list", label: "queue", nodes: ["(15, T)", "(7, F)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "pushed", value: "(7, False)", state: "new" }] },
          ],
        },
        {
          title: "Pop 15: leaf and left → total 24",
          body:
            "Pop `(15, True)`: leaf ✓ and left ✓ → `total = 9 + 15 = 24`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "list", label: "queue", nodes: ["(7, F)"], pointers: [{ name: "front", index: 0 }] },
            { kind: "calc", label: "total += 15", left: "9", op: "+", right: "15", result: "24", verdict: "match", verdictText: "left leaf counted" },
          ],
        },
        {
          title: "Pop 7: leaf but not left",
          body:
            "Pop `(7, False)`: it is a leaf, but `is_left` is False → add 0. `total` stays 24.",
          pseudoLine: 7,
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
                { label: "7", parent: 2, side: "R", state: "out" },
              ],
            },
            { kind: "list", label: "queue", nodes: [], pointers: [] },
            { kind: "vars", items: [{ name: "is_left", value: "False", state: "muted" }, { name: "added", value: "0" }, { name: "total", value: "24" }] },
          ],
        },
        {
          title: "Queue empty → return 24",
          body:
            "Every node was enqueued exactly once and the queue is now empty. Return `total = 24`.\n\nBFS holds one whole level in memory at a time, so its space is O(w) - the widest level - instead of the tree height.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "list", label: "queue", nodes: [], pointers: [] },
            { kind: "answer", label: "return", value: "24", sub: "O(n) time · O(w) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-recursive",
      name: "DFS with is_left flag",
      tagline: "Ask each subtree for its left-leaf sum: leaves return their value only when they arrived from the left.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, is_left):",
        "    if node is None: return 0",
        "    if node is a leaf:",
        "        return node.val if is_left else 0",
        "    return dfs(node.left, True) + dfs(node.right, False)",
        "return dfs(root, False)",
      ],
      code: `def sum_of_left_leaves(root):
    def dfs(node, is_left):
        if node is None:
            return 0
        if node.left is None and node.right is None:
            return node.val if is_left else 0
        return dfs(node.left, True) + dfs(node.right, False)

    return dfs(root, False)`,
      steps: [
        {
          title: "Each subtree reports its own sum",
          body:
            "The recursive version asks each subtree for a number instead of carrying a global total. `dfs(3, False)` - the root is not a left child.\n\nThe return value of a call is the sum of left leaves inside that subtree.",
          pseudoLine: 6,
          codeLine: 9,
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
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=3 · is_left=False", state: "active" }],
            },
          ],
        },
        {
          title: "3 is not a leaf → split the work",
          body:
            "3 has children, so it must return `dfs(9, True) + dfs(20, False)`. Python evaluates the left call first - the parent waits with its right side still unknown.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=9 · is_left=True", state: "active" },
                { name: "dfs", args: "node=3 · left=? · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returning", value: "dfs(9, True) + dfs(20, False)" }] },
          ],
        },
        {
          title: "At 9: leaf and left → return 9",
          body:
            "Compute both tests first: `9.left is None and 9.right is None` → True (leaf), and `is_left` → True. The leaf branch returns `9 if True else 0` → `9`.\n\nThat 9 fills the left slot of the waiting frame for 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "leaf?", value: "True" },
                { name: "is_left?", value: "True" },
                { name: "return", value: "9", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=3 · left=9 · right=?", state: "waiting" }],
            },
          ],
        },
        {
          title: "Back at 3: now the right side",
          body:
            "The left call returned 9, so 3 now evaluates `dfs(20, False)`. New frame on top, parent still waiting.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=20 · is_left=False", state: "active" },
                { name: "dfs", args: "node=3 · left=9 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "9" }] },
          ],
        },
        {
          title: "20 is not a leaf → split again",
          body:
            "20 has children 15 and 7, so it returns `dfs(15, True) + dfs(7, False)`. Descend left first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=15 · is_left=True", state: "active" },
                { name: "dfs", args: "node=20 · left=? · right=?", state: "waiting" },
                { name: "dfs", args: "node=3 · left=9 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 15: leaf and left → return 15",
          body:
            "15 is a leaf and arrived from the left, so it returns `15 if True else 0` → `15`. The frame for 20 receives `left = 15`.",
          pseudoLine: 4,
          codeLine: 6,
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
            {
              kind: "vars",
              items: [
                { name: "leaf?", value: "True" },
                { name: "is_left?", value: "True" },
                { name: "return", value: "15", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=20 · left=15 · right=?", state: "waiting" }],
            },
          ],
        },
        {
          title: "Back at 20: descend right",
          body: "Now the second half of 20's sum: `dfs(7, False)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=7 · is_left=False", state: "active" },
                { name: "dfs", args: "node=20 · left=15 · right=?", state: "waiting" },
                { name: "dfs", args: "node=3 · left=9 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 7: leaf but right → return 0",
          body:
            "7 is a leaf, but `is_left` is False, so it returns `7 if False else 0` → `0`. A right leaf contributes nothing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "leaf?", value: "True" }, { name: "is_left?", value: "False", state: "muted" }, { name: "return", value: "0" }] },
          ],
        },
        {
          title: "20 returns 15 + 0 = 15",
          body: "The two halves of 20 are known: `15 + 0 = 15`. That 15 fills the right slot of the frame for 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "dfs(20) = left + right", left: "15", op: "+", right: "0", result: "15" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=3 · left=9 · right=15", state: "waiting" }],
            },
          ],
        },
        {
          title: "3 returns 9 + 15 = 24",
          body:
            "The root adds its two subtrees: `9 + 15 = 24`.\n\nEvery node is visited once and the call stack holds at most one root-to-leaf path - O(n) time, O(h) space.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "dfs(3) = left + right", left: "9", op: "+", right: "15", result: "24", verdict: "match", verdictText: "sum of left leaves" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "out" },
              ],
            },
            { kind: "answer", label: "return", value: "24", sub: "9 + 15 · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
