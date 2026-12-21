import type { Lesson } from "../../lib/types";

export const binaryTreeLongestConsecutiveSequence: Lesson = {
  question: 298,
  statement:
    "Given the `root` of a binary tree, return the length of the longest consecutive sequence path. A consecutive path is a parent-child chain where every node's value is exactly one more than its parent's - it may start at any node and always runs downward.",
  example: {
    input: "root = [1,null,3,2,4,null,null,null,5]",
    output: "3",
    explanation: "The longest consecutive path is 3 → 4 → 5.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "every-node-as-start",
      name: "Every node as a start",
      tagline: "Try each node as the beginning of a path and walk down while values increase by exactly 1.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "chain(node, expected):",
        "    if node is None or node.val != expected: return 0",
        "    return 1 + max(chain(left, val+1), chain(right, val+1))",
        "visit(node):",
        "    if node is None: return",
        "    best = max(best, chain(node, node.val))",
        "    visit(node.left); visit(node.right)",
        "visit(root)",
        "return best",
      ],
      code: `def longest_consecutive(root):
    best = 0

    def chain(node, expected):
        if node is None or node.val != expected:
            return 0
        left = chain(node.left, node.val + 1)
        right = chain(node.right, node.val + 1)
        return 1 + max(left, right)

    def visit(node):
        nonlocal best
        if node is None:
            return
        best = max(best, chain(node, node.val))
        visit(node.left)
        visit(node.right)

    visit(root)
    return best`,
      steps: [
        {
          title: "Every node can be a start",
          body:
            "A consecutive path can begin **anywhere**, so the most literal solution tries every node as the start and walks downward as long as each child is exactly one bigger than its parent.\n\n`visit(1)` begins at the root and calls `chain(1, expected = 1)`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "start", value: "1" }, { name: "expected", value: "1" }, { name: "best", value: "0" }] },
            { kind: "array", label: "run", values: [1], states: { 0: "active" }, caption: "the chain starting at 1" },
          ],
        },
        {
          title: "From 1: children expect 1 + 1 = 2",
          body:
            "The first check is `node.val == expected`: 1 equals 1, so the run is alive. Each child must continue the chain, which means it must equal `node.val + 1`.\n\nCompute that first: `1 + 1 = 2`. The only child of 1 is 3, and 3 ≠ 2 - the chain stops there. `chain(1)` returns 1, so `best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "visited", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "child 3 ≠ 2 → chain stops" },
            { kind: "vars", items: [{ name: "expected", value: "2" }, { name: "child", value: "3" }, { name: "match", value: "no", state: "muted" }, { name: "best", value: "1", state: "new" }] },
            { kind: "array", label: "run", values: [1], states: { 0: "visited" } },
          ],
        },
        {
          title: "Start at 3: 3 + 1 = 4, but 2 ≠ 4",
          body:
            "`visit` moves on to node 3. Its left child is 2, and the expected value is `3 + 1 = 4`.\n\nSince 2 ≠ 4 this branch dies immediately and contributes 0. The best found so far (1) is untouched.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "active", 3: "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "child 2 ≠ 4 → stop" },
            { kind: "vars", items: [{ name: "expected", value: "4" }, { name: "child", value: "2" }, { name: "match", value: "no", state: "muted" }, { name: "best", value: "1" }] },
            { kind: "array", label: "run", values: [3], states: { 0: "active" } },
          ],
        },
        {
          title: "3's right child: 3 + 1 = 4 = 4",
          body:
            "The other child of 3 is 4. Expected `3 + 1 = 4`, actual 4 - equal, so `chain` recurses into 4 and will return `1 +` whatever comes back from there.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "active", 4: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "child 4 → continue" },
            { kind: "array", label: "run", values: [3, 4], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "4's child: 4 + 1 = 5 = 5",
          body:
            "From 4 the only child is 5: `4 + 1 = 5` matches. 5 has no children, so `chain(5, 5)` returns 1 all by itself.\n\nSo `chain(4)` computes `1 + max(0, 1)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 4: "active", 8: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "child 5 → continue" },
            { kind: "array", label: "run", values: [3, 4, 5], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "vars", items: [{ name: "chain(5)", value: "1" }] },
          ],
        },
        {
          title: "Unwind: 1 + 1 = 2, then 1 + 2 = 3",
          body:
            "Coming back up the recursion: `chain(4) = 1 + 1 = 2`, and then `chain(3) = 1 + 2 = 3` because its right child contributed 2.\n\n`best` jumps from 1 to 3 - the path 3 → 4 → 5.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "chain(4)", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "chain(3)", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "new best" },
            { kind: "array", label: "run", values: [3, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Later starts only repeat work",
          body:
            "`visit` still runs on 2, 4 and 5. Starting from 2 or 5 gives 1; starting from 4 gives 2 - nothing beats 3, so `best` stays 3.\n\nNotice that 4 → 5 was already walked inside `chain(3)`. Every start re-walks its subtree, which makes this O(n·h) - quadratic on a skew tree.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "out", 2: "visited", 3: "out", 4: "visited", 8: "visited" },
            },
            { kind: "vars", items: [{ name: "start 2", value: "1" }, { name: "start 4", value: "2" }, { name: "start 5", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All starts tried. The longest consecutive path has 3 nodes: 3 → 4 → 5.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "found", 4: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "3 → 4 → 5" },
          ],
        },
      ],
    },
    {
      id: "top-down-dfs",
      name: "Top-down DFS",
      tagline: "Carry the parent and the current run length down - each node decides in O(1) whether the run continues.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "dfs(node, parent, length):",
        "    if node is None: return",
        "    if parent and node.val == parent.val + 1:",
        "        length += 1",
        "    else:",
        "        length = 1",
        "    best = max(best, length)",
        "    dfs(node.left, node, length); dfs(node.right, node, length)",
        "dfs(root, None, 0)",
        "return best",
      ],
      code: `def longest_consecutive(root):
    best = 0

    def dfs(node, parent, length):
        nonlocal best
        if node is None:
            return
        if parent is not None and node.val == parent.val + 1:
            length += 1
        else:
            length = 1
        best = max(best, length)
        dfs(node.left, node, length)
        dfs(node.right, node, length)

    dfs(root, None, 0)
    return best`,
      steps: [
        {
          title: "dfs(1, None, 0): no parent → length 1",
          body:
            "Instead of restarting at every node, carry two things down the recursion: the **parent** and the **length of the run ending at the current node**. At the root there is no parent, so the `else` branch sets `length = 1` and `best = max(0, 1) = 1`.\n\nThen both children are called with this node as their parent.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "parent=None · length=1", state: "active" }] },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "dfs(3): 1 + 1 = 2, but 3 ≠ 2",
          body:
            "At 3 the parent is 1. The run could only continue if `parent.val + 1` equals this node - compute it first: `1 + 1 = 2`.\n\n3 ≠ 2, so the run breaks: `length` resets to 1 and `best` stays 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "parent=1 · length=1", state: "active" },
                { name: "dfs(1)", args: "parent=None · length=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "3 ≠ 2 → reset" },
            { kind: "vars", items: [{ name: "length", value: "1 (reset)", state: "muted" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "dfs(2): 3 + 1 = 4, but 2 ≠ 4",
          body:
            "The left child of 3 is 2. Expected next value: `3 + 1 = 4`; actual 2 - mismatch again, so `length` resets to 1.\n\n2 is a leaf: its two `None` children return immediately.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "parent=3 · length=1", state: "active" },
                { name: "dfs(3)", args: "parent=1 · length=1", state: "waiting" },
                { name: "dfs(1)", args: "parent=None · length=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "2 ≠ 4 → reset" },
          ],
        },
        {
          title: "dfs(4): 3 + 1 = 4 = 4 → length 2",
          body:
            "Now the right child of 3: expected `3 + 1 = 4`, actual 4 - match. `length` grows from 1 to 2 and `best = max(1, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "parent=3 · length=2", state: "active" },
                { name: "dfs(3)", args: "parent=1 · length=1", state: "waiting" },
                { name: "dfs(1)", args: "parent=None · length=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "4 = 4 → extend" },
            { kind: "vars", items: [{ name: "length", value: "1 + 1 = 2", state: "new" }, { name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "dfs(5): 4 + 1 = 5 = 5 → length 3",
          body:
            "The only child of 4 is 5: `4 + 1 = 5` matches, so `length` becomes 3 and `best = max(2, 3) = 3`.\n\n5 has no children - the recursion now unwinds all the way back.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 4: "visited", 8: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "parent=4 · length=3", state: "active" },
                { name: "dfs(4)", args: "parent=3 · length=2", state: "waiting" },
                { name: "dfs(3)", args: "parent=1 · length=1", state: "waiting" },
                { name: "dfs(1)", args: "parent=None · length=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 = 5 → extend" },
            { kind: "vars", items: [{ name: "length", value: "2 + 1 = 3", state: "found" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "All frames return → best = 3",
          body:
            "Every `None` child just returns at the base case. Each real node is entered exactly once and does O(1) work, so the traversal is O(n) time with O(h) stack space.\n\nThe answer is the largest run ever seen: 3, the path 3 → 4 → 5.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "found", 4: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dfs",
      name: "Bottom-up DFS",
      tagline: "Each node returns the longest run starting at itself - the parent extends it only when the child is exactly one bigger.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "dfs(node):",
        "    if node is None: return 0",
        "    left = dfs(node.left); right = dfs(node.right)",
        "    length = 1",
        "    if left child == node.val + 1: length = max(length, left + 1)",
        "    if right child == node.val + 1: length = max(length, right + 1)",
        "    best = max(best, length)",
        "    return length",
        "dfs(root); return best",
      ],
      code: `def longest_consecutive(root):
    best = 0

    def dfs(node):
        nonlocal best
        if node is None:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        length = 1
        if node.left and node.left.val == node.val + 1:
            length = max(length, left + 1)
        if node.right and node.right.val == node.val + 1:
            length = max(length, right + 1)
        best = max(best, length)
        return length

    dfs(root)
    return best`,
      steps: [
        {
          title: "Post-order: children answer first",
          body:
            "Flip the question at every node: *what is the longest consecutive run that starts here and goes down?* To answer it, a node needs its children's answers first - so `dfs(1)` immediately calls `dfs(None)` and `dfs(3)` before computing anything.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "left=? · right=?", state: "active" }] },
            { kind: "vars", items: [{ name: "left", value: "?" }, { name: "right", value: "?" }] },
          ],
        },
        {
          title: "dfs(3) needs 2 and 4",
          body:
            "The same rule at 3: call `dfs(2)` and `dfs(4)` first. The stack is now three frames deep - the deepest call always runs first.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "left=? · right=?", state: "active" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf → returns 1, best = 1",
          body:
            "At 2 both children are `None`, so `left = right = 0`. `length` starts at 1 (the node itself) and neither child check can add anything: `best = max(0, 1) = 1`, and the frame returns 1.\n\nBack inside `dfs(3)`, the variable `left` is now 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "active", 3: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns 1", state: "returning" },
                { name: "dfs(3)", args: "left=1 · right=?", state: "waiting" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "0" }, { name: "length", value: "1" }, { name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "At 3: left child 2 vs 3 + 1 = 4 → no",
          body:
            "3 has its left answer now. Check: is `node.left.val` equal to `node.val + 1`? Compute `3 + 1 = 4` first; the left child is 2, so no - `length` stays 1.\n\nThen the right child is requested: `dfs(4)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 2: "out", 3: "active", 4: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "left child is 2 → no" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "left=? · right=?", state: "active" },
                { name: "dfs(3)", args: "left=1 · right=?", state: "waiting" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "length", value: "1" }] },
          ],
        },
        {
          title: "dfs(4) descends to 5",
          body:
            "4 calls `dfs(None)` for its left side (returns 0) and `dfs(5)` for its right side. 5 is a leaf, so it answers quickly.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 4: "visited", 8: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "left=? · right=?", state: "active" },
                { name: "dfs(4)", args: "left=0 · right=?", state: "waiting" },
                { name: "dfs(3)", args: "left=1 · right=?", state: "waiting" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 is a leaf → returns 1",
          body:
            "Like 2: `left = right = 0`, `length = 1`, `best = max(1, 1) = 1` (no change), return 1.\n\nThat 1 lands in `right` of `dfs(4)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "returns 1", state: "returning" },
                { name: "dfs(4)", args: "left=0 · right=1", state: "waiting" },
                { name: "dfs(3)", args: "left=1 · right=?", state: "waiting" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "At 4: 4 + 1 = 5 = 5 → length 2",
          body:
            "The right child of 4 is 5: `4 + 1 = 5` matches, so the run may extend through it. With `right = 1`: `length = max(1, 1 + 1) = 2`.\n\n`best` becomes 2 and `dfs(4)` returns 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 4: "active", 8: "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "right child is 5" },
            { kind: "calc", label: "length", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "returns 2", state: "returning" },
                { name: "dfs(3)", args: "left=1 · right=2", state: "waiting" },
                { name: "dfs(1)", args: "left=0 · right=?", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "At 3: 3 + 1 = 4 = 4 → length 3",
          body:
            "Back at 3 the right answer is 2. Check `3 + 1 = 4` against the right child 4 - match - so `length = max(1, 2 + 1) = 3`.\n\n`best` becomes 3: the run 3 → 4 → 5.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 3: "active", 4: "found", 8: "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "right child is 4" },
            { kind: "calc", label: "length", left: "2", op: "+", right: "1", result: "3" },
            { kind: "array", label: "run", values: [3, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "At 1: 1 + 1 = 2 ≠ 3 → best stays 3",
          body:
            "Finally the root: its right child is 3, but `1 + 1 = 2` is not 3, so `length` stays 1. `best = max(3, 1) = 3` and `dfs(1)` returns 1.\n\nEvery node was visited exactly once - O(n) time, O(h) stack.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", "null", "null", 5],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR", "LLL", "LRR"],
              states: { 0: "active", 2: "found", 4: "found", 8: "found" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "right child is 3 → no" },
            { kind: "answer", label: "return", value: "3", sub: "best never decreased · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
