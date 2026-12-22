import type { Lesson } from "../../lib/types";

export const binaryTreeLongestConsecutiveSequenceII: Lesson = {
  question: 549,
  statement:
    "Given the root of a binary tree, return the length of the longest consecutive sequence path. The path is a simple path between any two nodes, and the values along it - read from one end to the other - must be consecutive integers, so every step changes by exactly `+1` or `-1`. The path may turn: child → parent → child.",
  example: {
    input: "root = [1,2,3]",
    output: "2",
    explanation:
      "The best paths are 1 → 2 and 1 → 3, both length 2. With root = [2,1,3] the path 1 → 2 → 3 turns at the root and has length 3.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "expand-from-every-node",
      name: "Expand from every node",
      tagline:
        "For each node, measure the longest rising and falling chains below it, then keep the best combination.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "visit(node):",
        "    inc = down(node, +1)      # longest rising chain",
        "    dec = down(node, -1)      # longest falling chain",
        "    best = max(best, inc + dec - 1)",
        "    visit(node.left); visit(node.right)",
        "return best",
        "",
        "down(node, delta):",
        "    if node is None: return 0",
        "    longest = 0",
        "    for child in (node.left, node.right):",
        "        if child.val == node.val + delta:",
        "            longest = max(longest, down(child, delta))",
        "    return longest + 1",
      ],
      code: `def longest_consecutive(root):
    best = 0
    def down(node, delta):
        if not node:
            return 0
        longest = 0
        for child in (node.left, node.right):
            if child and child.val == node.val + delta:
                longest = max(longest, down(child, delta))
        return longest + 1
    def visit(node):
        nonlocal best
        if not node:
            return
        inc, dec = down(node, 1), down(node, -1)
        best = max(best, inc + dec - 1)
        visit(node.left)
        visit(node.right)
    visit(root)
    return best`,
      steps: [
        {
          title: "Start at the root, best = 0",
          body:
            "The brute-force plan: every node gets a turn as the centre of a candidate path. For one node we measure the longest **rising** chain `inc` and the longest **falling** chain `dec` below it, then combine them.\n\nBegin with the root 1 and `best = 0`.",
          pseudoLine: 2,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
              pointers: [{ name: "visit", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Rising chain from 1: 1 + 1 = 2",
          body:
            "`down(1, +1)` may only step to a child equal to the current value **+ 1**. Compute the target first: 1 + 1 = 2.\n\nChild 2 matches (then stops - 2 has no children), child 3 does not. The rising chain is 1 → 2, so `inc = 2`.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "compare", 2: "out" },
              pointers: [{ name: "visit", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "+1", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "rising check",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "child 2 matches · child 3 does not",
            },
            { kind: "vars", items: [{ name: "inc", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Falling chain from 1: 1 − 1 = 0",
          body:
            "Now `down(1, -1)`: a child must equal the current value **− 1**. Compute 1 − 1 = 0.\n\nNeither 2 nor 3 equals 0, so the falling chain is only the node itself: `dec = 1`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "visit", index: 0 }],
            },
            {
              kind: "calc",
              label: "falling check",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "no child equals 0",
            },
            { kind: "vars", items: [{ name: "dec", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Add the chains: 2 + 1 = 3",
          body:
            "The candidate path through 1 is the falling side, then 1, then the rising side - so its length is `inc + dec`.\n\n2 + 1 = 3. But 1 was counted in **both** chains.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "2" },
                { name: "dec", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Remove the double count: 3 − 1 = 2",
          body:
            "Subtract the shared node once: 3 − 1 = 2. That is the longest consecutive path through 1 (1 → 2).\n\n`best = max(0, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "best path through 1",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Leaves 2 and 3 cannot beat 2",
          body:
            "`visit` recurses into both children. Each leaf has `inc = 1` and `dec = 1`, so its candidate is 1 + 1 − 1 = 1.\n\nNo node beats 2, so `best` stays 2.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "leaf candidate", value: "1 + 1 − 1 = 1", state: "muted" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "All nodes were tried. The longest consecutive path is 1 → 2 (or 1 → 3), length 2.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "1 → 2 · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "memoized-inc-dec",
      name: "Memoized inc / dec",
      tagline:
        "Store each node's rising and falling chain once, then combine in a second pass - no subtree is walked twice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "inc, dec = {}, {}",
        "post(node):",
        "    if node is None: return",
        "    post(node.left); post(node.right)",
        "    inc[node] = dec[node] = 1",
        "    for child in (node.left, node.right):",
        "        if child.val == node.val + 1:",
        "            inc[node] = max(inc[node], inc[child] + 1)",
        "        if child.val == node.val - 1:",
        "            dec[node] = max(dec[node], dec[child] + 1)",
        "post(root)",
        "best = 0",
        "for node in inc:",
        "    best = max(best, inc[node] + dec[node] - 1)",
        "return best",
      ],
      code: `def longest_consecutive(root):
    inc, dec = {}, {}
    def post(node):
        if not node:
            return
        post(node.left)
        post(node.right)
        inc[node], dec[node] = 1, 1
        for child in (node.left, node.right):
            if child and child.val == node.val + 1:
                inc[node] = max(inc[node], inc[child] + 1)
            if child and child.val == node.val - 1:
                dec[node] = max(dec[node], dec[child] + 1)
    post(root)
    best = 0
    for node in inc:
        best = max(best, inc[node] + dec[node] - 1)
    return best`,
      steps: [
        {
          title: "Post-order: children first",
          body:
            "The O(n²) version recomputed `down` for every node. Here each node is processed **once**, after both children, and its `inc` / `dec` are stored in dicts.\n\nCall `post(2)`; both dicts start empty.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "inc / dec filled bottom-up" },
            { kind: "frames", label: "call stack", frames: [{ name: "post(2)", state: "active" }] },
          ],
        },
        {
          title: "Leaf 1 returns inc 1, dec 1",
          body:
            "`post(1)` has no children, so it skips both recursive calls and stores `inc[1] = dec[1] = 1`.\n\nEvery node starts at 1 - the chain of just itself.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "node 1", value: "inc 1 · dec 1", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post(1)", args: "no children", state: "active" },
                { name: "post(2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 3 returns inc 1, dec 1",
          body:
            "Same for the right child: `inc[3] = dec[3] = 1`. Now both children of 2 are memoized and the parent can finally use them.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "node 1", value: "inc 1 · dec 1" },
                { key: "node 3", value: "inc 1 · dec 1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post(3)", args: "no children", state: "active" },
                { name: "post(2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 2: right child 3 = 2 + 1",
          body:
            "Back in `post(2)`. For the rising length a child must equal `node.val + 1`. Compute 2 + 1 = 3.\n\nChild 3 matches, so `inc[2] = max(1, inc[3] + 1) = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "visited", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "+1", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "node 1", value: "inc 1 · dec 1" },
                { key: "node 3", value: "inc 1 · dec 1", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "rising check",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "inc[2] = 1 + 1 = 2",
            },
          ],
        },
        {
          title: "At 2: left child 1 = 2 − 1",
          body:
            "Now the falling length: a child must equal `node.val - 1`. Compute 2 − 1 = 1.\n\nChild 1 matches, so `dec[2] = max(1, dec[1] + 1) = 2`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "compare", 2: "visited" },
              connectors: [{ from: 0, to: 1, label: "−1", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "node 1", value: "inc 1 · dec 1", state: "found" },
                { key: "node 3", value: "inc 1 · dec 1" },
              ],
            },
            {
              kind: "calc",
              label: "falling check",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "dec[2] = 1 + 1 = 2",
            },
          ],
        },
        {
          title: "Add the chains at 2: 2 + 2 = 4",
          body:
            "Every node is memoized, so the second loop only combines: `inc[2] + dec[2]` = 2 + 2 = 4.\n\nAgain the turn node was counted twice.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "node", value: "2" }] },
          ],
        },
        {
          title: "Subtract one: 4 − 1 = 3",
          body:
            "4 − 1 = 3 - the path 1 → 2 → 3, which turns at the root. The other nodes give 1 + 1 − 1 = 1, so `best = 3`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Memoizing turned the repeated subtree walks into two linear passes. Next: fuse the passes and return `inc, dec` straight from the DFS.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "1 → 2 → 3 · O(n) time · O(n) memo",
            },
          ],
        },
      ],
    },
    {
      id: "one-dfs-returns-both",
      name: "One DFS returning (inc, dec)",
      tagline:
        "Each call returns both chain lengths to its parent and updates the global best - one pass, no dictionaries.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "dfs(node):",
        "    if node is None: return (0, 0)",
        "    l_inc, l_dec = dfs(node.left)",
        "    r_inc, r_dec = dfs(node.right)",
        "    inc = dec = 1",
        "    for child, c_inc, c_dec in ((left, l_inc, l_dec), (right, r_inc, r_dec)):",
        "        if child.val == node.val + 1: inc = max(inc, c_inc + 1)",
        "        elif child.val == node.val - 1: dec = max(dec, c_dec + 1)",
        "    best = max(best, inc + dec - 1)",
        "    return (inc, dec)",
        "dfs(root)",
        "return best",
      ],
      code: `def longest_consecutive(root):
    best = 0
    def dfs(node):
        nonlocal best
        if not node:
            return 0, 0
        l_inc, l_dec = dfs(node.left)
        r_inc, r_dec = dfs(node.right)
        inc = dec = 1
        for child, c_inc, c_dec in ((node.left, l_inc, l_dec),
                                   (node.right, r_inc, r_dec)):
            if child and child.val == node.val + 1:
                inc = max(inc, c_inc + 1)
            elif child and child.val == node.val - 1:
                dec = max(dec, c_dec + 1)
        best = max(best, inc + dec - 1)
        return inc, dec
    dfs(root)
    return best`,
      steps: [
        {
          title: "Call dfs(2)",
          body:
            "Final refinement: one DFS that **returns** `(inc, dec)` for each node and updates `best` on the way back up. No dictionaries - the two lengths travel in the return value.\n\nStart at the root 2.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(2)", state: "active" }] },
          ],
        },
        {
          title: "Left leaf 1 returns (1, 1)",
          body:
            "`dfs(1)` has no children: both child calls return (0, 0), no child matches, so `inc = dec = 1`.\n\nThe parent receives the pair as `l_inc, l_dec`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returns (1, 1)", state: "returning" },
                { name: "dfs(2)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "l_inc", value: "1" },
                { name: "l_dec", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Right leaf 3 returns (1, 1)",
          body:
            "Same on the right: `r_inc = r_dec = 1`. Both children of 2 are now resolved and the root can combine them.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns (1, 1)", state: "returning" },
                { name: "dfs(2)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r_inc", value: "1" },
                { name: "r_dec", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Left child: 2 − 1 = 1 → dec = 2",
          body:
            "Walk the children in order. For child 1: is it `node.val + 1`? 1 ≠ 3. Is it `node.val - 1`? Compute 2 − 1 = 1 - yes.\n\nSo `dec = max(1, l_dec + 1) = 2`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "compare", 2: "visited" },
              connectors: [{ from: 0, to: 1, label: "−1", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "falling check",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "dec = 1 + 1 = 2",
            },
            { kind: "vars", items: [{ name: "dec", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Right child: 2 + 1 = 3 → inc = 2",
          body:
            "For child 3: 3 ≠ 1, but 2 + 1 = 3 matches, so `inc = max(1, r_inc + 1) = 2`.\n\nNow the node knows both chains.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "visited", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "+1", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "rising check",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "inc = 1 + 1 = 2",
            },
            { kind: "vars", items: [{ name: "inc", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Add the chains: 2 + 2 = 4",
          body:
            "The path through 2 is the falling side plus the rising side: `inc + dec` = 2 + 2 = 4.\n\nNode 2 itself sits in both chains.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "2" },
                { name: "dec", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Remove one: 4 − 1 = 3 → best = 3",
          body:
            "4 − 1 = 3. The path is 1 → 2 → 3 - consecutive when read from 1 to 3 - and `best` becomes 3.\n\n`dfs` returns (2, 2) to the caller, and every node is visited exactly once.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [2, 1, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body: "One traversal, O(n) time, and only the recursion stack - O(h) space.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "1 → 2 → 3 · O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
