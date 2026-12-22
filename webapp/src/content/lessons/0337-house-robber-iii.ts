import type { Lesson } from "../../lib/types";

export const houseRobberIII: Lesson = {
  question: 337,
  statement:
    "A thief has found a neighborhood shaped like a binary tree, where each node holds some money. He cannot rob two directly-linked houses in the same night - robbing a node locks its children. Given the tree's `root`, return the maximum amount he can rob.",
  example: {
    input: "root = [3, 2, 3, null, 3, null, 1]",
    output: "7",
    explanation: "Rob the root 3, the 3 below 2 and the 1 below the right 3: 3 + 3 + 1 = 7.",
  },
  tags: ["Tree", "Depth-First Search", "Dynamic Programming", "Binary Tree"],
  approaches: [
    {
      id: "naive-recursion",
      name: "Naive recursion",
      tagline: "At every node: rob it and recurse on grandchildren, or skip it and recurse on children.",
      time: "exponential",
      space: "O(h)",
      pseudocode: [
        "rob(node):",
        "    if node is None: return 0",
        "    take = node.val",
        "    take += rob(node.left.left) + rob(node.left.right)",
        "    take += rob(node.right.left) + rob(node.right.right)",
        "    skip = rob(node.left) + rob(node.right)",
        "    return max(take, skip)",
      ],
      code: `def rob(root):
    if not root:
        return 0
    take = root.val
    if root.left:
        take += rob(root.left.left) + rob(root.left.right)
    if root.right:
        take += rob(root.right.left) + rob(root.right.right)
    skip = rob(root.left) + rob(root.right)
    return max(take, skip)`,
      steps: [
        {
          title: "Root call: rob(3)",
          body:
            "Every node offers the same two choices: **rob it** - then its children are locked - or **skip it** - then its children are free. The naive version explores both and returns the larger.\n\nWe start at the root, the 3 at the top.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
              caption: "root 3 · children 2 and 3 · grandchildren 3 and 1",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "rob", args: "node = 3 (root)", state: "active" }] },
          ],
        },
        {
          title: "take = root.val = 3",
          body:
            "First the 'rob it' branch. `take` starts as the root's own 3, and then we may only add money from the **grandchildren** - the children are off-limits once the root is robbed.\n\nThe root's grandchildren are the 3 under 2 and the 1 under the right 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "compare" },
                { label: "1", parent: 2, side: "R", state: "compare" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "vars", items: [{ name: "take", value: "3" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob", args: "node = 3 (root)", state: "active" },
                { name: "rob", args: "node.left.left = None · node.left.right = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Grandchild rob(3) = 3",
          body:
            "Recurse into the 3 under 2. It is a leaf: `take = 3`, `skip = 0`, so it returns `max(3, 0) = 3`. Both numbers were computed before the max.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "1", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob", args: "node = 3 (2's right)", state: "active" },
                { name: "rob", args: "node = 3 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "3" }, { name: "skip", value: "0" }, { name: "returns", value: "max(3, 0) = 3", state: "found" }] },
          ],
        },
        {
          title: "Grandchild rob(1) = 1",
          body: "Same story for the 1 under the right 3: a leaf returns `max(1, 0) = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "active" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob", args: "node = 1 (right 3's right)", state: "active" },
                { name: "rob", args: "node = 3 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "1" }, { name: "skip", value: "0" }, { name: "returns", value: "max(1, 0) = 1", state: "found" }] },
          ],
        },
        {
          title: "take = 3 + 3 + 1 = 7",
          body:
            "Back at the root, finish the sum: own 3 + left grandchild 3 + right grandchild 1 = **7**. The null grandchildren contributed 0.\n\nThis is the full payoff of robbing the root - computed before comparing anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "take", left: "3 + 3", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: "skip needs rob(2): take 2, skip 3",
          body:
            "Now the 'skip it' branch: `skip = rob(left) + rob(right)`. First `rob(2)`: its take is `2 + 0 = 2` (no grandchildren), and its skip re-solves the leaf `rob(3)`: `0 + 3 = 3`.\n\nThat leaf was already solved in the previous steps - the naive version solves it again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "compare" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob", args: "node = 2 (root's left)", state: "active" },
                { name: "rob", args: "node = 3 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "2 + 0 = 2" }, { name: "skip", value: "0 + 3 = 3", state: "new" }] },
          ],
        },
        {
          title: "rob(2) = max(2, 3) = 3",
          body: "Compare the two computed values: taking the 2 gives only 2, but skipping it frees its child 3. So `rob(2)` returns **3**.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "vars", items: [{ name: "rob(2)", value: "max(2, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "rob(3) on the right: take 3, skip 1",
          body: "Next `rob(3)`, the root's right child: take = `3 + 0 = 3` (no grandchildren), skip = `0 + rob(1) = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R", state: "compare" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob", args: "node = 3 (root's right)", state: "active" },
                { name: "rob", args: "node = 3 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "3 + 0 = 3" }, { name: "skip", value: "0 + 1 = 1" }] },
          ],
        },
        {
          title: "rob(3) = max(3, 1) = 3",
          body: "3 beats 1, so the right subtree contributes **3**.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            { kind: "vars", items: [{ name: "rob(3)", value: "max(3, 1) = 3", state: "found" }] },
          ],
        },
        {
          title: "skip = 3 + 3 = 6",
          body: "Both child results are in: `skip = rob(2) + rob(3) = 3 + 3 = 6`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "skip", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "max(7, 6) = 7 → return",
          body:
            "Both branches are complete: robbing the root gives 7, skipping it gives 6. Return the larger - **7**.\n\nCorrect, but the same subtrees were solved over and over: that is what the next approaches fix.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "7" }, { name: "skip", value: "6" }, { name: "max(take, skip)", value: "7", state: "found" }] },
            { kind: "answer", label: "return", value: "7", sub: "3 + 3 + 1" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but cache each node's answer so no subtree is ever solved twice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "rob(root):",
        "    memo = {}",
        "    go(node):",
        "        if node is None: return 0",
        "        if node in memo: return memo[node]",
        "        take = node.val + go(node.left children) + go(node.right children)",
        "        skip = go(node.left) + go(node.right)",
        "        memo[node] = max(take, skip)",
        "        return memo[node]",
        "    return go(root)",
      ],
      code: `def rob(root):
    memo = {}
    def go(node):
        if not node:
            return 0
        if node in memo:
            return memo[node]
        take = node.val
        if node.left:
            take += go(node.left.left) + go(node.left.right)
        if node.right:
            take += go(node.right.left) + go(node.right.right)
        skip = go(node.left) + go(node.right)
        memo[node] = max(take, skip)
        return memo[node]
    return go(root)`,
      steps: [
        {
          title: "Cache every answer",
          body:
            "The naive version keeps re-solving the same subtrees. Fix: a dictionary `memo` mapping node → its final answer. Before doing any work, check the cache; after finishing, store the result.\n\n`memo` starts empty.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "go", args: "node = 3 (root)", state: "active" }] },
          ],
        },
        {
          title: "Leaf 3: take 3, skip 0 → memo 3",
          body:
            "The leaf 3 under 2 computes `take = 3`, `skip = 0`, so `max(3, 0) = 3` is stored as `memo[3]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "1", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 3 }],
            },
            { kind: "hash", label: "memo", entries: [{ key: "3 (2's right)", value: "max(3, 0) = 3", state: "new" }] },
          ],
        },
        {
          title: "Leaf 1 → memo 1",
          body: "The leaf 1 under the right 3 computes `max(1, 0) = 1` and caches it too.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "active" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3 (2's right)", value: "3" },
                { key: "1", value: "max(1, 0) = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root take = 3 + 3 + 1 = 7",
          body: "Same take computation as before, but both grandchildren now come straight from the cache.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "take", left: "3 + 3", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: "rob(2): take 2, skip asks rob(3)",
          body:
            "Move to `skip = go(left) + go(right)`. Inside `go(2)`: take = `2 + 0 = 2`, then skip calls `go(3)`, the 3 under 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "compare" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "go", args: "node = 2 (root's left)", state: "active" },
                { name: "go", args: "node = 3 (root)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "take", value: "2 + 0 = 2" }] },
          ],
        },
        {
          title: "Memo hit: 3 returns instantly",
          body:
            "`go(3)` checks `node in memo` - and it is there, from the very first leaf step. It returns 3 immediately, without touching the children.\n\nThe naive version re-solved this whole subtree; here it is one dictionary lookup.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why O(n)",
            text: "Each node is fully computed once and then answered from the cache forever, so every node costs O(1) work in total.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3 (2's right)", value: "3", state: "found" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "skip", value: "0 + 3 = 3", state: "found" }] },
          ],
        },
        {
          title: "go(2) = max(2, 3) = 3 → memo",
          body: "Compare the computed values: `max(2, 3) = 3`, cached as `memo[2]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3 (2's right)", value: "3" },
                { key: "1", value: "1" },
                { key: "2", value: "max(2, 3) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "go(3): take 3, skip 1 → memo 3",
          body:
            "The right child of the root: take = `3 + 0 = 3`, skip = `go(1) = 1` (a memo hit). `max(3, 1) = 3` joins the cache.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3 (2's right)", value: "3" },
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3 (root's right)", value: "max(3, 1) = 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "skip = 3 + 3 = 6",
          body: "Back at the root: `skip = go(2) + go(3) = 3 + 3 = 6`, both from the cache.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "skip", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "max(7, 6) = 7 → return",
          body:
            "The root's two branches are 7 (rob) and 6 (skip). Return **7** - the same answer as the naive version, but every subtree was solved only once.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "3 (2's right)", value: "3" },
                { key: "1", value: "1" },
                { key: "2", value: "3" },
                { key: "3 (root's right)", value: "3" },
                { key: "3 (root)", value: "max(7, 6) = 7", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rob-skip-pair",
      name: "DFS returning (rob, skip)",
      tagline: "One pass, no cache: every call returns both answers - best if robbed, best if skipped.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "dfs(node):",
        "    if node is None: return (0, 0)",
        "    rob_l, skip_l = dfs(node.left)",
        "    rob_r, skip_r = dfs(node.right)",
        "    rob = node.val + skip_l + skip_r",
        "    skip = max(rob_l, skip_l) + max(rob_r, skip_r)",
        "    return (rob, skip)",
        "answer = max(dfs(root))",
      ],
      code: `def rob(root):
    def dfs(node):
        if not node:
            return 0, 0
        rob_l, skip_l = dfs(node.left)
        rob_r, skip_r = dfs(node.right)
        rob = node.val + skip_l + skip_r
        skip = max(rob_l, skip_l) + max(rob_r, skip_r)
        return rob, skip
    return max(dfs(root))`,
      steps: [
        {
          title: "Two numbers per subtree",
          body:
            "The memo approach stores one number per node, but a parent needs to know two things: what the subtree gives if the parent **is** robbed, and what it gives if the parent is **skipped**.\n\nSo let every call return the pair `(rob, skip)`: `rob` = best with this node robbed, `skip` = best with it skipped. Then one traversal suffices.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "rob", value: "node is robbed → children must be skipped" },
                { name: "skip", value: "node is skipped → children are free" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node = 3 (root)", state: "active" }] },
          ],
        },
        {
          title: "Leaf 1: rob = 1 + 0 + 0 = 1",
          body:
            "The 1 under the right 3 has no children, so their pairs are `(0, 0)`. For `rob` we add the children's **skip** values: `1 + 0 + 0 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R", state: "active" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            { kind: "vars", items: [{ name: "rob_l, skip_l", value: "(0, 0)" }, { name: "rob_r, skip_r", value: "(0, 0)" }, { name: "rob", value: "1 + 0 + 0 = 1", state: "new" }] },
          ],
        },
        {
          title: "Leaf 1: skip = max(0,0) + max(0,0) = 0",
          body:
            "For `skip` the children are free, so we take the best of each child's pair: `max(0, 0) + max(0, 0) = 0`.\n\nThe leaf returns `(1, 0)` upward.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 4 }],
            },
            { kind: "vars", items: [{ name: "skip", value: "max(0, 0) + max(0, 0) = 0", state: "new" }, { name: "returns", value: "(rob, skip) = (1, 0)", state: "found" }] },
          ],
        },
        {
          title: "Leaf 3: returns (3, 0)",
          body: "The leaf 3 under 2 behaves the same way: `rob = 3 + 0 + 0 = 3`, `skip = 0` → `(3, 0)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "R", state: "active" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 3 }],
            },
            { kind: "vars", items: [{ name: "rob", value: "3 + 0 + 0 = 3" }, { name: "skip", value: "0" }, { name: "returns", value: "(3, 0)", state: "found" }] },
          ],
        },
        {
          title: "Node 3 (right): rob = 3 + 0 + 0 = 3",
          body:
            "The right 3 gets pairs `(0, 0)` from its missing left child and `(1, 0)` from the 1. Compute `rob` first: add the children's skip values, `3 + 0 + 0 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            { kind: "vars", items: [{ name: "left", value: "(0, 0)" }, { name: "right", value: "(1, 0)" }, { name: "rob", value: "3 + 0 + 0 = 3", state: "new" }] },
          ],
        },
        {
          title: "Node 3: skip = max(0,0) + max(1,0) = 1",
          body:
            "Now `skip`: each child contributes its better option: `max(0, 0) + max(1, 0) = 0 + 1 = 1`.\n\nThe node returns `(3, 1)` - rob it for 3, or skip it and get 1 from below.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            { kind: "vars", items: [{ name: "skip", value: "max(0, 0) + max(1, 0) = 1", state: "new" }, { name: "returns", value: "(3, 1)", state: "found" }] },
          ],
        },
        {
          title: "Node 2: rob = 2 + 0 + 0 = 2",
          body:
            "2 has pairs `(0, 0)` (no left child) and `(3, 0)` (the leaf 3). Its `rob` is `2 + 0 + 0 = 2` - robbing 2 forces both children to be skipped, and their skips are 0.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "vars", items: [{ name: "left", value: "(0, 0)" }, { name: "right", value: "(3, 0)" }, { name: "rob", value: "2 + 0 + 0 = 2", state: "new" }] },
          ],
        },
        {
          title: "Node 2: skip = max(0,0) + max(3,0) = 3",
          body: "Then `skip = max(0, 0) + max(3, 0) = 0 + 3 = 3`, so 2 returns `(2, 3)`: rob it for 2, or skip it and keep the 3 below.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "vars", items: [{ name: "skip", value: "max(0, 0) + max(3, 0) = 3", state: "new" }, { name: "returns", value: "(2, 3)", state: "found" }] },
          ],
        },
        {
          title: "Root: rob = 3 + 3 + 1 = 7",
          body:
            "The root receives `(2, 3)` from the left and `(3, 1)` from the right. Robbing it means adding its own 3 to the children's **skip** values: `3 + 3 + 1 = 7`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "rob", left: "3 + 3", op: "+", right: "1", result: "7" },
          ],
        },
        {
          title: "Root: skip = max(2,3) + max(3,1) = 6",
          body:
            "Skipping the root frees both children, so each contributes its best: `max(2, 3) + max(3, 1) = 3 + 3 = 6`.\n\nNow both numbers exist - only now do we compare.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "R", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "vars", items: [{ name: "rob", value: "7" }, { name: "skip", value: "max(2, 3) + max(3, 1) = 6", state: "new" }] },
          ],
        },
        {
          title: "max(7, 6) = 7 → answer",
          body:
            "The root's pair is `(7, 6)`. Since there is no parent above it, take the best of the two: **7**.\n\nEvery node was visited exactly once, with no cache - the pair carries all the information a parent needs.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwound)",
              frames: [{ name: "dfs", args: "root → returns (7, 6)", state: "done" }],
            },
            { kind: "vars", items: [{ name: "max(7, 6)", value: "7", state: "found" }] },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
