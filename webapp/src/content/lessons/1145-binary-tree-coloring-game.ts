import type { Lesson } from "../../lib/types";

export const binaryTreeColoringGame: Lesson = {
  question: 1145,
  statement:
    "Two players color a binary tree with `n` nodes. The first player picks a value `x` and colors that node red; the second picks any other value `y` and colors it blue. They then alternate, each coloring an uncolored neighbor of a node they already own. Return `true` if the second player can guarantee a win by choosing `y` well.",
  example: {
    input: "root = [1,2,3,4,5,6,7,8,9,10,11], n = 11, x = 3",
    output: "true",
    explanation:
      "After 3 is red, blue takes 1 and owns 8 nodes (everything except 3, 6, 7) against red's 3 - red runs out of moves first.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "measure-each-region",
      name: "Measure each region",
      tagline: "Count the three regions around x with a plain traversal, then compare the biggest one with the rest.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def count(node, blocked):        # nodes reachable without crossing blocked",
        "    if node is None or node == blocked: return 0",
        "    return 1 + count(node.left) + count(node.right)",
        "node_x = find node with value x",
        "left  = count(node_x.left, x)",
        "right = count(node_x.right, x)",
        "rest  = count(root, x)           # stops at x",
        "best  = max(left, right, rest)",
        "return best > n - best",
      ],
      code: `def btree_game_winning_move(root, n, x):
    def count(node, blocked):
        if node is None or node.val == blocked:
            return 0
        return 1 + count(node.left, blocked) + count(node.right, blocked)

    def find(node):
        if node is None or node.val == x:
            return node
        return find(node.left) or find(node.right)

    node_x = find(root)
    left = count(node_x.left, x)
    right = count(node_x.right, x)
    rest = count(root, x)
    best = max(left, right, rest)
    return best > n - best`,
      steps: [
        {
          title: "Red at x splits the tree",
          body:
            "Node `x = 3` is red. Removing it breaks the tree into three regions: the left subtree, the right subtree, and everything above x.\n\nRed moves first after the placements, but red can never enter the region blue starts in - the only door was x. So blue owns one whole region and red owns the rest, no matter who moves first. Blue wins exactly when some region is bigger than the remaining nodes: `region > n - region`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 2: "active" },
              pointers: [{ name: "x = 3", index: 2 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "x", value: "3" },
                { name: "rule", value: "region > n − region" },
              ],
            },
          ],
        },
        {
          title: "Left region: count(6) = 1",
          body:
            "Start at x's left child, node 6 (index 5). It has no children, so `count` returns `1 + 0 + 0 = 1`.\n\nThe left region is just {6}.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 2: "active", 5: "found" },
              pointers: [{ name: "left child", index: 5 }],
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "count(6) = 1",
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Right region: count(7) = 1",
          body:
            "The same on the other side: node 7 (index 6) is a leaf, so `1 + 0 + 0 = 1`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 2: "active", 5: "visited", 6: "found" },
              pointers: [{ name: "right child", index: 6 }],
            },
            {
              kind: "calc",
              left: "1 + 0",
              op: "+",
              right: "0",
              result: "1",
              verdictText: "count(7) = 1",
            },
            { kind: "vars", items: [{ name: "right", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Outside region: count(root, 3) = 8",
          body:
            "Now start at the root but refuse to enter 3: the blocked check returns 0 at x without descending into 6 or 7. Every other node is counted exactly once - 1, 2, 4, 5, 8, 9, 10, 11 - so `rest = 8`.\n\nCross-check: 11 total minus x and its two children = 11 − 3 = 8.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: {
                0: "found",
                1: "found",
                2: "active",
                3: "found",
                4: "found",
                5: "out",
                6: "out",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
              caption: "8 nodes are reachable from the root without passing x",
            },
            { kind: "vars", items: [{ name: "rest", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Compare: max(1, 1, 8) = 8",
          body:
            "Blue's best region holds 8 nodes, so red would be left with only `n - 8 = 11 - 8 = 3`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "max(1, 1, 8)", op: "=", right: "8", result: "8" },
            { kind: "calc", left: "11 − 8", op: "=", right: "3", result: "3", verdictText: "red's share" },
          ],
        },
        {
          title: "8 > 3 → True",
          body:
            "`8 > 3`, so blue wins by taking node 1 (index 0): it gets 8 nodes against red's 3 and red runs out of moves first.\n\nReturn `true`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: {
                0: "found",
                1: "found",
                2: "active",
                3: "found",
                4: "found",
                5: "out",
                6: "out",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
              caption: "blue owns 8 nodes, red keeps 3",
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "blue can force a win",
            },
            { kind: "answer", label: "return", value: "true", sub: "blue owns the outside region: 8 > 3" },
          ],
        },
      ],
    },
    {
      id: "iterative-subtree-sizes",
      name: "Iterative subtree sizes",
      tagline: "Collect a pre-order with a stack, then read it backwards so every child's size is ready before its parent.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "order, stack = [], [root]",
        "while stack:                    # collect a pre-order",
        "    node = stack.pop(); order.append(node)",
        "    push node.left / node.right if present",
        "size = {}                       # node -> subtree size",
        "for node in reversed(order):     # children finish first",
        "    left  = size.get(node.left, 0)",
        "    right = size.get(node.right, 0)",
        "    size[node] = left + right + 1",
        "    if node.val == x: around = [left, right]",
        "best = max(around[0], around[1], n - sum(around) - 1)",
        "return best > n - best",
      ],
      code: `def btree_game_winning_move(root, n, x):
    order, stack = [], [root]
    while stack:
        node = stack.pop()
        order.append(node)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    size = {}
    for node in reversed(order):
        left = size.get(node.left, 0)
        right = size.get(node.right, 0)
        size[node] = left + right + 1
        if node.val == x:
            around = [left, right]
    left, right = around
    best = max(left, right, n - left - right - 1)
    return best > n - best`,
      steps: [
        {
          title: "Collect an order with a stack",
          body:
            "Pop a node, record it, push its children. Whatever the order inside, a parent always lands in `order` before its children.\n\nStart with the root on the stack.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "order", value: "[]" }] },
          ],
        },
        {
          title: "Read it backwards: children first",
          body:
            "Reversing a pre-order puts every child before its parent, so one backward loop can compute subtree sizes bottom-up.\n\nThe collected order is `[1, 3, 7, 6, 2, 5, 11, 10, 4, 9, 8]`; processing it reversed starts at the leaves 8 and 9.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "reversed order",
              values: [8, 9, 4, 10, 11, 5, 2, 6, 7, 3, 1],
              states: { 0: "active" },
              caption: "the order in which nodes are processed",
            },
            { kind: "hash", label: "size", entries: [], emptyHint: "filled bottom-up" },
          ],
        },
        {
          title: "Leaves 8 and 9 → size 1",
          body:
            "Node 8 has no children: `size[8] = 0 + 0 + 1 = 1`. Node 9 is the same. Leaves always finish with 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "reversed order",
              values: [8, 9, 4, 10, 11, 5, 2, 6, 7, 3, 1],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "hash",
              label: "size",
              entries: [
                { key: "8", value: "1", state: "new" },
                { key: "9", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4 = 1 + 1 + 1 = 3",
          body:
            "Now both children of 4 are already in the map: `left = size[8] = 1`, `right = size[9] = 1`, so `size[4] = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 3: "active", 7: "visited", 8: "visited" },
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "size[4] = 3",
            },
            { kind: "hash", label: "size", entries: [{ key: "8", value: "1" }, { key: "9", value: "1" }, { key: "4", value: "3", state: "new" }] },
          ],
        },
        {
          title: "10, 11 → 1, so 5 = 3",
          body:
            "The same for the right branch: leaves 10 and 11 give `size[5] = 1 + 1 + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "size[5] = 3",
            },
            {
              kind: "hash",
              label: "size",
              entries: [
                { key: "8", value: "1" },
                { key: "9", value: "1" },
                { key: "4", value: "3" },
                { key: "10", value: "1", state: "new" },
                { key: "11", value: "1", state: "new" },
                { key: "5", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 = 3 + 3 + 1 = 7",
          body:
            "Both children of 2 are done: `size[2] = size[4] + size[5] + 1 = 3 + 3 + 1 = 7`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "active", 3: "visited", 4: "visited" },
            },
            {
              kind: "calc",
              left: "3 + 3",
              op: "+",
              right: "1",
              result: "7",
              verdictText: "size[2] = 7",
            },
            { kind: "hash", label: "size", entries: [{ key: "4", value: "3" }, { key: "5", value: "3" }, { key: "2", value: "7", state: "new" }] },
          ],
        },
        {
          title: "At x = 3: record around = [1, 1]",
          body:
            "Nodes 6 and 7 are leaves (size 1 each), so when 3 is processed `left = 1` and `right = 1` are already known. Because `node.val == x`, they are stored: `around = [1, 1]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 2: "active", 5: "visited", 6: "visited" },
              pointers: [{ name: "x = 3", index: 2 }],
            },
            {
              kind: "hash",
              label: "size",
              entries: [
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "3", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "around", value: "[1, 1]", state: "found" }] },
          ],
        },
        {
          title: "1 = 7 + 3 + 1 = 11",
          body:
            "Finally the root: `size[1] = 7 + 3 + 1 = 11`, which matches `n` - every node was counted.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "7 + 3",
              op: "+",
              right: "1",
              result: "11",
              verdictText: "size[1] = n",
            },
            { kind: "hash", label: "size", entries: [{ key: "2", value: "7" }, { key: "3", value: "3" }, { key: "1", value: "11", state: "new" }] },
          ],
        },
        {
          title: "Regions: max(1, 1, 11 − 3) = 8",
          body:
            "The three regions are `around[0] = 1`, `around[1] = 1`, and the rest `11 - (1 + 1) - 1 = 8`. The biggest is 8.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "11 − 1 − 1", op: "−", right: "1", result: "8", verdictText: "rest region" },
            { kind: "calc", left: "max(1, 1, 8)", op: "=", right: "8", result: "8" },
          ],
        },
        {
          title: "8 > 3 → True",
          body:
            "`best = 8` and `n - best = 3`, so `8 > 3` is true: blue wins by taking the region above x.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "blue can force a win",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "post-order-count",
      name: "Post-order count",
      tagline: "One recursive pass: count() returns each subtree size, and the sizes around x are captured on the way up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "around = [0, 0]                 # sizes of x's left and right subtrees",
        "def count(node):",
        "    if node is None: return 0",
        "    left  = count(node.left)",
        "    right = count(node.right)",
        "    if node.val == x:",
        "        around = [left, right]",
        "    return left + right + 1",
        "count(root)",
        "best = max(around[0], around[1], n - sum(around) - 1)",
        "return best > n - best",
      ],
      code: `def btree_game_winning_move(root, n, x):
    around = [0, 0]

    def count(node):
        if node is None:
            return 0
        left = count(node.left)
        right = count(node.right)
        if node.val == x:
            around[0], around[1] = left, right
        return left + right + 1

    count(root)
    left, right = around
    best = max(left, right, n - left - right - 1)
    return best > n - best`,
      steps: [
        {
          title: "count returns a subtree size",
          body:
            "`count(node)` is the number of nodes below it, including itself: children are counted first, then `left + right + 1` is returned upward.\n\nThe moment the call reaches x it already knows both of x's subtree sizes - so it stores them in `around` for free.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "count(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "around", value: "[0, 0]" }] },
          ],
        },
        {
          title: "Leaf 8 returns 1",
          body:
            "The call dives left-left-left to node 8. Both children are `None` and return 0, so `count(8)` returns `0 + 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 7: "active" },
              pointers: [{ name: "node", index: 7 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(8)", args: "returns 1", state: "returning" },
                { name: "count(4)", state: "waiting" },
                { name: "count(2)", state: "waiting" },
                { name: "count(1)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0 + 0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "4 returns 1 + 1 + 1 = 3",
          body:
            "Node 9 returns 1 as well, so when 4 combines its children it has `left = 1`, `right = 1` and returns 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 3: "active", 7: "found", 8: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(4)", args: "returns 3", state: "returning" },
                { name: "count(2)", state: "waiting" },
                { name: "count(1)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "1", result: "3", verdictText: "count(4) = 3" },
          ],
        },
        {
          title: "2 returns 3 + 3 + 1 = 7",
          body:
            "Subtree 5 also has size 3, so node 2 reports `3 + 3 + 1 = 7` to the root.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2)", args: "returns 7", state: "returning" },
                { name: "count(1)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3 + 3", op: "+", right: "1", result: "7", verdictText: "count(2) = 7" },
          ],
        },
        {
          title: "At x = 3: record around = [1, 1]",
          body:
            "The right branch finishes the same way: `count(6) = 1` and `count(7) = 1`. Only then does the check `node.val == x` fire, storing `around = [1, 1]`.\n\nThis is the whole trick - the sizes are already computed when x is reached, nothing is re-walked.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 2: "active", 5: "found", 6: "found" },
              pointers: [{ name: "x = 3", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3)", args: "left = 1 · right = 1", state: "active" },
                { name: "count(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "around", value: "[1, 1]", state: "found" }] },
          ],
        },
        {
          title: "Root returns 7 + 3 + 1 = 11",
          body:
            "Node 3 itself returns `1 + 1 + 1 = 3`, and the root combines 7 and 3 into `11` - the full node count.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(1)", args: "returns 11", state: "returning" }],
            },
            { kind: "calc", left: "7 + 3", op: "+", right: "1", result: "11", verdictText: "count(1) = n" },
          ],
        },
        {
          title: "Rest region: 11 − 1 − 1 − 1 = 8",
          body:
            "The three regions around x are `left = around[0] = 1`, `right = around[1] = 1`, and the rest `n - left - right - 1 = 11 - 1 - 1 - 1 = 8`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "11 − 1 − 1", op: "−", right: "1", result: "8", verdictText: "rest region" },
          ],
        },
        {
          title: "Best region: max(1, 1, 8) = 8",
          body: "The biggest region blue could take holds 8 nodes.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "calc", left: "max(1, 1, 8)", op: "=", right: "8", result: "8" }],
        },
        {
          title: "8 > 3 → True",
          body:
            "`8 > 11 - 8 = 3`, so blue wins by entering the region above x. One pass over the tree decides it: O(n) time, O(h) stack space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "blue can force a win",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
