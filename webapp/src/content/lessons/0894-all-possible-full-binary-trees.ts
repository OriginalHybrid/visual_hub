import type { Lesson } from "../../lib/types";

export const allPossibleFullBinaryTrees: Lesson = {
  question: 894,
  statement:
    "Given an integer `n`, return all possible full binary trees with exactly `n` nodes. Each node has value `0`, and every node must have either 0 or 2 children. Return the root of each tree, in any order.",
  example: {
    input: "n = 7",
    output:
      "[[0,0,0,null,null,0,0,null,null,0,0],[0,0,0,null,null,0,0,0,0],[0,0,0,0,0,0,0],[0,0,0,0,0,null,null,null,null,0,0],[0,0,0,0,0,null,null,0,0]]",
    explanation:
      "The root splits its 6 descendants as 1+5 (2 shapes), 3+3 (1 shape) or 5+1 (2 shapes): 2 + 1 + 2 = 5 trees.",
  },
  tags: ["Dynamic Programming", "Tree", "Binary Tree", "Recursion", "Memoization"],
  approaches: [
    {
      id: "filter-all-trees",
      name: "All trees, then filter",
      tagline: "Generate every binary tree with n nodes, keep only the full ones.",
      time: "O(Catalan(n) · n)",
      space: "O(Catalan(n) · n)",
      pseudocode: [
        "def all_possible_fbt(n):",
        "    candidates = every binary tree shape with n nodes",
        "    keep = []",
        "    for t in candidates:",
        "        if is_full(t):",
        "            keep.append(t)",
        "    return keep",
        "def is_full(t):",
        "    if t is None: return True",
        "    if exactly one of t.left / t.right is None: return False",
        "    return is_full(t.left) and is_full(t.right)",
      ],
      code: `def all_possible_fbt(n):
    def all_trees(k):
        if k == 0:
            return [None]
        out = []
        for left_size in range(k):
            for left in all_trees(left_size):
                for right in all_trees(k - 1 - left_size):
                    out.append(TreeNode(0, left, right))
        return out
    def is_full(t):
        if t is None:
            return True
        if (t.left is None) != (t.right is None):
            return False
        return is_full(t.left) and is_full(t.right)
    return [t for t in all_trees(n) if is_full(t)]`,
      steps: [
        {
          title: "429 candidates for n = 7",
          body:
            "A binary tree with 7 nodes may put 0, 1 or 2 children under each node - we first generate them all, then throw away the non-full ones.\n\nThe number of binary tree shapes with 7 nodes is the Catalan number C(7) = 429. Only a handful are full, so most of this work is wasted.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "recursion", frames: [{ name: "all_trees(7)", args: "generate every binary shape", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "candidates", value: "Catalan(7) = 429" },
                { name: "kept so far", value: "?" },
              ],
            },
          ],
        },
        {
          title: "A leaf is 0 + 0",
          body:
            "The generator is recursive too: `all_trees(k)` picks `left_size` from 0 to k−1 and pairs every left shape with every right shape. For k = 1 the only choice is `left_size = 0`: the empty tree on both sides.\n\n`1 × 1 = 1` shape - a single node. That is also why `k = 0` must return `[None]` instead of `[]`: the empty side has to contribute exactly one “nothing”.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "all_trees(1)",
              nodes: [{ label: "0" }],
              caption: "one shape: a single node",
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "empty left × empty right" },
          ],
        },
        {
          title: "Root with one child → reject",
          body:
            "Take a candidate whose root has a left child but no right child: `[0, 0]`.\n\n`t.left is None` is False and `t.right is None` is True - exactly one side is missing - so the test `False != True` is True and `is_full` returns False before looking any deeper.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "candidate",
              nodes: [
                { label: "0", state: "compare" },
                { label: "0", parent: 0, side: "L", state: "compare" },
              ],
              caption: "root has a left child, no right child",
            },
            {
              kind: "vars",
              items: [
                { name: "t.left", value: "present" },
                { name: "t.right", value: "missing", state: "muted" },
                { name: "is_full(t)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Deeper one-child node → reject too",
          body:
            "This candidate's root is fine - it has two children - but the right child has only a left child: `[0, 0, 0, null, null, 0]`.\n\n`is_full` recurses into both sides, and the right call hits the exact same one-child test: `(left is None) != (right is None)` is True, so the whole tree is rejected.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "candidate",
              nodes: [
                { label: "0", state: "visited" },
                { label: "0", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L", state: "compare" },
              ],
              caption: "the right child has only a left child",
            },
            {
              kind: "vars",
              items: [
                { name: "root check", value: "2 children → recurse" },
                { name: "right child check", value: "1 child → False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All nodes 0 or 2 children → keep",
          body:
            "The balanced 7-node tree has two children under every internal node and none under the four leaves. Every recursive `is_full` check returns True, so line 6 appends it to `keep`.\n\nThis is one of only 5 survivors.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "candidate",
              nodes: [
                { label: "0", state: "found" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
                { label: "0", parent: 1, side: "L", state: "visited" },
                { label: "0", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L", state: "visited" },
                { label: "0", parent: 2, side: "R", state: "visited" },
              ],
              caption: "every node has 0 or 2 children",
            },
            {
              kind: "hash",
              label: "keep",
              entries: [{ key: "tree 1", value: "0,0,0,0,0,0,0", state: "new" }],
            },
          ],
        },
        {
          title: "429 in → 5 out",
          body:
            "After filtering, exactly 5 trees remain. Grouped by how the root splits its 6 descendants: 1+5 gives 2 shapes, 3+3 gives 1 and 5+1 gives 2.\n\nThat grouping is exactly what the next approach computes directly - without ever generating the other 424 trees.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "kept, grouped by root split",
              entries: [
                { key: "root 1 + 5", value: "2 trees" },
                { key: "root 3 + 3", value: "1 tree" },
                { key: "root 5 + 1", value: "2 trees" },
              ],
            },
            { kind: "answer", label: "return", value: "5 trees", sub: "out of 429 candidates" },
          ],
        },
      ],
    },
    {
      id: "split-enumeration",
      name: "Enumerate splits",
      tagline: "The root splits n − 1 descendants into two odd full subtrees - try every split.",
      time: "Exponential - the same sizes are rebuilt",
      space: "O(2ⁿ) output · O(n) depth",
      pseudocode: [
        "def all_possible_fbt(n):",
        "    if n is even: return []",
        "    if n == 1: return [leaf]",
        "    result = []",
        "    for left_size in 1, 3, ..., n-2:",
        "        lefts = all_possible_fbt(left_size)",
        "        rights = all_possible_fbt(n - 1 - left_size)",
        "        for each (left, right) pair:",
        "            result.append(root(left, right))",
        "    return result",
      ],
      code: `def all_possible_fbt(n):
    if n % 2 == 0:
        return []
    if n == 1:
        return [TreeNode(0)]
    result = []
    for left_size in range(1, n, 2):
        lefts = all_possible_fbt(left_size)
        rights = all_possible_fbt(n - 1 - left_size)
        for left in lefts:
            for right in rights:
                result.append(TreeNode(0, left, right))
    return result`,
      steps: [
        {
          title: "Parity: 7 % 2 = 1",
          body:
            "Start with the guard. A full tree begins as one node, and every internal node replaces one leaf with two children - the count grows by 2 each time. So a full tree always has an odd number of nodes.\n\nCompute `7 % 2`: the remainder is 1, not 0, so we do not return the empty list.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "n % 2",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "remainder 1 → odd, keep going",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "n is even", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Root split: left 1, right 5",
          body:
            "The root itself uses one node, so the two subtrees share the other `7 - 1 = 6` nodes. With `left_size = 1`, compute the right size before recursing on it: `6 - 1 = 5`.\n\nNow the recursion asks for T(1) and T(5) - their sizes are already known to be odd.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "all_possible_fbt(5)", args: "right side · computing", state: "active" },
                { name: "all_possible_fbt(7)", args: "left T(1) already returned", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "right size = (n − 1) − left_size",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "vars",
              items: [
                { name: "left_size", value: "1" },
                { name: "right_size", value: "5", state: "active" },
                { name: "lefts (T(1))", value: "1 tree" },
                { name: "rights (T(5))", value: "computing…", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "T(5) splits 1 + 3",
          body:
            "Inside the T(5) call: `left_size = 1`, so `right_size = 5 - 1 - 1 = 3`.\n\nT(1) is the leaf base case → 1 tree; T(3) is one root with two leaves → 1 tree. This split produces `1 × 1 = 1` tree.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "all_possible_fbt(5)", args: "left 1 · right 3", state: "active" },
                { name: "all_possible_fbt(7)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "right size", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "trees from this split", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "0", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "T(5) also splits 3 + 1",
          body:
            "Next iteration of the T(5) loop: `left_size = 3` → `right_size = 5 - 1 - 3 = 1`.\n\nAgain `1 × 1 = 1` tree. T(5) returns `1 + 1 = 2` trees in total.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "all_possible_fbt(5)", args: "left 3 · right 1", state: "active" },
                { name: "all_possible_fbt(7)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "T(5) = 2 trees" },
            {
              kind: "tree",
              label: "the second tree",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "0", parent: 1, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Combine at the top: 1 × 2 = 2",
          body:
            "Back in T(7) with `left_size = 1`: T(1) gave 1 tree and T(5) gave 2 trees. Every pair becomes one root, so `1 × 2 = 2` trees.\n\nThey are exactly the two trees whose root has a single leaf on the left and a 5-node subtree on the right.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2", verdictText: "lefts × rights" },
            {
              kind: "tree",
              label: "tree A (right subtree split 1 + 3)",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "0", parent: 2, side: "R" },
                { label: "0", parent: 4, side: "L" },
                { label: "0", parent: 4, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "tree B (right subtree split 3 + 1)",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "0", parent: 2, side: "R" },
                { label: "0", parent: 3, side: "L" },
                { label: "0", parent: 3, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Root split 3 + 3: 1 × 1 = 1",
          body:
            "`left_size = 3` → `right_size = 6 - 3 = 3`. T(3) is 1 tree on each side, so `1 × 1 = 1` perfectly balanced tree.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "right size", left: "6", op: "−", right: "3", result: "3" },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "tree",
              label: "the balanced tree",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "0", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "0", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Root split 5 + 1: 2 × 1 = 2",
          body:
            "`left_size = 5` → `right_size = 6 - 5 = 1`. Here T(5) is called **again** and the whole 5-node recursion is rebuilt from scratch: 2 trees, then `2 × 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "No memory between calls",
            text: "For n = 7 this approach makes 28 calls: T(5) is computed twice, T(3) six times and T(1) nineteen times. The memoized version needs only 4.",
          },
          visual: [
            { kind: "calc", label: "T(5) rebuilt", left: "2", op: "×", right: "1", result: "2", verdictText: "same T(5) as before" },
            {
              kind: "tree",
              label: "tree C (left subtree split 1 + 3)",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "0", parent: 1, side: "R" },
                { label: "0", parent: 4, side: "L" },
                { label: "0", parent: 4, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "tree D (left subtree split 3 + 1)",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "0", parent: 1, side: "R" },
                { label: "0", parent: 3, side: "L" },
                { label: "0", parent: 3, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Add the three groups: 5",
          body:
            "The three root splits contributed `2 + 1 + 2 = 5` trees - the expected answer.\n\nThe approach is correct and direct, but it solves the same smaller sizes over and over. Caching those results is the last improvement.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "root 1 + 5", value: "2 trees" },
                { name: "root 3 + 3", value: "1 tree" },
                { name: "root 5 + 1", value: "2 trees" },
                { name: "total", value: "5", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5 trees", sub: "all full binary trees with n = 7" },
          ],
        },
      ],
    },
    {
      id: "memoized-splits",
      name: "Memoized splits",
      tagline: "Same split recursion, but every odd size is built once and cached.",
      time: "O(2ⁿ) - each odd size built once",
      space: "O(2ⁿ) for the output",
      pseudocode: [
        "def all_possible_fbt(n):",
        "    memo = {1: [leaf]}",
        "    def build(k):",
        "        if k is even: return []",
        "        if k in memo: return memo[k]",
        "        trees = []",
        "        for left_size in 1, 3, ..., k-2:",
        "            for left in build(left_size):",
        "                for right in build(k - 1 - left_size):",
        "                    trees.append(root(left, right))",
        "        memo[k] = trees",
        "        return trees",
        "    return build(n)",
      ],
      code: `def all_possible_fbt(n):
    memo = {1: [TreeNode(0)]}
    def build(k):
        if k % 2 == 0:
            return []
        if k in memo:
            return memo[k]
        trees = []
        for left_size in range(1, k, 2):
            for left in build(left_size):
                for right in build(k - 1 - left_size):
                    trees.append(TreeNode(0, left, right))
        memo[k] = trees
        return trees
    return build(n)`,
      steps: [
        {
          title: "Seed the cache: T(1) = 1 tree",
          body:
            "The memo starts with the only base case: a single node has exactly one full tree. Everything else is computed on demand by `build`.\n\nWe call `build(7)` - and before doing any work it checks whether 7 is already cached.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "build(7)", args: "k = 7", state: "active" }] },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1 tree" }] },
          ],
        },
        {
          title: "build(7) misses → ask build(5)",
          body:
            "`7 % 2 = 1` so 7 is not even, and `7 in memo` is False - only 1 is stored. The loop starts with `left_size = 1`: compute the right side first, `6 - 1 = 5`, then recurse.\n\n`build(1)` is a hit, but `build(5)` must be computed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(5)", args: "k = 5", state: "active" },
                { name: "build(7)", args: "left_size = 1 · waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1 tree" }] },
            { kind: "calc", label: "right size", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "build(5) misses → ask build(3)",
          body:
            "Same story one level down: `5` is not in the memo, so the loop runs with `left_size = 1`. Compute `4 - 1 = 3`, and `build(3)` is not cached either.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(3)", args: "k = 3", state: "active" },
                { name: "build(5)", args: "waiting", state: "waiting" },
                { name: "build(7)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1 tree" }] },
            { kind: "calc", label: "right size", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "build(3): 1 × 1 = 1 → cache it",
          body:
            "With `k = 3`, `left_size = 1` gives `build(1)` on both sides - two hits, each returning 1 tree. One root is built: `1 × 1 = 1` tree.\n\nBefore returning, line 13 stores `memo[3] = 1 tree`. From now on 3 is free.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(3)", args: "returning 1 tree", state: "returning" },
                { name: "build(5)", args: "waiting", state: "waiting" },
                { name: "build(7)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1 tree" },
                { key: "3", value: "1 tree", state: "new" },
              ],
            },
          ],
        },
        {
          title: "build(5): 1 + 1 = 2 → cache it",
          body:
            "Back in `build(5)`: `left_size = 1` gives `build(1) × build(3) = 1 × 1 = 1`. Next `left_size = 3` gives `build(3) × build(1) = 1 × 1 = 1`.\n\nTotal `1 + 1 = 2`, and `memo[5] = 2 trees` is stored.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(5)", args: "returning 2 trees", state: "returning" },
                { name: "build(7)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1 tree" },
                { key: "3", value: "1 tree", state: "found" },
                { key: "5", value: "2 trees", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back in build(7): 1 × 2 = 2",
          body:
            "Now `build(7)` continues with `left_size = 1`: `build(1)` returned 1 tree and `build(5)` returned the 2 cached trees, so `1 × 2 = 2` trees.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "build(7)", args: "left_size = 1", state: "active" }] },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1 tree", state: "found" },
                { key: "3", value: "1 tree", state: "found" },
                { key: "5", value: "2 trees", state: "found" },
              ],
            },
          ],
        },
        {
          title: "left_size = 3: 1 × 1 = 1",
          body:
            "Next split: 3 + 3. Both sides are cache hits for 3, so `1 × 1 = 1` tree - the balanced one.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "tree",
              label: "the balanced tree",
              nodes: [
                { label: "0" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "0", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "0", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "left_size = 5: cache hit, no rebuild",
          body:
            "Last split: 5 + 1. `build(5)` is asked again - and this time it returns the 2 stored trees immediately instead of rebuilding the whole recursion.\n\n`2 × 1 = 2` trees, at the cost of one dictionary lookup.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "build(5)", args: "cache hit", state: "returning" }] },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1 tree" },
                { key: "3", value: "1 tree" },
                { key: "5", value: "2 trees", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 + 1 + 2 = 5 trees",
          body:
            "The three splits contributed `2 + 1 + 2 = 5` trees, and every odd size was built exactly once.\n\nThe memo ends with four entries - one per odd size - instead of the 28 calls the memo-free version made for n = 7.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "1", value: "1 tree" },
                { key: "3", value: "1 tree" },
                { key: "5", value: "2 trees" },
                { key: "7", value: "5 trees", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5 trees", sub: "each odd size computed once" },
          ],
        },
      ],
    },
  ],
};
