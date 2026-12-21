import type { Lesson } from "../../lib/types";

export const uniqueBSTII: Lesson = {
  question: 95,
  statement:
    "Given an integer `n`, return all structurally unique binary search trees that have exactly `n` nodes, filled with the values `1` to `n`. Each tree must appear once, in any order.",
  example: {
    input: "n = 3",
    output: "[[1,null,2,null,3],[1,null,3,2],[2,1,3],[3,1,null,null,2],[3,2,null,1]]",
    explanation: "Catalan(3) = 5 trees: root 1 has 2 shapes, root 2 has 1, root 3 has 2.",
  },
  tags: ["Dynamic Programming", "Backtracking", "Tree", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "permutations-dedupe",
      name: "Every insertion order",
      tagline: "Insert each permutation into a BST and keep one tree per distinct preorder key.",
      time: "O(n! · n²)",
      space: "O(n! · n)",
      pseudocode: [
        "seen = {}                          # preorder key → tree",
        "for order in permutations(1..n):",
        "    root = None",
        "    for val in order:",
        "        root = insert(root, val)   # ordinary BST insert",
        "    seen.setdefault(key(root), root)",
        "return list(seen.values())",
      ],
      code: `def generate_trees(n):
    def insert(root, val):
        if root is None:
            return TreeNode(val)
        if val < root.val:
            root.left = insert(root.left, val)
        else:
            root.right = insert(root.right, val)
        return root
    def key(node):
        if node is None:
            return ()
        return (node.val,) + key(node.left) + key(node.right)
    seen = {}
    for order in permutations(range(1, n + 1)):
        root = None
        for val in order:
            root = insert(root, val)
        seen.setdefault(key(root), root)
    return list(seen.values())`,
      steps: [
        {
          title: "n! insertion orders",
          body:
            "Any BST with values `1..n` is produced by some insertion order, so the most literal solution tries them all: for n = 3 that is `3! = 6` permutations.\n\nDifferent orders can build the same tree, so duplicates must be removed afterwards. The key used for that is the **preorder** sequence - for a BST it identifies the tree uniquely.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "insertion orders",
              values: ["1,2,3", "1,3,2", "2,1,3", "2,3,1", "3,1,2", "3,2,1"],
              caption: "each cell is one permutation to insert",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "orders", value: "3! = 6" },
                { name: "unique trees so far", value: "?" },
              ],
            },
          ],
        },
        {
          title: "Order 1,2,3 → right chain",
          body:
            "Insert 1 → root. Then `2 > 1` → right child. Then `3 > 2` → right child again.\n\nThe preorder is `1,2,3`, a brand-new key, so the tree is kept.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 2, "null", 3],
              caption: "1 → right 2 → right 3",
            },
            {
              kind: "vars",
              items: [
                { name: "2 vs 1", value: "2 > 1 → right" },
                { name: "3 vs 2", value: "3 > 2 → right" },
              ],
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [{ key: "1,2,3", value: "tree 1", state: "new" }],
            },
          ],
        },
        {
          title: "Order 1,3,2 → 2 goes left of 3",
          body:
            "Insert 1 → root; `3 > 1` → right child; `2 < 3` → **left** child of 3.\n\nPreorder `1,3,2` - different from the previous key, so a second tree is stored.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2],
              caption: "1 → right 3 · 3's left is 2",
            },
            {
              kind: "vars",
              items: [
                { name: "3 vs 1", value: "3 > 1 → right" },
                { name: "2 vs 3", value: "2 < 3 → left" },
              ],
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Order 2,1,3 → balanced",
          body:
            "Insert 2 → root; `1 < 2` → left child; `3 > 2` → right child. A perfectly balanced tree.\n\nPreorder `2,1,3` is new - keep it.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              caption: "root 2 with children 1 and 3",
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2" },
                { key: "2,1,3", value: "tree 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Order 2,3,1 → the same tree again",
          body:
            "Insert 2 → root; `3 > 2` → right child; `1 < 2` → left child. The shape is identical to the previous one, even though the insertion order differed.\n\nCompute the key: preorder is `2,1,3` - already in `seen`, so nothing is added. `setdefault` keeps the first tree and ignores this duplicate.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              caption: "same shape as tree 3",
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2" },
                { key: "2,1,3", value: "duplicate - ignored", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Order 3,1,2 → 2 right of 1",
          body:
            "Insert 3 → root; `1 < 3` → left child; `2 > 1` → right child of 1.\n\nPreorder `3,1,2` is new - keep it.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 1, "null", "null", 2],
              caption: "3 ← left 1 → right 2",
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2" },
                { key: "2,1,3", value: "tree 3" },
                { key: "3,1,2", value: "tree 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Order 3,2,1 → left chain",
          body:
            "Insert 3 → root; `2 < 3` → left; `1 < 2` → left again.\n\nPreorder `3,2,1` - the fifth and last unique key.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 2, "null", 1],
              caption: "3 → left 2 → left 1",
            },
            {
              kind: "hash",
              label: "seen (preorder key)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2" },
                { key: "2,1,3", value: "tree 3" },
                { key: "3,1,2", value: "tree 4" },
                { key: "3,2,1", value: "tree 5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "6 orders → 5 trees",
          body:
            "The set holds 5 keys, so 5 trees are returned - exactly Catalan(3).\n\nThe waste is obvious as n grows: 4! = 24 orders give 14 trees, 7! = 5040 orders give only 429. Enumerating permutations explodes far faster than the answer does.",
          pseudoLine: 7,
          codeLine: 20,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Most permutations rebuild trees we already have. The next approach generates each tree directly instead of rediscovering it.",
          },
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "1,2,3", value: "tree 1" },
                { key: "1,3,2", value: "tree 2" },
                { key: "2,1,3", value: "tree 3" },
                { key: "3,1,2", value: "tree 4" },
                { key: "3,2,1", value: "tree 5" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5 trees",
              sub: "6 insertion orders collapsed by the preorder key",
            },
          ],
        },
      ],
    },
    {
      id: "divide-and-conquer",
      name: "Divide and conquer",
      tagline: "Pick a root, recursively build every left and right subtree, then take all pairs.",
      time: "O(4ⁿ / n^(3/2)) - Catalan",
      space: "O(4ⁿ / n^(3/2)) output + O(n) depth",
      pseudocode: [
        "build(low, high):",
        "    if low > high: return [None]    # empty interval → one empty tree",
        "    trees = []",
        "    for root_val in low..high:",
        "        lefts = build(low, root_val - 1)",
        "        rights = build(root_val + 1, high)",
        "        for left in lefts:",
        "            for right in rights:",
        "                root = TreeNode(root_val)",
        "                root.left, root.right = left, right",
        "                trees.append(root)",
        "    return trees",
        "return build(1, n)",
      ],
      code: `def generate_trees(n):
    def build(low, high):
        if low > high:
            return [None]
        trees = []
        for root_val in range(low, high + 1):
            lefts = build(low, root_val - 1)
            rights = build(root_val + 1, high)
            for left in lefts:
                for right in rights:
                    root = TreeNode(root_val)
                    root.left, root.right = left, right
                    trees.append(root)
        return trees
    return build(1, n)`,
      steps: [
        {
          title: "build(1,3): three possible roots",
          body:
            "A BST over an interval has a root somewhere in the middle: everything smaller goes left, everything bigger goes right. That splits the problem into two smaller copies of itself.\n\nFor `build(1,3)`, `root_val` can be 1, 2 or 3 - three candidates, each with its own left/right intervals.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=1 · high=3", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "3" },
                { name: "root candidates", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "Empty interval → [None]",
          body:
            "With `root_val = 1`, the left interval is `1..0`. Compute `low > high` → `1 > 0` is True, so it returns `[None]` - **one** empty tree, not zero.\n\nThat single placeholder is what lets the pair loops still run: an empty side contributes exactly one “nothing”.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=1 · high=0", state: "active" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "high", value: "0" },
                { name: "low > high", value: "True" },
                { name: "returns", value: "[None]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "build(3,3): a leaf",
          body:
            "Now follow `root_val = 1`'s right interval: `build(2,3)`, whose `root_val = 2` asks for `build(3,3)`.\n\nHere `low = high = 3`: lefts = build(3,2) = [None] and rights = build(4,3) = [None], so the pair loops run `1 × 1 = 1` time and produce the single tree `[3]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=3 · high=3", state: "active" },
                { name: "build", args: "low=2 · high=3", state: "waiting" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "combinations",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdictText: "lefts [None] × rights [None]",
            },
            { kind: "array", label: "produced", values: [3], caption: "the only tree on 3..3" },
          ],
        },
        {
          title: "build(2,3), root 2 → 2→3",
          body:
            "Back in `build(2,3)` with `root_val = 2`: lefts = build(2,1) = [None], rights = build(3,3) = [3].\n\nOne left × one right gives one tree: root 2 whose right child is 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=2 · high=3", state: "active" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "lefts [None] × rights [3]" },
            { kind: "array", label: "tree", values: [2, "null", 3] },
          ],
        },
        {
          title: "build(2,3), root 3 → 3←2",
          body:
            "Still in `build(2,3)`, now `root_val = 3`: lefts = build(2,2) = [2], rights = build(4,3) = [None].\n\nAnother `1 × 1 = 1` tree: root 3 whose left child is 2. So `build(2,3)` returns 2 trees in total - `1 + 1 = 2`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=2 · high=3", state: "active" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "lefts [2] × rights [None]" },
            {
              kind: "array",
              label: "trees from build(2,3)",
              values: ["2,null,3", "3,2"],
              caption: "two trees - 2 is returned next",
            },
          ],
        },
        {
          title: "Root 1: 1 × 2 = 2 trees",
          body:
            "Back at the top call with `root_val = 1`: lefts = [None] and rights = the 2 trees just built. Every pair becomes a tree, so `1 × 2 = 2` trees with root 1.\n\nThey are exactly the first two entries of the expected output.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=1 · high=3", state: "active" }],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2", verdictText: "lefts [None] × rights [2 trees]" },
            { kind: "array", label: "tree A", values: [1, "null", 2, "null", 3] },
            { kind: "array", label: "tree B", values: [1, "null", 3, 2] },
          ],
        },
        {
          title: "Root 2: 1 × 1 = 1 tree",
          body:
            "`root_val = 2`: lefts = build(1,1) = [1] and rights = build(3,3) = [3].\n\nHere `build(3,3)` is computed **again**, even though we already solved it a moment ago - nothing remembers old results. `1 × 1 = 1` balanced tree.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=1 · high=3", state: "active" }],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdictText: "lefts [1] × rights [3]" },
            { kind: "array", label: "tree C", values: [2, 1, 3] },
          ],
        },
        {
          title: "Root 3: 2 × 1 = 2 trees",
          body:
            "`root_val = 3`: lefts = build(1,2) = 2 trees ([1→2] and [2←1]), rights = [None].\n\n`2 × 1 = 2` trees, both rooted at 3 - the last two entries of the output.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=1 · high=3", state: "active" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2", verdictText: "lefts [2 trees] × rights [None]" },
            { kind: "array", label: "tree D", values: [3, 1, "null", "null", 2] },
            { kind: "array", label: "tree E", values: [3, 2, "null", 1] },
          ],
        },
        {
          title: "Add the three groups: 5",
          body:
            "Root 1 gave 2, root 2 gave 1, root 3 gave 2 → `2 + 1 + 2 = 5` trees returned by `build(1, n)`.\n\nCorrect, but notice the repeated `build(3,3)` and `build(1,1)` calls: the same interval is solved over and over.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "root 1", value: "2 trees" },
                { name: "root 2", value: "1 tree" },
                { name: "root 3", value: "2 trees" },
                { name: "total", value: "5", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5 trees",
              sub: "Catalan(3) = 5 · but subintervals are recomputed",
            },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized divide and conquer",
      tagline: "Same recursion, but each interval is solved once and cached.",
      time: "O(n · Catalan(n))",
      space: "O(n · Catalan(n))",
      pseudocode: [
        "memo = {}",
        "build(low, high):",
        "    if low > high: return [None]",
        "    if (low, high) in memo: return memo[(low, high)]",
        "    trees = []",
        "    for root_val in low..high:",
        "        for left in build(low, root_val - 1):",
        "            for right in build(root_val + 1, high):",
        "                root = TreeNode(root_val)",
        "                root.left, root.right = left, right",
        "                trees.append(root)",
        "    memo[(low, high)] = trees",
        "    return trees",
        "return build(1, n)",
      ],
      code: `def generate_trees(n):
    memo = {}
    def build(low, high):
        if low > high:
            return [None]
        if (low, high) in memo:
            return memo[(low, high)]
        trees = []
        for root_val in range(low, high + 1):
            for left in build(low, root_val - 1):
                for right in build(root_val + 1, high):
                    root = TreeNode(root_val)
                    root.left, root.right = left, right
                    trees.append(root)
        memo[(low, high)] = trees
        return trees
    return build(1, n)`,
      steps: [
        {
          title: "Check the cache first",
          body:
            "The recursion from the previous approach is unchanged; only the entry and exit are wrapped. Before doing any work, ask: was this exact interval solved before?\n\n`memo` starts empty, so `(1,3)` misses and the loops run as usual.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "low=1 · high=3", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no interval solved yet" },
            {
              kind: "vars",
              items: [{ name: "(1,3) in memo", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "build(3,3) done → store it",
          body:
            "The innermost leaf call finishes with `[3]`. Before returning, line 15 writes `memo[(3,3)] = [3]`.\n\nFrom now on every request for interval `3..3` is a single dictionary lookup.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=3 · high=3", state: "returning" },
                { name: "build", args: "low=2 · high=3", state: "waiting" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(3,3)", value: "1 tree", state: "new" }],
            },
          ],
        },
        {
          title: "build(2,2) done → store it",
          body:
            "Inside `build(2,3)`, `root_val = 3` needs `build(2,2)` for its left side. It returns `[2]` and is cached as well.\n\nSoon, another branch will want exactly this interval.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=2 · high=2", state: "returning" },
                { name: "build", args: "low=2 · high=3", state: "waiting" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3,3)", value: "1 tree" },
                { key: "(2,2)", value: "1 tree", state: "new" },
              ],
            },
          ],
        },
        {
          title: "build(2,3) done → store it",
          body:
            "With both roots of interval `2..3` combined, `build(2,3)` returns 2 trees and caches them: `memo[(2,3)] = 2 trees`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=2 · high=3", state: "returning" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3,3)", value: "1 tree" },
                { key: "(2,2)", value: "1 tree" },
                { key: "(2,3)", value: "2 trees", state: "new" },
              ],
            },
          ],
        },
        {
          title: "build(1,1) done → store it",
          body:
            "At the top call, `root_val = 2` asks for `build(1,1)`. It computes `[1]` and caches it.\n\nNow the very next line asks for `build(3,3)` - let's see what happens.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=1 · high=1", state: "returning" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3,3)", value: "1 tree" },
                { key: "(2,2)", value: "1 tree" },
                { key: "(2,3)", value: "2 trees" },
                { key: "(1,1)", value: "1 tree", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root 2 asks (3,3) → cache hit",
          body:
            "The call `build(3,3)` happens again. This time `(3,3) in memo` is True, so line 7 returns the stored list immediately - no loop, no new trees.\n\nThis is the whole saving: the second request costs one lookup instead of a full recomputation.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=3 · high=3 → hit", state: "returning" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3,3)", value: "1 tree", state: "found" },
                { key: "(2,2)", value: "1 tree" },
                { key: "(2,3)", value: "2 trees" },
                { key: "(1,1)", value: "1 tree" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "(3,3) in memo", value: "True", state: "found" }],
            },
          ],
        },
        {
          title: "Inside build(1,2): two hits in a row",
          body:
            "For `root_val = 3`, the left interval is `1..2`. While building it, the code asks for `(2,2)` and `(1,1)` - both already cached, both return instantly.\n\nWithout the memo these two subtrees would have been rebuilt from scratch.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "low=1 · high=2", state: "active" },
                { name: "build", args: "low=1 · high=3", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3,3)", value: "1 tree" },
                { key: "(2,2)", value: "1 tree", state: "found" },
                { key: "(2,3)", value: "2 trees" },
                { key: "(1,1)", value: "1 tree", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "recomputed subtrees", value: "0", state: "found" }],
            },
          ],
        },
        {
          title: "Same 5 trees, every interval once",
          body:
            "After the run, `memo` holds one entry per interval - six of them for n = 3 - and each was built exactly once. The output is unchanged: 5 trees.\n\nThe number of trees is still Catalan(n) - that is the output size - but the repeated work is gone.",
          pseudoLine: 13,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why caching is safe here",
            text: "Subtrees are treated as immutable: the same node object may appear inside several returned trees, but nothing ever edits it.",
          },
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(1,1)", value: "1 tree" },
                { key: "(2,2)", value: "1 tree" },
                { key: "(3,3)", value: "1 tree" },
                { key: "(1,2)", value: "2 trees" },
                { key: "(2,3)", value: "2 trees" },
                { key: "(1,3)", value: "5 trees", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5 trees",
              sub: "same output · each interval computed once",
            },
          ],
        },
      ],
    },
  ],
};
