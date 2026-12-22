import type { Lesson } from "../../lib/types";

export const cloneBinaryTreeWithRandomPointer: Lesson = {
  question: 1485,
  statement:
    "Given the `root` of a binary tree where every node has the usual `val`, `left`, `right` plus an extra `random` pointer that may point to **any** node of the tree (or `None`), return a deep copy of the tree. Every node of the copy must be a brand-new `NodeCopy` - no pointer in the copy may reference an original node.",
  example: {
    input:
      "root = [1, 2, 3, 4, 5] (level order) · random: 1 → 3, 2 → 5, 3 → 1, 4 → None, 5 → 2",
    output: "a deep copy with the same values and the same pointer layout - all nodes new",
    explanation: "For example copy(2).random must be copy(5), never the original node 5.",
  },
  tags: ["Hash Table", "Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "clone-then-match",
      name: "Clone first, match randoms by index",
      tagline: "Copy the shape, keep a parallel list of originals and copies, then resolve each random with a linear search.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "clone the tree (val, left, right), recording each (original, copy) pair",
        "for every pair (o, c) at position i:",
        "    if o.random is None: skip",
        "    j = position of o.random in the originals list    # linear search",
        "    c.random = copies[j]",
        "return the cloned root",
      ],
      code: `def copy_random_tree(root):
    orig, copies = [], []

    def clone(node):
        if not node:
            return None
        c = NodeCopy(node.val)
        orig.append(node)
        copies.append(c)
        c.left = clone(node.left)
        c.right = clone(node.right)
        return c

    copy = clone(root)
    for i, o in enumerate(orig):
        if o.random:
            copies[i].random = copies[orig.index(o.random)]
    return copy`,
      steps: [
        {
          title: "Cloning the shape is easy",
          body:
            "Values and children are straightforward: recurse and build new nodes. The hard part is `random` - it may point anywhere, including to a node that has not been copied yet.\n\nFirst approach: clone everything while remembering which copy matches which original, then fix the random pointers afterwards.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "random pointers",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "5" },
                { key: "3", value: "1" },
                { key: "4", value: "None", state: "muted" },
                { key: "5", value: "2" },
              ],
            },
          ],
        },
        {
          title: "clone(1) makes copy 1′",
          body:
            "Each visit creates a `NodeCopy` and appends both nodes to two parallel lists: `orig` and `copies`. Position `i` in one list always matches position `i` in the other.\n\nThe root is the first entry of both.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "pairs so far", entries: [{ key: "1", value: "1′", state: "new" }] },
          ],
        },
        {
          title: "Descend to a leaf",
          body:
            "`clone` recurses left before right, so the call stack becomes `clone(1)` → `clone(2)` → `clone(4)`. Frames below the top are waiting for their children to come back.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone(4)", args: "left=? · right=?", state: "active" },
                { name: "clone(2)", args: "left=? · right=?", state: "waiting" },
                { name: "clone(1)", args: "left=? · right=?", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "Pairs complete, in preorder",
          body:
            "The clone finishes and both lists hold the same 5 nodes in preorder: `[1, 2, 4, 5, 3]`. Note the order is whatever the recursion produced - not the level order of the input.\n\nNow position i tells us: `copies[i]` is the copy of `orig[i]`.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "orig (preorder)",
              values: [1, 2, 4, 5, 3],
              caption: "copies[] is the same order, with NodeCopy objects",
            },
            {
              kind: "hash",
              label: "original → copy",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′" },
                { key: "3", value: "3′" },
              ],
            },
          ],
        },
        {
          title: "Wire 2′: where is 5?",
          body:
            "For `i = 1` the original is 2 and `2.random = 5`. To find 5's copy we scan `orig` from the start: index 0 is 1, index 1 is 2, index 2 is 4, index 3 is 5 - found after **4 comparisons**.\n\nThis scan is the expensive part: `list.index` has no shortcut.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "orig (preorder)",
              values: [1, 2, 4, 5, 3],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "scan", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2.random = 5" },
                { name: "found at j", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "copies[3] is 5′ → assign",
          body:
            "The index found in the scan selects the matching copy: `copies[3] = 5′`, so `2′.random = 5′`.\n\nThe copy points into the copy tree - never back at an original.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "copy randoms",
              entries: [
                { key: "2′.random", value: "5′", state: "found" },
                { key: "1′.random", value: "?", state: "muted" },
                { key: "3′.random", value: "?", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "orig (preorder)",
              values: [1, 2, 4, 5, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "scan", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Worst case: 1′ needs 3",
          body:
            "For `i = 0`, `1.random = 3` - and 3 is the **last** element of `orig`. The scan compares against all 5 entries before finding it, then assigns `1′.random = 3′`.\n\nEvery node can pay a full scan, which is why this is O(n²).",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "orig (preorder)",
              values: [1, 2, 4, 5, 3],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "scan", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "1.random = 3" },
                { name: "comparisons", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All wired - at O(n²)",
          body:
            "After the loop every copy's random points to a copy. Correct, but each of the n random pointers may scan n entries.\n\nThe next approach replaces the scan with a dictionary.",
          pseudoLine: 6,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "The scan is the bottleneck",
            text: "n nodes × up to n comparisons = O(n²). For 10,000 nodes that can be 100 million comparisons.",
          },
          visual: [
            {
              kind: "hash",
              label: "copy randoms",
              entries: [
                { key: "1′", value: "3′" },
                { key: "2′", value: "5′" },
                { key: "3′", value: "1′" },
                { key: "4′", value: "None", state: "muted" },
                { key: "5′", value: "2′" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "1′",
              sub: "the copied root · O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-hashmap",
      name: "DFS + hash map",
      tagline: "Map each original to its copy as you create it; random pointers become memoized lookups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "copies = {}                         # original node → its copy",
        "dfs(node):",
        "    if node is None: return None",
        "    if node in copies: return copies[node]    # already cloned",
        "    c = NodeCopy(node.val)",
        "    copies[node] = c                  # register BEFORE recursing",
        "    c.left = dfs(node.left); c.right = dfs(node.right)",
        "    c.random = dfs(node.random)",
        "    return c",
        "return dfs(root)",
      ],
      code: `def copy_random_tree(root):
    copies = {}

    def dfs(node):
        if not node:
            return None
        if node in copies:
            return copies[node]
        c = NodeCopy(node.val)
        copies[node] = c
        c.left = dfs(node.left)
        c.right = dfs(node.right)
        c.random = dfs(node.random)
        return c

    return dfs(root)`,
      steps: [
        {
          title: "One dictionary, one copy each",
          body:
            "Keep a map `original → copy`. `dfs` returns the copy of a node, creating it on the first visit and reusing it ever after.\n\nThat reuse is what makes the random pointers safe: they may point anywhere, even back to an ancestor.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
            },
            { kind: "vars", items: [{ name: "copies", value: "{}" }, { name: "rule", value: "clone once, reuse forever" }] },
          ],
        },
        {
          title: "dfs(1): create 1′",
          body:
            "Node 1 is not in the map, so a new `NodeCopy` is made and registered **immediately** - before recursing into its children.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "copies", entries: [{ key: "1", value: "1′", state: "new" }] },
          ],
        },
        {
          title: "Left first: dfs(2)",
          body:
            "`c.left = dfs(node.left)` descends to 2. It is new, so `2′` is created and mapped; the call for 1 waits below.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "making 2′", state: "active" },
                { name: "dfs(1)", args: "waiting for left", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): both children None",
          body:
            "Node 4 is a leaf. `dfs(None)` hits the base case for left and right and returns `None`; its random is `None` too. So 4′ comes back fully wired.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "leaf - wiring None", state: "active" },
                { name: "dfs(2)", args: "waiting for left", state: "waiting" },
                { name: "dfs(1)", args: "waiting for left", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′" },
                { key: "4", value: "4′", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back in 2: right is dfs(5)",
          body:
            "The left subtree of 2 returned. Now `c.right = dfs(node.right)` visits 5 and creates `5′`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "making 5′", state: "active" },
                { name: "dfs(2)", args: "left=4′ · right=?", state: "waiting" },
                { name: "dfs(1)", args: "waiting for left", state: "waiting" },
              ],
            },
            { kind: "hash", label: "copies", entries: [{ key: "1", value: "1′" }, { key: "2", value: "2′" }, { key: "4", value: "4′" }, { key: "5", value: "5′", state: "new" }] },
          ],
        },
        {
          title: "5.random = 2 → cached 2′",
          body:
            "Node 5's random points to 2. `dfs(2)` checks the map first: 2 is already there, so `2′` is returned and **nothing new is created**.\n\nWithout the `if node in copies` guard this could recurse forever on a cycle.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′", state: "found" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dfs(2)", value: "return 2′", state: "found" },
                { name: "new nodes", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2.random = 5 → cached 5′",
          body:
            "After both children, node 2 resolves its random: `dfs(5)` finds `5′` in the map and returns it. Node 2 is done - `2′` is fully wired.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′", state: "active" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "2′.random", value: "5′", state: "found" }],
            },
          ],
        },
        {
          title: "Right subtree: dfs(3)",
          body:
            "Back at the root, the right child 3 is visited and `3′` is created. Its random points to 1 - the root, an ancestor - and the map already holds `1′`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "random → 1", state: "active" },
                { name: "dfs(1)", args: "left done · right=?", state: "waiting" },
              ],
            },
            { kind: "hash", label: "copies", entries: [{ key: "1", value: "1′", state: "found" }, { key: "2", value: "2′" }, { key: "3", value: "3′", state: "new" }, { key: "4", value: "4′" }, { key: "5", value: "5′" }] },
          ],
        },
        {
          title: "1.random = 3 → return 1′",
          body:
            "The root finishes last: `dfs(3)` returns the cached `3′`, so `1′.random = 3′`. The initial call returns `1′`, the root of the copy.\n\nEvery node is copied once and every random is a dictionary lookup - O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "copies",
              entries: [
                { key: "1", value: "1′", state: "active" },
                { key: "2", value: "2′" },
                { key: "3", value: "3′", state: "found" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′" },
              ],
            },
            { kind: "answer", label: "return", value: "1′", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "weave",
      name: "Weave copies into the tree",
      tagline: "Temporarily splice each copy right after its original - then original.left IS its copy, and no map is needed.",
      time: "O(n)",
      space: "O(h) recursion stack",
      pseudocode: [
        "merge: for every original, splice the copy right after it (node.left = copy, copy.left = old left)",
        "clone: for every copy, wire its pointers through the woven chain",
        "    copy.random = original.random.left   (or None)",
        "    copy.right  = original.right.left    (or None)",
        "split: restore every original and unweave the copy",
        "    original.left = copy.left",
        "    copy.left = split(copy.left)",
        "    copy.right = split(original.right)",
        "merge(root); clone(root); return split(root)",
      ],
      code: `def copy_random_tree(root):
    def merge(node):
        if node:
            c = NodeCopy(node.val)
            c.left, node.left = node.left, c
            merge(c.left)
            merge(node.right)
    def clone(node):
        if node:
            c = node.left
            c.random = node.random.left if node.random else None
            c.right = node.right.left if node.right else None
            clone(c.left)
            clone(node.right)
    def split(node):
        if not node:
            return None
        c = node.left
        node.left = c.left
        c.left = split(c.left)
        c.right = split(node.right)
        return c
    merge(root)
    clone(root)
    return split(root)`,
      steps: [
        {
          title: "Weave instead of map",
          body:
            "The hash map exists only to answer one question: given an original node, where is its copy? If every copy is spliced **directly after** its original, the answer is just `original.left`.\n\nThree passes: `merge` weaves, `clone` wires the copies, `split` unweaves.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
            },
            { kind: "vars", items: [{ name: "plan", value: "merge → clone → split" }] },
          ],
        },
        {
          title: "Merge 1: 1 → 1′ → 2",
          body:
            "Create `1′`, then splice: `1′.left` takes the old left child 2 and `1.left` becomes `1′`.\n\nThe chain starting at 1 is now `1 → 1′ → 2 ⇒ ...` - every original will be followed by its copy.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "1.left chain",
              nodes: ["1", "1′", "2"],
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "vars", items: [{ name: "1.left", value: "1′" }, { name: "1′.left", value: "2" }] },
          ],
        },
        {
          title: "Merge 2: 2 → 2′ → 4",
          body:
            "The recursion continues into the woven left chain: node 2 gets its own copy spliced in the same way.\n\nThe list grows by two entries per original.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "1.left chain",
              nodes: ["1", "1′", "2", "2′", "4"],
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "2.left", value: "2′" }, { name: "2′.left", value: "4" }] },
          ],
        },
        {
          title: "Merge done: every left is a copy",
          body:
            "After `merge` visits the whole tree, `node.left` is the copy for **every** original node - including 3 and 5, which live in right subtrees.\n\nThis hash-like table costs no memory: it is stored in the tree itself.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "original → copy (via .left)",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′" },
                { key: "3", value: "3′" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′" },
              ],
            },
          ],
        },
        {
          title: "Wire 1′: first find 3′",
          body:
            "`clone` walks the originals. For node 1: `c = node.left = 1′`, and its random target is `1.random = 3`. The copy of 3 is `3.left = 3′`.\n\nBoth lookups are computed before anything is assigned.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "node", index: 0 }],
              connectors: [{ from: 0, to: 2, label: "1.random", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "original → copy (via .left)",
              entries: [
                { key: "1", value: "1′" },
                { key: "2", value: "2′" },
                { key: "3", value: "3′", state: "found" },
                { key: "4", value: "4′" },
                { key: "5", value: "5′" },
              ],
            },
          ],
        },
        {
          title: "Assign 1′.random = 3′",
          body:
            "The computation is done, so the assignment is safe: `1′.random = 3′`. The copy's random points into the copy chain, never at an original.\n\nRight after, node 2's copy is wired the same way: `2′.random = 2.random.left = 5′`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "copy randoms",
              entries: [
                { key: "1′.random", value: "3′", state: "found" },
                { key: "2′.random", value: "5′", state: "found" },
                { key: "3′.random", value: "?", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right pointers, same trick",
          body:
            "The copy's `right` is wired from the original's right: `1′.right = 1.right.left = 3.left = 3′`.\n\nEvery link of the copy is resolved through the woven chain - one `.left` hop each.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "copy children",
              entries: [
                { key: "1′.right", value: "3′", state: "found" },
                { key: "2′.right", value: "5′", state: "found" },
                { key: "3′.right", value: "None", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1.right", value: "3" },
                { name: "3.left", value: "3′", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Split: unweave the copies",
          body:
            "`split` restores each original's real left child (`node.left = c.left`) and rebuilds the copy's left chain from the returned copies: `c.left = split(c.left)`.\n\nThe same walk fixes right subtrees. Afterwards the original left spine reads `1 → 2 → 4` and the copy spine reads `1′ → 2′ → 4′`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            { kind: "list", label: "original left spine", nodes: ["1", "2", "4"], pointers: [{ name: "restored", index: 0, tone: "muted" }] },
            { kind: "list", label: "copy left spine", nodes: ["1′", "2′", "4′"], pointers: [{ name: "copy", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "Return the copy root",
          body:
            "`split(root)` returns `1′` - the root of the deep copy, with every random and child pointer already wired to copies.\n\nNo dictionary was ever allocated: O(n) time and O(h) stack space, the best space of the three approaches.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "the copy (same shape, new nodes)",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["1′", "2′", "3′", "4′", "5′"],
              caption: "copy(2).random = copy(5) · copy(1).random = copy(3)",
            },
            { kind: "answer", label: "return", value: "1′", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
