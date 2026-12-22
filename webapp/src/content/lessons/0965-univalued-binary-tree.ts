import type { Lesson } from "../../lib/types";

export const univaluedBinaryTree: Lesson = {
  question: 965,
  statement:
    "A binary tree is univalued if every node in it has the same value. Given the root of a binary tree, return `true` if it is univalued, and `false` otherwise.",
  example: {
    input: "root = [1,1,1,1,1,null,1]",
    output: "true",
    explanation: "Every node in the tree holds the value 1, so the tree is univalued.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-compare",
      name: "Collect + compare",
      tagline: "Walk the whole tree once, gather every value, then check they are all equal.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "queue = deque([root])",
        "while queue:",
        "    node = queue.popleft()",
        "    vals.append(node.val)",
        "    if node.left:  queue.append(node.left)",
        "    if node.right: queue.append(node.right)",
        "return all(v == vals[0] for v in vals)",
      ],
      code: `from collections import deque
def is_unival_tree(root):
    vals = []
    queue = deque([root])
    while queue:
        node = queue.popleft()
        vals.append(node.val)
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    return all(v == vals[0] for v in vals)`,
      steps: [
        {
          title: "Read the tree",
          body:
            "The example tree has six nodes: root 1, its children L and R, L's children LL and LR, and R's right child RR - R has no left child.\n\nThe plan: visit every node, collect its value, and only at the end check that all collected values are equal.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root" },
                { label: "1", parent: 0, side: "L", tag: "L" },
                { label: "1", parent: 0, side: "R", tag: "R" },
                { label: "1", parent: 1, side: "L", tag: "LL" },
                { label: "1", parent: 1, side: "R", tag: "LR" },
                { label: "1", parent: 2, side: "R", tag: "RR" },
              ],
              caption: "six nodes · R has no left child",
            },
            { kind: "vars", items: [{ name: "vals", value: "[]" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Seed the queue with the root",
          body:
            "`deque([root])` starts BFS with just the root on the queue. A deque is used because `popleft()` is O(1) - removing the front of a plain list would shift every remaining element.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "active" },
                { label: "1", parent: 0, side: "L", tag: "L" },
                { label: "1", parent: 0, side: "R", tag: "R" },
                { label: "1", parent: 1, side: "L", tag: "LL" },
                { label: "1", parent: 1, side: "R", tag: "LR" },
                { label: "1", parent: 2, side: "R", tag: "RR" },
              ],
              pointers: [{ name: "root", node: 0 }],
            },
            { kind: "vars", items: [{ name: "queue", value: "[root]" }] },
          ],
        },
        {
          title: "Pop the root, push L and R",
          body:
            "`popleft()` takes the oldest element - that FIFO order is what makes this BFS. Its value is recorded: `vals = [1]`. Then both children are pushed at the back: `queue = [L, R]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "visited" },
                { label: "1", parent: 0, side: "L", tag: "L", state: "active" },
                { label: "1", parent: 0, side: "R", tag: "R", state: "active" },
                { label: "1", parent: 1, side: "L", tag: "LL" },
                { label: "1", parent: 1, side: "R", tag: "LR" },
                { label: "1", parent: 2, side: "R", tag: "RR" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1]" }, { name: "queue", value: "[L, R]" }] },
          ],
        },
        {
          title: "Pop L, push LL and LR",
          body:
            "L = 1 is recorded and both of its children exist, so both are queued: `vals = [1, 1]`, `queue = [R, LL, LR]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "visited" },
                { label: "1", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", tag: "R", state: "active" },
                { label: "1", parent: 1, side: "L", tag: "LL", state: "active" },
                { label: "1", parent: 1, side: "R", tag: "LR", state: "active" },
                { label: "1", parent: 2, side: "R", tag: "RR" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 1]" }, { name: "queue", value: "[R, LL, LR]" }] },
          ],
        },
        {
          title: "Pop R: RL is null",
          body:
            "R = 1 is recorded. Before pushing, each child is checked: `R.left` is `null`, so `if node.left:` is False and nothing is queued for RL. `R.right` is RR = 1, so only RR is appended.\n\n`queue = [LL, LR, RR]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "visited" },
                { label: "1", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "1", parent: 1, side: "L", tag: "LL", state: "active" },
                { label: "1", parent: 1, side: "R", tag: "LR", state: "active" },
                { label: "1", parent: 2, side: "R", tag: "RR", state: "active" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "R.left", value: "null → skip", state: "muted" },
                { name: "R.right", value: "1 → push", state: "active" },
                { name: "queue", value: "[LL, LR, RR]" },
              ],
            },
          ],
        },
        {
          title: "Leaves LL and LR add nothing",
          body:
            "Both are leaves: `node.left` and `node.right` are None for each, so no `if` fires. They only contribute values: `vals = [1, 1, 1, 1, 1]`, `queue = [RR]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "visited" },
                { label: "1", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "1", parent: 1, side: "L", tag: "LL", state: "visited" },
                { label: "1", parent: 1, side: "R", tag: "LR", state: "visited" },
                { label: "1", parent: 2, side: "R", tag: "RR", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 1, 1, 1, 1]" }, { name: "queue", value: "[RR]" }] },
          ],
        },
        {
          title: "Last node RR",
          body:
            "RR = 1 is recorded and its children are None, so the queue empties: `vals = [1, 1, 1, 1, 1, 1]` - six nodes, six values.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "root", state: "visited" },
                { label: "1", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "1", parent: 1, side: "L", tag: "LL", state: "visited" },
                { label: "1", parent: 1, side: "R", tag: "LR", state: "visited" },
                { label: "1", parent: 2, side: "R", tag: "RR", state: "visited" },
              ],
            },
            { kind: "vars", items: [{ name: "vals", value: "[1, 1, 1, 1, 1, 1]" }, { name: "queue", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "All equal to vals[0] = 1 → True",
          body:
            "`all(v == vals[0] for v in vals)` compares each value with the first one: every `1 == 1` is True, so `all` returns True.\n\nThe work is n visits plus n comparisons, but the whole tree is stored in `vals` - O(n) memory. The next approaches avoid that.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "vals", values: [1, 1, 1, 1, 1, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "6 nodes, every value 1" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Compare every node with the root's value as you descend; an empty child is trivially fine.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "dfs(node):",
        "    if node is None: return True",
        "    if node.val != root.val: return False",
        "    return dfs(node.left) and dfs(node.right)",
        "return dfs(root)",
      ],
      code: `def is_unival_tree(root):
    def dfs(node):
        if not node:
            return True
        if node.val != root.val:
            return False
        return dfs(node.left) and dfs(node.right)
    return dfs(root)`,
      steps: [
        {
          title: "dfs(root): compare 1 with 1",
          body:
            "The definition mirrors the problem: a tree is univalued if its root matches the expected value **and** both subtrees are univalued. `root.val` is the expected value everywhere.\n\nFirst call: node = root. Compute `1 != 1` → False, so no early return.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "node.val != root.val", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "equal - keep going" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", args: "node = 1", state: "active" }] },
          ],
        },
        {
          title: "Matches → recurse left",
          body:
            "Line 4 is `dfs(node.left) and dfs(node.right)`: Python evaluates the left call first. The parent frame waits for its result.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(L)", args: "node = 1", state: "active" }, { name: "dfs(root)", state: "waiting" }] },
            { kind: "vars", items: [{ name: "node", value: "L (1)" }] },
          ],
        },
        {
          title: "dfs(LL): a leaf returns True",
          body:
            "LL = 1 matches root.val. Its children are None, and `dfs(None)` hits the base case `if not node: return True` - an empty tree is trivially univalued.\n\nSo `dfs(LL) = True and True = True`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(LL)", args: "left = None, right = None", state: "active" }, { name: "dfs(L)", state: "waiting" }, { name: "dfs(root)", state: "waiting" }] },
            { kind: "calc", label: "True and True", left: "True", op: "and", right: "True", result: "True" },
          ],
        },
        {
          title: "Back in L: left True → right",
          body:
            "`True and dfs(LR)` cannot short-circuit - the right side must be evaluated. LR = 1 also matches and has no children, so `dfs(LR) = True`.\n\nL therefore returns `True and True = True`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(LR)", args: "node = 1", state: "active" }, { name: "dfs(L)", state: "waiting" }, { name: "dfs(root)", state: "waiting" }] },
            { kind: "vars", items: [{ name: "left result", value: "True", state: "found" }, { name: "next", value: "dfs(LR)" }] },
          ],
        },
        {
          title: "L is done → root asks R",
          body:
            "The left subtree returned True, so the root's `and` moves on to the right subtree. R = 1 matches too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(R)", args: "node = 1", state: "active" }, { name: "dfs(root)", state: "waiting" }] },
            { kind: "vars", items: [{ name: "dfs(L)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "dfs(R): left None, then RR",
          body:
            "R's left child is None → `dfs(None) = True`, so the `and` continues to RR = 1. RR matches and is a leaf → True.\n\n`dfs(R) = True and True = True`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(RR)", args: "node = 1", state: "active" }, { name: "dfs(R)", state: "waiting" }, { name: "dfs(root)", state: "waiting" }] },
            { kind: "vars", items: [{ name: "dfs(R.left)", value: "dfs(None) = True" }, { name: "dfs(R.right)", value: "dfs(RR)" }] },
          ],
        },
        {
          title: "True and True → return True",
          body:
            "Every frame unwinds with True: `dfs(root) = dfs(L) and dfs(R) = True and True`. Only the tree's height is kept on the stack - O(h) space, no list of values.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", args: "True and True = True", state: "returning" }] },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "iterative-dfs",
      name: "Iterative DFS",
      tagline: "Pop nodes off a stack and compare each with the root - stop at the first mismatch.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    if node is None: continue",
        "    if node.val != root.val: return False",
        "    stack.append(node.left)",
        "    stack.append(node.right)",
        "return True",
      ],
      code: `def is_unival_tree(root):
    stack = [root]
    while stack:
        node = stack.pop()
        if not node:
            continue
        if node.val != root.val:
            return False
        stack.append(node.left)
        stack.append(node.right)
    return True`,
      steps: [
        {
          title: "Trace a tree that fails",
          body:
            "The canonical tree is all 1s, so no comparison ever fails and the early exit never shows. This approach is exactly about stopping at the first mismatch - so trace LeetCode's second example instead: `[2,2,2,5,2]` → false, where the left child of L holds 5.\n\nNodes: root 2, L 2, R 2, LL 5, LR 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "active" },
                { label: "2", parent: 0, side: "L", tag: "L" },
                { label: "2", parent: 0, side: "R", tag: "R" },
                { label: "5", parent: 1, side: "L", tag: "LL" },
                { label: "2", parent: 1, side: "R", tag: "LR" },
              ],
              pointers: [{ name: "root", node: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "root (2)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop root off the stack",
          body:
            "`stack.pop()` removes the top - root - and binds it to `node`. The stack is empty now; the node itself is what gets compared next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "node", value: "2" }] },
          ],
        },
        {
          title: "Compute 2 != 2 → no return",
          body:
            "Compare before deciding: `2 != 2` is False, so the function does **not** return here - it falls through to pushing the children.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "2 != 2 is False → no return" },
            { kind: "vars", items: [{ name: "node", value: "2" }, { name: "root.val", value: "2" }] },
          ],
        },
        {
          title: "Push left, then right",
          body:
            "Both children are appended unconditionally - even when they are None. Order matters: left is pushed first, so right sits on top and is popped next (LIFO).\n\n`stack = [L, R]`, top = R.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "L", state: "active" },
                { label: "2", parent: 0, side: "R", tag: "R", state: "active" },
                { label: "5", parent: 1, side: "L", tag: "LL" },
                { label: "2", parent: 1, side: "R", tag: "LR" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "R (2)", state: "active" }, { value: "L (2)" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop R = 2 → push null, null",
          body:
            "R matches root.val, so we push its children - both None: `stack = [L, None, None]`, top = None.\n\nThe pushes happen without any check; the None check is done when a node is popped.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "L", state: "active" },
                { label: "2", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", tag: "LL" },
                { label: "2", parent: 1, side: "R", tag: "LR" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "None" }, { value: "None" }, { value: "L (2)" }], topLabel: "top" },
          ],
        },
        {
          title: "None on top → continue",
          body:
            "`if not node: continue` - None is falsy, so the loop skips it and pops again. Twice in a row here, until L is back on top.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "L (2)", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "not None", value: "True → continue" }] },
          ],
        },
        {
          title: "Pop L = 2 → push 5 and 2",
          body:
            "L matches root.val. Push LL = 5 first, then LR = 2: bottom to top the stack is `[LL (5), LR (2)]`, so LR sits on top and is popped next.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", tag: "R" },
                { label: "5", parent: 1, side: "L", tag: "LL", state: "active" },
                { label: "2", parent: 1, side: "R", tag: "LR", state: "active" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "LR (2)", state: "active" }, { value: "LL (5)" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop LR = 2 → push nulls",
          body:
            "LR matches, its children are None: `stack = [LL (5), None, None]`. Pop the two Nones with `continue` and LL is on top.\n\nNothing about LL was checked yet - it is only now that it gets popped.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", tag: "LL", state: "active" },
                { label: "2", parent: 1, side: "R", tag: "LR", state: "visited" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "None" }, { value: "None" }, { value: "LL (5)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop LL: compute 5 == 2",
          body:
            "After the Nones are skipped, `node = 5`. Compute the comparison before deciding: `5 == 2` is False, so `node.val != root.val` is True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "calc", left: "5", op: "==", right: "2", result: "False", verdictText: "not equal → the if is True" },
          ],
        },
        {
          title: "Return False",
          body:
            "The mismatch returns False immediately - the nodes still unvisited never need to be checked. On a tree where everything matches, the stack would drain and the function would return True.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "2", tag: "root", state: "visited" },
                { label: "2", parent: 0, side: "L", tag: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", tag: "R", state: "visited" },
                { label: "5", parent: 1, side: "L", tag: "LL", state: "compare" },
                { label: "2", parent: 1, side: "R", tag: "LR", state: "visited" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "5 ≠ 2 at node LL" },
          ],
        },
      ],
    },
  ],
};
