import type { Lesson } from "../../lib/types";

export const countCompleteTreeNodes: Lesson = {
  question: 222,
  statement:
    "Given the `root` of a **complete** binary tree, return the number of nodes in the tree. In a complete tree every level except possibly the last is completely filled, and all nodes in the last level are as far left as possible.",
  example: {
    input: "root = [1, 2, 3, 4, 5, 6]",
    output: "6",
    explanation:
      "Levels 0 and 1 are full: 1 + 2 nodes. The last level holds 4, 5, 6 left-aligned - 3 nodes. Total 1 + 2 + 3 = 6.",
  },
  tags: ["Tree", "Binary Search", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "visit-all",
      name: "Visit every node",
      tagline: "Plain recursion: count the root, then count both subtrees - the completeness is never used.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "count(node):",
        "    if node is None: return 0",
        "    left = count(node.left)",
        "    right = count(node.right)",
        "    return 1 + left + right",
      ],
      code: `def count_nodes(root):
    if root is None:
        return 0
    left = count_nodes(root.left)
    right = count_nodes(root.right)
    return 1 + left + right`,
      steps: [
        {
          title: "The literal way: walk the whole tree",
          body:
            "Any binary tree - complete or not - is counted by one rule: a node contributes itself plus whatever its two subtrees contain.\n\nThe call `count_nodes(1)` will visit all 6 nodes of the example tree, one frame at a time.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
              pointers: [{ name: "root", node: 0 }],
              caption: "complete tree · 6 nodes",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_nodes(1)", args: "the whole tree", state: "active" }],
            },
            { kind: "vars", items: [{ name: "will visit", value: "every node" }] },
          ],
        },
        {
          title: "Dive left: 1 → 2 → 4 → None",
          body:
            "The left call is evaluated first, and it does the same: 2 calls its left child 4, which calls its left child - `None`.\n\nThat base case returns 0 immediately; the frames above it wait for the right child.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_nodes(None)", args: "left child of 4 → returns 0", state: "active" },
                { name: "count_nodes(4)", args: "waiting on its right child", state: "waiting" },
                { name: "count_nodes(2)", args: "waiting on its left child", state: "waiting" },
                { name: "count_nodes(1)", args: "waiting on its left child", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 returns 1 + 0 + 0 = 1",
          body:
            "Node 4 has two empty children, so both recursive counts are 0 and it returns `1 + 0 + 0 = 1`.\n\nThat 1 travels back to node 2 as its left result.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_nodes(4)", args: "returns 1", state: "returning" },
                { name: "count_nodes(2)", args: "waiting on its right child", state: "waiting" },
                { name: "count_nodes(1)", args: "waiting on its left child", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "count(4)",
              left: "1",
              op: "+",
              right: "0 + 0",
              result: "1",
              verdictText: "children are empty",
            },
          ],
        },
        {
          title: "5 returns 1 → 2 returns 1 + 1 + 1 = 3",
          body:
            "Now 2 evaluates its right child 5, a leaf that returns 1. With both results in hand - left 1, right 1 - node 2 returns `1 + 1 + 1 = 3`.\n\nThat entire left subtree is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_nodes(2)", args: "returns 1 + 1 + 1 = 3", state: "returning" },
                { name: "count_nodes(1)", args: "waiting on its right child", state: "waiting" },
              ],
            },
            { kind: "calc", label: "count(2)", left: "1 + 1", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "6 returns 1 → 3 returns 1 + 1 + 0 = 2",
          body:
            "The right subtree mirrors the process: 3 has left child 6 (returns 1) and no right child (returns 0), so it returns `1 + 1 + 0 = 2`.\n\nNote that the missing right child is discovered by visiting `None` - nothing uses the fact that the tree is complete.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_nodes(3)", args: "returns 1 + 1 + 0 = 2", state: "returning" },
                { name: "count_nodes(1)", args: "waiting on its right child", state: "waiting" },
              ],
            },
            { kind: "calc", label: "count(3)", left: "1 + 1", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "Root: 1 + 3 + 2 = 6",
          body:
            "Finally the root combines everything: `1 + left + right = 1 + 3 + 2 = 6`.\n\nThe answer is right, but every one of the n nodes was visited. For a complete tree that is wasteful - the shape already tells us most of the answer.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Ignores completeness",
            text: "A complete tree has height O(log n). This recursion still touches all n nodes, so it is linear where the shape allows logarithmic work.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_nodes(1)", args: "returns 6", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "6", sub: "every node visited" },
          ],
        },
      ],
    },
    {
      id: "skip-perfect-subtrees",
      name: "Heights + skip perfect subtrees",
      tagline: "Compare the height of the right subtree with h − 1: one side is perfect, so bank its size and descend into the other.",
      time: "O(log² n)",
      space: "O(1)",
      pseudocode: [
        "height(node): count left edges, starting at -1",
        "h = height(root) · result = 0",
        "while root is not None:",
        "    if height(root.right) == h - 1:",
        "        result += 2 ** h          # perfect left subtree + root",
        "        root = root.right",
        "    else:",
        "        result += 2 ** (h - 1)    # perfect right subtree + root",
        "        root = root.left",
        "    h -= 1",
        "return result",
      ],
      code: `def count_nodes(root):
    def height(node):
        h = -1
        while node:
            h += 1
            node = node.left
        return h
    result, h = 0, height(root)
    while root:
        if height(root.right) == h - 1:
            result += 2 ** h
            root = root.right
        else:
            result += 2 ** (h - 1)
            root = root.left
        h -= 1
    return result`,
      steps: [
        {
          title: "A complete tree is almost perfect",
          body:
            "A perfect tree of height h (h edges, h + 1 levels) has exactly `2^(h+1) − 1` nodes. A complete tree is perfect everywhere except possibly the last level, which is packed left.\n\nSo instead of counting nodes one by one, the algorithm finds whole perfect subtrees and banks their sizes in bulk: `result` accumulates, `h` tracks the height of the current subtree.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
              caption: "complete tree · height 2",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "height(root)" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "height(1) = 2: walk left only",
          body:
            "In a complete tree the height is found by following left children: 1 → 2 → 4 → None. Start at `h = −1` and add 1 per node on the path.\n\nThat gives `h = 2` - the tree has levels 0, 1, 2.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
              pointers: [{ name: "left path", node: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "2", state: "active" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "At the root: measure height(right) first",
          body:
            "At a node of height h the key question is whether the last level reaches into its right subtree. Walk left from the right child 3: 3 → 6 → None, giving height 1.\n\nNow the two numbers are ready to compare: right height = 1, and `h − 1 = 1`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "visited" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "2" },
                { name: "height(3)", value: "1", state: "active" },
                { name: "h − 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 → the left subtree is perfect: add 2² = 4",
          body:
            "Because the right subtree has full height `h − 1`, the last level has already spilled into it - so the left subtree must be perfect with height 1: `2² − 1 = 3` nodes. Adding the root gives `2² = 4` nodes to bank.\n\nThen the search continues in the right child with `h = 1`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L" },
              ],
            },
            {
              kind: "calc",
              label: "nodes banked",
              left: "2",
              op: "**",
              right: "2",
              result: "4",
              verdictText: "left subtree (3) + root (1)",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4", state: "new" },
                { name: "h", value: "1" },
                { name: "root", value: "3" },
              ],
            },
          ],
        },
        {
          title: "At 3: height(right) = −1",
          body:
            "The right child of 3 is missing, so walking left from None stops immediately: height −1. With `h = 1`, `h − 1 = 0`.\n\n−1 is not 0, so the last level does not reach the right subtree of 3.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "visited" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "1" },
                { name: "height(right)", value: "−1", state: "active" },
                { name: "h − 1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "−1 ≠ 0 → the right subtree is perfect: add 2⁰ = 1",
          body:
            "When the right subtree is shorter, it is perfect with height `h − 2 = −1` - here it is empty, 0 nodes. The node 3 itself is 1 node, so `2^(h−1) = 2⁰ = 1` is banked.\n\nThen move left to 6 with `h = 0`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "out" },
              ],
            },
            {
              kind: "calc",
              label: "nodes banked",
              left: "2",
              op: "**",
              right: "0",
              result: "1",
              verdictText: "empty right subtree + node 3",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "5", state: "new" },
                { name: "h", value: "0" },
                { name: "root", value: "6" },
              ],
            },
          ],
        },
        {
          title: "At 6: −1 == −1 → add 2⁰ = 1",
          body:
            "Node 6 is a leaf: `h = 0`, its right child is None with height −1, and `h − 1 = −1` - equal. So `2⁰ = 1` is banked for node 6 and the walk moves to None.\n\n`result = 4 + 1 + 1 = 6`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "nodes banked",
              left: "2",
              op: "**",
              right: "0",
              result: "1",
              verdictText: "just node 6",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "6", state: "new" },
                { name: "h", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "result = 6",
          body:
            "The loop ends when `root` becomes None, and `result` is the answer: 6.\n\nOnly two height walks happened per level, so the total work is O(h²) = O(log² n) - independent of n itself.",
          pseudoLine: 11,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why O(log² n)",
            text: "The while loop runs O(h) times and each height() call walks at most h edges. With h = O(log n) that is O(log² n) - far better than visiting all n nodes.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(log² n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-last",
      name: "Binary search the last level",
      tagline: "If slot k exists can be checked by walking its bits, then binary search finds the boundary of the last level.",
      time: "O(log² n)",
      space: "O(1)",
      pseudocode: [
        "walk left to the bottom: h = number of edges",
        "exists(index): read index as h bits, most significant first",
        "    bit 0 → go left · bit 1 → go right",
        "    return whether the node exists",
        "lo, hi = 0, 2 ** h - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if exists(mid): lo = mid + 1",
        "    else: hi = mid - 1",
        "return (2 ** h - 1) + (hi + 1)",
      ],
      code: `def count_nodes(root):
    h, node = 0, root
    while node and node.left:
        node = node.left
        h += 1
    def exists(index):
        node = root
        for bit in range(h - 1, -1, -1):
            if (index >> bit) & 1:
                node = node.right
            else:
                node = node.left
        return node is not None
    lo, hi = 0, 2 ** h - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if exists(mid):
            lo = mid + 1
        else:
            hi = mid - 1
    return (2 ** h - 1) + (hi + 1)`,
      steps: [
        {
          title: "The last level is filled left to right",
          body:
            "The height walk gives `h = 2`, so the last level has slots `0 .. 2² − 1 = 0 .. 3`, filled from the left: 4, 5, 6 and one empty slot.\n\nIf we can answer “does slot k exist?”, the number of nodes on the last level is just a boundary - and binary search finds boundaries.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
              ],
              caption: "h = 2 · the last level has 4 slots",
            },
            {
              kind: "array",
              label: "last level slots",
              values: ["4", "5", "6", "·"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              caption: "existing slots form a prefix",
            },
            {
              kind: "calc",
              label: "slots on the last level",
              left: "2",
              op: "**",
              right: "2",
              result: "4",
              verdictText: "2^h with h = 2",
            },
          ],
        },
        {
          title: "exists(1): bits 01 → left, right",
          body:
            "Read index 1 as `h = 2` bits: `01`. Bit 0 means go left, bit 1 means go right, most significant bit first.\n\nPath: 1 → left to 2 → right to 5. Node 5 exists, so slot 1 is filled.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "bits", value: "01" },
                { name: "path", value: "left, right" },
                { name: "exists", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "exists(2): bits 10 → right, left",
          body:
            "Index 2 is `10`: first bit 1 → right to 3, second bit 0 → left to 6. Node 6 exists.\n\nSo slot 2 is filled as well.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "2" },
                { name: "bits", value: "10" },
                { name: "path", value: "right, left" },
                { name: "exists", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "exists(3): bits 11 → right, right → missing",
          body:
            "Index 3 is `11`: right to 3, then right again - but 3 has no right child. The walk lands on None, so slot 3 is empty.\n\nThis is exactly the check binary search will call.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "out" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "3" },
                { name: "bits", value: "11" },
                { name: "path", value: "right, right" },
                { name: "exists", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Binary search: mid = 1 exists → lo = 2",
          body:
            "Since slots are filled in a prefix, existence is monotone: True, True, True, False. Binary search on `lo = 0, hi = 3`.\n\nFirst probe `mid = (0 + 3) // 2 = 1`, which exists → discard the left half: `lo = 2`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "last level slots",
              values: ["4", "5", "6", "·"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "mid",
              left: "(0 + 3)",
              op: "//",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "lo", value: "2", state: "new" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "mid = 2 exists → lo = 3; mid = 3 missing → hi = 2",
          body:
            "Second probe `mid = (2 + 3) // 2 = 2` exists → `lo = 3`. Third probe `mid = 3` is missing → `hi = 2`.\n\nNow `lo = 3 > hi = 2`: the boundary is settled and the last existing slot is 2.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "last level slots",
              values: ["4", "5", "6", "·"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "hi", index: 2, tone: "mint" },
                { name: "mid", index: 3 },
                { name: "lo", index: 3 },
              ],
            },
            { kind: "vars", items: [{ name: "lo", value: "3" }, { name: "hi", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Count = (2² − 1) + (2 + 1) = 6",
          body:
            "Levels above the last hold `2^h − 1 = 3` nodes; the last level has `hi + 1 = 3` nodes.\n\n`3 + 3 = 6` - the same answer as visiting every node, but found with O(log n) existence walks of O(log n) steps each.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "total nodes",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdictText: "full levels + last level",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(log² n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
