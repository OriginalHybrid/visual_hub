import type { Lesson } from "../../lib/types";

export const findLeavesOfBinaryTree: Lesson = {
  question: 366,
  statement:
    "Given the `root` of a binary tree, collect all leaf nodes, remove them, and repeat until the tree is empty. Return a list of lists where the i-th list holds the values removed in round i - the leaves of the original tree first, the root last.",
  example: {
    input: "root = [1, 2, 3, 4, 5]",
    output: "[[4, 5, 3], [2], [1]]",
    explanation:
      "The tree is 1 with children 2 and 3, and 2 has children 4 and 5. Round 1 removes the leaves 4, 5 (left to right) then 3; round 2 removes 2, now a leaf; round 3 removes the root 1.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "prune-rounds",
      name: "Prune round by round",
      tagline: "Post-order: record every leaf, cut it off, and restart until the root disappears.",
      time: "O(n · h)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "while root:",
        "    result.append([])",
        "    root = prune(root)",
        "return result",
        "",
        "prune(node):",
        "    if node is None: return None",
        "    if node.left is None and node.right is None:",
        "        result[-1].append(node.val)",
        "        return None",
        "    node.left = prune(node.left)",
        "    node.right = prune(node.right)",
        "    return node",
      ],
      code: `def find_leaves(root):
    result = []
    def prune(node):
        if node is None:
            return None
        if not node.left and not node.right:
            result[-1].append(node.val)
            return None
        node.left = prune(node.left)
        node.right = prune(node.right)
        return node
    while root:
        result.append([])
        root = prune(root)
    return result`,
      steps: [
        {
          title: "Round 1: prune the root",
          body:
            "The literal plan: one round at a time, walk the whole tree, cut every leaf, and start over. Each round gets its own list in `result`.\n\nThe tree is shown level by level with path labels - `L` is a left child, `R` a right child. `prune(1)` starts at the root.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "1 · (2, 3) · (4, 5 under 2)",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "prune(1)", state: "active" }] },
          ],
        },
        {
          title: "2 is not a leaf → dive left",
          body:
            "Node 1 has children, so it is not a leaf and the code recurses: `prune(1.left)` is `prune(2)`. Node 2 has children too, so the next call goes to 4.\n\nNothing is recorded yet - the recursion only reaches a leaf at the bottom of the left spine.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(2)", state: "active" },
                { name: "prune(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 is a leaf → record it",
          body:
            "At node 4: `not node.left and not node.right` is `not None and not None` → True. It is a leaf, so its value goes into this round's list and `None` is returned, cutting the edge from 2.\n\nThe check happens on entry - that detail matters in a few steps.",
          pseudoLine: 10,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "found" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", left: "not None", op: "and", right: "not None", result: "True", verdict: "match", verdictText: "leaf → record 4 and cut" },
            { kind: "matrix", label: "result", rows: [[4]], states: { "0,0": "found" } },
          ],
        },
        {
          title: "5 is a leaf → record it",
          body:
            "Back in `prune(2)`, the right call `prune(5)` runs and 5 is also a leaf. Round 1 so far: `[4, 5]`, and node 2 now has no children at all.",
          pseudoLine: 10,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "out", 4: "found" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "matrix", label: "result", rows: [[4, 5]], states: { "0,1": "found" } },
          ],
        },
        {
          title: "Back at 2: return unchanged",
          body:
            "`prune(2)` finishes: its children were cut, but the leaf test ran at entry, when 2 still had children. So 2 returns itself and stays in the tree - it will be recorded in round 2.\n\nThis is why the algorithm needs rounds: cutting a node can create new leaves.",
          pseudoLine: 14,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active", 3: "out", 4: "out" },
              pointers: [{ name: "node", index: 1 }],
              caption: "2 now has no children, but it was checked before the cuts",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(2)", state: "returning" },
                { name: "prune(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 is a leaf → round 1 closes",
          body:
            "The root's right child 3 is a leaf, so it is recorded after 4 and 5: round 1 is `[4, 5, 3]`.\n\nThe left-to-right post-order is exactly the order the problem expects.",
          pseudoLine: 10,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "out", 4: "out" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "matrix", label: "result", rows: [[4, 5, 3]], states: { "0,2": "found" } },
          ],
        },
        {
          title: "Round 2: 2 is now a leaf",
          body:
            "The while loop starts a new round and calls `prune(1)` again. This time 2 has no children, so the leaf test succeeds and 2 is recorded.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "found", 2: "out", 3: "out", 4: "out" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2]], states: { "1,0": "found" } },
          ],
        },
        {
          title: "Round 3: the root itself",
          body:
            "The last node standing is 1 - both children are gone, so it is a leaf now. It is recorded and cut, and `root` becomes `None`: the while loop stops.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2], [1]], states: { "2,0": "found" } },
          ],
        },
        {
          title: "Return the rounds",
          body:
            "Each round walks the remaining tree once, so a tall thin tree costs O(n · h) - every level is rescanned `h` times.\n\nThat repeated work is what the next two approaches remove.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[[4, 5, 3], [2], [1]]", sub: "O(n · h) time · O(h) space" }],
        },
      ],
    },
    {
      id: "peel-queue",
      name: "Peel with a queue",
      tagline: "Count each node's children once, queue the leaves, and let every cut decrement its parent - one pass, no rescans.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent, kids = {}, {}",
        "stack = [root]",
        "while stack:",
        "    n = stack.pop()",
        "    kids[n] = children of n",
        "    for c in kids[n]: parent[c] = n; push c",
        "queue = nodes with no children",
        "result = []",
        "while queue:",
        "    result.append(values in queue)",
        "    for each n popped from queue:",
        "        p = parent[n]",
        "        kids[p].remove(n)",
        "        if kids[p] is empty: queue.append(p)",
        "return result",
      ],
      code: `from collections import deque

def find_leaves(root):
    parent, kids = {root: None}, {}
    stack = [root]
    while stack:
        n = stack.pop()
        kids[n] = [c for c in (n.right, n.left) if c]
        for c in kids[n]:
            parent[c] = n
        stack.extend(kids[n])
    queue = deque(n for n in kids if not kids[n])
    result = []
    while queue:
        result.append([n.val for n in queue])
        for _ in range(len(queue)):
            n = queue.popleft()
            if parent[n]:
                kids[parent[n]].remove(n)
                if not kids[parent[n]]:
                    queue.append(parent[n])
    return result`,
      steps: [
        {
          title: "Count children for every node",
          body:
            "Instead of rescanning the tree per round, do one traversal up front: give every node a list of its children and remember each child's parent.\n\nLeaves end up with an empty list - they are exactly the nodes with 0 children.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited" },
              caption: "1 · (2, 3) · (4, 5 under 2)",
            },
            {
              kind: "hash",
              label: "kids[n]",
              entries: [
                { key: "1", value: "[3, 2]" },
                { key: "2", value: "[5, 4]" },
                { key: "3", value: "[]", state: "found" },
                { key: "4", value: "[]", state: "found" },
                { key: "5", value: "[]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Seed the queue with the leaves",
          body:
            "Every node with an empty child list enters the queue in DFS order (left subtree first): `[4, 5, 3]`.\n\nThis queue is round 1 - the same leaves the previous approach found by hand, but now found in one scan.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "queue (round 1)",
              entries: [
                { key: "q[0]", value: "4", state: "new" },
                { key: "q[1]", value: "5", state: "new" },
                { key: "q[2]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 1: record [4, 5, 3]",
          body:
            "Snapshot the queue's values as this round's leaves, then process the entries one by one.\n\nRecording happens before any popping, so the round is complete even though the queue is drained inside the loop.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[4, 5, 3]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "vars", items: [{ name: "round", value: "1" }, { name: "queue size", value: "3" }] },
          ],
        },
        {
          title: "Pop 4: 2 loses one child",
          body:
            "Node 4 leaves the queue, and its parent 2 has one child fewer: `2 − 1 = 1`.\n\nNothing is queued yet - 2 still has the child 5 waiting.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "kids[2]: 2 − 1", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "remaining children",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pop 5: 2 hits 0 → enqueue",
          body:
            "The second child of 2 is removed: `1 − 1 = 0`. A node with 0 remaining children becomes a leaf for the next round, so 2 joins the queue.\n\nThis is Kahn's topological peeling applied to a tree.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "kids[2]: 1 − 1", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "0 children → queue 2" },
            {
              kind: "hash",
              label: "remaining children",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "0", state: "found" },
              ],
            },
            { kind: "hash", label: "queue (round 2)", entries: [{ key: "q[0]", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop 3: 1 loses one child",
          body:
            "The last round-1 leaf is 3, so the root's child count drops: `2 − 1 = 1`.\n\nRound 1 is fully drained and the queue holds only `[2]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "kids[1]: 2 − 1", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "remaining children",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Round 2: record [2]",
          body: "The queue for round 2 holds just 2. It is recorded, and then popped so its parent can be decremented.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2]], states: { "1,0": "found" } },
            { kind: "hash", label: "queue (round 2)", entries: [{ key: "q[0]", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Pop 2: 1 hits 0 → enqueue",
          body: "`1 − 1 = 0`: the root has no children left, so it becomes the only entry of round 3.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "kids[1]: 1 − 1", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "0 children → queue 1" },
            { kind: "hash", label: "queue (round 3)", entries: [{ key: "q[0]", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Round 3: record [1]",
          body:
            "The root is recorded, popped, and has no parent - the queue empties and the loop ends.\n\nEvery edge was touched a constant number of times: O(n) total, with no repeated scans.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2], [1]], states: { "2,0": "found" } },
          ],
        },
        {
          title: "Return the rounds",
          body: "Three rounds, computed in a single pass over the tree.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "[[4, 5, 3], [2], [1]]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "height-dfs",
      name: "Height-driven collection",
      tagline: "A node is removed in round = its height above the deepest leaf below it - one post-order pass fills all rounds.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "height(node):",
        "    if node is None: return -1",
        "    level = 1 + max(height(node.left), height(node.right))",
        "    if level == len(result): result.append([])",
        "    result[level].append(node.val)",
        "    return level",
        "height(root)",
        "return result",
      ],
      code: `def find_leaves(root):
    result = []
    def height(node):
        if node is None:
            return -1
        level = 1 + max(height(node.left), height(node.right))
        if level == len(result):
            result.append([])
        result[level].append(node.val)
        return level
    height(root)
    return result`,
      steps: [
        {
          title: "Dive to the first leaf",
          body:
            "Key observation: a node leaves in round = the length of the longest path from it down to a leaf. A leaf leaves in round 0, its parent in round 1, and so on.\n\nSo one post-order pass computing that height solves everything. The recursion dives left first: `height(1)` → `height(2)` → `height(4)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 3: "active" },
              caption: "1 · (2, 3) · (4, 5 under 2)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(4)", state: "active" },
                { name: "height(2)", state: "waiting" },
                { name: "height(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4's children are None → -1",
          body:
            "Both children of 4 are `None`, and the base case returns `-1` for each. That -1 is what makes leaves land in round 0: a leaf's height is `1 + max(-1, -1) = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree · level order",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", left: "max(-1, -1)", op: "=", right: "-1", result: "-1" },
          ],
        },
        {
          title: "level = 1 + (-1) = 0",
          body:
            "Now the height is computed: `1 + max(left, right) = 1 + (-1) = 0`. Node 4 is a leaf, so it belongs to round 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "(-1)", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "level", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Store 4 in round 0",
          body:
            "`len(result)` is 0 and `level` is 0, so a new list is created for round 0 and 4 is appended. Then `height` returns 0 to its caller.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "result", rows: [[4]], states: { "0,0": "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(4)", state: "returning" },
                { name: "height(2)", state: "active" },
                { name: "height(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 also lands in round 0",
          body:
            "The right child of 2 is a leaf too: `1 + max(-1, -1) = 0`, and round 0 already exists (`0 != len(result) = 1`), so 5 is appended next to 4.\n\nRound order within a list follows post-order: left subtree first.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "matrix", label: "result", rows: [[4, 5]], states: { "0,1": "found" } },
            { kind: "calc", left: "1 + max(-1, -1)", op: "=", right: "0", result: "0" },
          ],
        },
        {
          title: "2: max(0, 0) → level 1",
          body:
            "Node 2 has two leaf children, each height 0, so `level = 1 + max(0, 0) = 1`. Round 1 does not exist yet - `1 == len(result)` - so a new list is appended and 2 goes in.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            { kind: "matrix", label: "result", rows: [[4, 5], [2]], states: { "1,0": "found" } },
          ],
        },
        {
          title: "3: level 0 joins round 0",
          body:
            "Node 3 is a leaf, so its level is 0 - but `len(result)` is now 2. The test `level == len(result)` is `0 == 2` → False, so no new list is created and 3 is appended to the existing round 0: `[4, 5, 3]`.\n\nThis is why the check is equality, not `<`: lower rounds can be filled after deeper ones already exist.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "2", result: "False", verdictText: "round 0 already exists → append" },
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2]], states: { "0,2": "found" } },
          ],
        },
        {
          title: "Root 1: max(1, 0) → level 2",
          body:
            "The root's children returned 1 (node 2) and 0 (node 3), so `level = 1 + max(1, 0) = 2`. Round 2 is created and 1 is stored - the last node.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "max(1, 0)", result: "2" },
            { kind: "matrix", label: "result", rows: [[4, 5, 3], [2], [1]], states: { "2,0": "found" } },
          ],
        },
        {
          title: "Return the rounds",
          body:
            "One post-order pass, one append per node: O(n) time with only the recursion stack, O(h) extra space.\n\nThe round of every node was decided by its height - no pruning, no rescans.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[[4, 5, 3], [2], [1]]", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
