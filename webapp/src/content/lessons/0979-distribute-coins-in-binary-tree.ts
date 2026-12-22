import type { Lesson } from "../../lib/types";

export const distributeCoins: Lesson = {
  question: 979,
  statement:
    "You are given the `root` of a binary tree with `n` nodes. Each node holds some coins (`node.val`, possibly 0) and there are `n` coins in total. In one move you can carry one coin between two adjacent nodes (parent and child). Return the minimum number of moves needed so that every node holds exactly one coin.",
  example: {
    input: "root = [3, 0, 0]",
    output: "2",
    explanation: "The root sends one coin to each child - 2 moves.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recount-each-edge",
      name: "Recount every edge",
      tagline: "For each edge, walk its whole subtree to get coins and nodes, then add the difference.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "moves = 0",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    for child in (node.left, node.right):",
        "        if child is None: continue",
        "        coins, nodes = count(child)",
        "        moves += abs(coins - nodes)",
        "        stack.append(child)",
        "return moves",
        "count(node):",
        "    if node is None: return (0, 0)",
        "    cl, nl = count(node.left)",
        "    cr, nr = count(node.right)",
        "    return (node.val + cl + cr, 1 + nl + nr)",
      ],
      code: `def distribute_coins(root):
    moves = 0
    stack = [root]
    while stack:
        node = stack.pop()
        for child in (node.left, node.right):
            if child is None:
                continue
            coins, nodes = count(child)
            moves += abs(coins - nodes)
            stack.append(child)
    return moves

def count(node):
    if node is None:
        return 0, 0
    cl, nl = count(node.left)
    cr, nr = count(node.right)
    return node.val + cl + cr, 1 + nl + nr`,
      steps: [
        {
          title: "Count what must cross each edge",
          body:
            "Take one edge from a parent to a child. The subtree below the child has `C` coins and `S` nodes; after balancing it needs exactly `S` coins. So `C - S` coins must cross that edge - up if positive, down if negative - and every crossing is one move.\n\nThe brute force reads this literally: for each edge, walk the whole subtree to get `C` and `S`, then add `|C - S|`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
              ],
              caption: "root 3 · left child 0 · right child 0",
            },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "count(L): a leaf returns (0, 1)",
          body:
            "Process the left child 0. Both of its children are `None`, so those recursive calls return `(0, 0)`.\n\nIts own coin count is `0 + 0 + 0 = 0` and its node count is `1 + 0 + 0 = 1`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "0", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(L)", state: "active" },
                { name: "count(None)", args: "returns (0, 0)", state: "returning" },
              ],
            },
            { kind: "calc", label: "coins = node.val + left + right", left: "0", op: "+", right: "0 + 0", result: "0" },
            { kind: "calc", label: "nodes = 1 + left + right", left: "1", op: "+", right: "0 + 0", result: "1" },
          ],
        },
        {
          title: "|0 - 1| = 1 coin moves down",
          body:
            "The subtree has 1 node but 0 coins, so it is one coin short: `0 - 1 = -1`. The absolute value is the number of moves across this edge: `|-1| = 1`.\n\n`moves = 0 + 1 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R" },
              ],
            },
            { kind: "calc", left: "0 − 1", op: "=", right: "−1", result: "−1", verdictText: "one coin short" },
            { kind: "vars", items: [{ name: "moves += |−1|", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Right edge: also 1 move",
          body:
            "`count(R)` is the same leaf: `(0, 1)`, so `|0 - 1| = 1` again.\n\n`moves = 1 + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "0 − 1", op: "=", right: "−1", result: "−1" },
            { kind: "vars", items: [{ name: "moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "The root needs no edge",
          body:
            "There is no edge above the root, but none is needed: total coins equal total nodes (3 = 3), so once every subtree below is balanced the root is left with exactly one coin.\n\nHere `3 - 2 = 1` after sending one coin to each child.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "3 − 2", op: "=", right: "1", result: "1", verdictText: "root keeps exactly one coin" },
          ],
        },
        {
          title: "Why it is O(n²)",
          body:
            "Each edge re-walks its whole subtree. On a chain, the top edge scans `n - 1` nodes, the next `n - 2`, and so on - about `n²/2` visits.\n\nThe answer is correct, but the same subtrees are counted again and again. Return 2.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "A subtree's coin total and node count never change - they could be cached instead of recomputed.",
          },
          visual: [
            { kind: "vars", items: [{ name: "chain of n nodes", value: "(n−1) + (n−2) + … ≈ n²/2 scans" }] },
            { kind: "answer", label: "return", value: "2", sub: "one coin to each child" },
          ],
        },
      ],
    },
    {
      id: "memoized-totals",
      name: "Measure once, store totals",
      tagline: "A post-order pass fills coins[node] and size[node]; a second pass reads each edge in O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "coins, size = {}, {}",
        "measure(node):",
        "    if node is None: return (0, 0)",
        "    cl, nl = measure(node.left)",
        "    cr, nr = measure(node.right)",
        "    coins[node] = node.val + cl + cr",
        "    size[node] = 1 + nl + nr",
        "    return (coins[node], size[node])",
        "measure(root)",
        "for each edge parent -> child:",
        "    moves += abs(coins[child] - size[child])",
        "return moves",
      ],
      code: `def distribute_coins(root):
    coins, size = {}, {}
    def measure(node):
        if node is None:
            return 0, 0
        cl, nl = measure(node.left)
        cr, nr = measure(node.right)
        coins[node] = node.val + cl + cr
        size[node] = 1 + nl + nr
        return coins[node], size[node]
    measure(root)
    moves = 0
    stack = [root]
    while stack:
        node = stack.pop()
        for child in (node.left, node.right):
            if child is not None:
                moves += abs(coins[child] - size[child])
                stack.append(child)
    return moves`,
      steps: [
        {
          title: "Measure each subtree once",
          body:
            "The brute force recounts the same subtrees. But a subtree's coin total and node count never change - so compute them once in a post-order pass and store them in two dicts.\n\n`measure(node)` returns `(coins, nodes)` and also writes them into `coins[node]` and `size[node]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
              ],
              caption: "root 3 · left child 0 · right child 0",
            },
            { kind: "hash", label: "coins / size", entries: [], emptyHint: "filled bottom-up" },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "measure(L) = (0, 1)",
          body:
            "The leaf's children are `None` → `(0, 0)` each. Store `coins[L] = 0 + 0 + 0 = 0` and `size[L] = 1 + 0 + 0 = 1`.\n\nOne visit, reused forever.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "calc", label: "coins", left: "0", op: "+", right: "0 + 0", result: "0" },
            { kind: "calc", label: "size", left: "1", op: "+", right: "0 + 0", result: "1" },
            { kind: "hash", label: "coins / size", entries: [{ key: "L", value: "0 / 1", state: "new" }] },
          ],
        },
        {
          title: "measure(R) = (0, 1)",
          body: "The right leaf stores the same numbers: `coins[R] = 0`, `size[R] = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R", state: "active" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "hash",
              label: "coins / size",
              entries: [
                { key: "L", value: "0 / 1" },
                { key: "R", value: "0 / 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "measure(root) = (3, 3)",
          body:
            "Now the root combines its children's stored totals: `coins = 3 + 0 + 0 = 3` and `size = 1 + 1 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "0", parent: 0, side: "L", state: "visited" },
                { label: "0", parent: 0, side: "R", state: "visited" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "coins", left: "3", op: "+", right: "0 + 0", result: "3" },
            { kind: "calc", label: "size", left: "1", op: "+", right: "1 + 1", result: "3" },
            {
              kind: "hash",
              label: "coins / size",
              entries: [
                { key: "L", value: "0 / 1" },
                { key: "R", value: "0 / 1" },
                { key: "root", value: "3 / 3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Left edge: |0 - 1| = 1",
          body:
            "With the tables filled, the edge loop is pure lookups: `|coins[L] - size[L]| = |0 - 1| = 1`.\n\n`moves = 1`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "coins / size",
              entries: [{ key: "L", value: "0 / 1", state: "found" }],
            },
            { kind: "calc", left: "0 − 1", op: "=", right: "−1", result: "−1", verdictText: "|−1| = 1 move" },
            { kind: "vars", items: [{ name: "moves", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Right edge: moves = 2",
          body: "`|coins[R] - size[R]| = |0 - 1| = 1` as well - the same one-coin deficit. `moves = 1 + 1 = 2`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "=", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2 - and drop the tables?",
          body:
            "The tables made each subtree count once: O(n) time, O(n) space. But notice we only ever read a child's totals right after the child returns them - they could travel in the return value instead of a dict.",
          pseudoLine: 12,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "The next refinement",
            text: "Return the excess itself: node.val - 1 + left + right. A parent needs nothing else.",
          },
          visual: [
            {
              kind: "hash",
              label: "coins / size",
              entries: [
                { key: "L", value: "0 / 1" },
                { key: "R", value: "0 / 1" },
                { key: "root", value: "3 / 3" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "post-order-excess",
      name: "Post-order excess",
      tagline: "One DFS that returns coins minus nodes; a parent charges |excess| of each child as moves.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "moves = 0",
        "dfs(node):",
        "    if node is None: return 0",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    moves += abs(left) + abs(right)",
        "    return node.val - 1 + left + right",
        "dfs(root); return moves",
      ],
      code: `def distribute_coins(root):
    moves = 0
    def dfs(node):
        nonlocal moves
        if node is None:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        moves += abs(left) + abs(right)
        return node.val - 1 + left + right
    dfs(root)
    return moves`,
      steps: [
        {
          title: "Return the excess upward",
          body:
            "`dfs(node)` returns `excess = coins - nodes` for that subtree. Positive: a surplus must move up to the parent. Negative: the subtree needs coins from above.\n\nEach unit that crosses the parent edge costs one move, so a parent adds `|left|` and `|right|` to `moves` before returning its own excess.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R" },
              ],
              caption: "root 3 · left child 0 · right child 0",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", state: "active" }] },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "Descend to L: children are None",
          body:
            "`dfs(L)` calls `dfs(None)` on both sides; the base case returns 0.\n\nSo `left = 0` and `right = 0` - nothing to add yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "active" },
                { label: "0", parent: 0, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(L)", args: "both children None", state: "active" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "L returns 0 - 1 = -1",
          body:
            "`moves += |0| + |0| = 0` - no coin crosses yet. Then L's excess: `0 - 1 + 0 + 0 = -1`.\n\nOne coin short: that coin will come down from the parent, and the crossing is counted at the parent edge.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(L)", args: "returns −1", state: "returning" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "0 + 0 + 0",
              op: "−",
              right: "1",
              result: "−1",
              verdictText: "one coin short",
            },
            { kind: "vars", items: [{ name: "moves", value: "0" }] },
          ],
        },
        {
          title: "R also returns -1",
          body:
            "The right leaf is identical: `0 - 1 + 0 + 0 = -1`, and no moves are added inside it. Both children are now done.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "0", parent: 0, side: "L" },
                { label: "0", parent: 0, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(R)", args: "returns −1", state: "returning" },
                { name: "dfs(root)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "−1", state: "active" },
                { name: "right", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root: |−1| + |−1| = 2 moves",
          body:
            "Back in the root frame, `left = -1` and `right = -1` mean each child subtree needs one coin. Two coins must cross down, one per edge: `moves += 1 + 1 = 2`.\n\nCompute the absolute values first, then add.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(root)", state: "active" }] },
            { kind: "calc", left: "|−1|", op: "+", right: "|−1|", result: "2" },
            { kind: "vars", items: [{ name: "moves", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Root returns 3 - 1 - 2 = 0",
          body:
            "The root's own excess: `3 - 1 + (-1) + (-1) = 0`. Zero means the whole tree is balanced - nothing must leave through the root, which makes sense since there is no edge above it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(root)", args: "returns 0", state: "returning" }],
            },
            {
              kind: "calc",
              left: "3 + (−1) + (−1)",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "balanced",
            },
          ],
        },
        {
          title: "Return moves = 2",
          body:
            "Every node ran once, and every coin crossing was counted exactly once by the parent edge it uses: O(n) time, O(h) space for the recursion.\n\nReturn 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
