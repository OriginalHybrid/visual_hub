import type { Lesson } from "../../lib/types";

export const binaryTreeMaximumPathSum: Lesson = {
  question: 124,
  statement:
    "A path in a binary tree is a sequence of nodes where each pair of adjacent nodes is connected by an edge, and each node appears at most once. The path does not need to pass through the root. Given the `root` of a binary tree, return the maximum sum of values along any non-empty path.",
  example: {
    input: "root = [-10,9,20,null,null,15,7]",
    output: "42",
    explanation: "The path 15 → 20 → 7 has the maximum sum: 15 + 20 + 7 = 42.",
  },
  tags: ["Tree", "Depth-First Search", "Dynamic Programming", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every node as the highest point of the path and recompute both downward arms from scratch.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = -inf",
        "def down(node):                  # best downward sum from node",
        "    if node is None: return 0",
        "    return node.val + max(0, down(node.left), down(node.right))",
        "def visit(node):                 # try node as the top of a path",
        "    if node is None: return",
        "    left = max(0, down(node.left))",
        "    right = max(0, down(node.right))",
        "    best = max(best, node.val + left + right)",
        "    visit(node.left)",
        "    visit(node.right)",
        "visit(root)",
        "return best",
      ],
      code: `def max_path_sum(root):
    best = float("-inf")

    def down(node):
        if node is None:
            return 0
        return node.val + max(0, down(node.left), down(node.right))

    def visit(node):
        nonlocal best
        if node is None:
            return
        left = max(0, down(node.left))
        right = max(0, down(node.right))
        best = max(best, node.val + left + right)
        visit(node.left)
        visit(node.right)

    visit(root)
    return best`,
      steps: [
        {
          title: "Give every node a turn as the top",
          body:
            "Every path has exactly one **highest node**. The literal solution tries each node as that top: take the best downward arm on its left, the best downward arm on its right, and add the node itself.\n\n`down(node)` computes the best sum from `node` going straight down. It is recomputed from scratch for every top node - that repetition is what makes this slow.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
              caption: "children of index i sit at 2i + 1 and 2i + 2 · null = missing child",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit(-10)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "-inf" }] },
          ],
        },
        {
          title: "Left arm of -10: down(9) = 9",
          body:
            "First arm: `down(9)` adds 9 plus the best of its children. Both are `None`, worth 0: `9 + max(0, 0, 0) = 9`.\n\nSo `left = max(0, 9) = 9` - the left arm can contribute 9.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "down(9)", state: "active" },
                { name: "visit(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "down(9)", left: "9", op: "+", right: "max(0, 0, 0)", result: "9" },
            { kind: "vars", items: [{ name: "left", value: "9", state: "found" }] },
          ],
        },
        {
          title: "Right arm: down(20) = 35",
          body:
            "Now the right subtree. Both children of 20 are leaves: `down(15) = 15` and `down(7) = 7`.\n\nSo `down(20) = 20 + max(0, 15, 7) = 35`, and `right = max(0, 35) = 35`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "active", 5: "compare", 6: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "down(20)", state: "active" },
                { name: "visit(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "down(20)", left: "20", op: "+", right: "max(0, 15, 7)", result: "35" },
            { kind: "vars", items: [{ name: "right", value: "35", state: "found" }] },
          ],
        },
        {
          title: "Combine at -10: 34",
          body:
            "The candidate path through -10 is `-10 + 9 + 35 = 34`. That beats the initial `-inf`, so `best` becomes 34.\n\nThis path uses **both** arms: 9 → -10 → 20 → 15 is complete and cannot be extended upward.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "visited", 2: "visited", 5: "visited" },
            },
            { kind: "calc", label: "through -10", left: "-10 + 9", op: "+", right: "35", result: "34" },
            { kind: "vars", items: [{ name: "best", value: "34", state: "found" }] },
          ],
        },
        {
          title: "Top = 9: only 9",
          body:
            "`visit(9)` has no children, so both arms are `max(0, down(None)) = 0`. The candidate is `9 + 0 + 0 = 9`.\n\nCompare with the current best: 9 < 34, so `best` stays 34.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              label: "through 9",
              left: "9",
              op: "+",
              right: "0 + 0",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < best 34 → keep 34",
            },
            { kind: "vars", items: [{ name: "best", value: "34" }] },
          ],
        },
        {
          title: "Top = 20, left arm: down(15) = 15",
          body:
            "`visit(20)` asks `down` for each side. The left child 15 is a leaf: `15 + max(0, 0, 0) = 15`.\n\nSo `left = max(0, 15) = 15`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "down(15)", state: "active" },
                { name: "visit(20)", state: "waiting" },
                { name: "visit(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "down(15)", left: "15", op: "+", right: "max(0, 0, 0)", result: "15" },
            { kind: "vars", items: [{ name: "left", value: "max(0, 15) = 15", state: "found" }] },
          ],
        },
        {
          title: "Right arm: down(7) = 7",
          body:
            "The right child 7 is also a leaf: `7 + max(0, 0, 0) = 7`, so `right = max(0, 7) = 7`.\n\nThe candidate path through 20 comes next.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "visited", 6: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "down(7)", state: "active" },
                { name: "visit(20)", state: "waiting" },
                { name: "visit(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "down(7)", left: "7", op: "+", right: "max(0, 0, 0)", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "15" },
                { name: "right", value: "max(0, 7) = 7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Combine at 20: 42",
          body:
            "`20 + 15 + 7 = 42`. That is bigger than 34, so `best` becomes 42 - the path 15 → 20 → 7.\n\nThis is the true answer, but the brute force still has to visit 15 and 7 to discover it.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 2: "active", 5: "found", 6: "found" },
            },
            { kind: "calc", label: "through 20", left: "20 + 15", op: "+", right: "7", result: "42" },
            { kind: "vars", items: [{ name: "best", value: "42", state: "found" }] },
          ],
        },
        {
          title: "Return best = 42",
          body:
            "After visiting every node, `best = 42`.\n\nWhy O(n²) in the worst case? `down` re-walks whole subtrees for each top node - on a skewed tree of n nodes that is 1 + 2 + ... + n steps.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "answer", label: "return", value: "42", sub: "15 → 20 → 7" },
          ],
        },
      ],
    },
    {
      id: "gains-table",
      name: "Two passes + gain table",
      tagline: "Compute every downward gain once, store it per node, then combine the stored gains in a second pass.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "gain = {}                        # node -> best downward sum",
        "def compute(node):",
        "    if node is None: return 0",
        "    g = node.val + max(0, compute(node.left), compute(node.right))",
        "    gain[node] = g",
        "    return g",
        "compute(root)                    # pass 1: fill the table",
        "best = -inf",
        "for node in gain:                # pass 2: every node has a stored gain",
        "    left = max(0, gain.get(node.left, 0))",
        "    right = max(0, gain.get(node.right, 0))",
        "    best = max(best, node.val + left + right)",
        "return best",
      ],
      code: `def max_path_sum(root):
    gain = {}

    def compute(node):
        if node is None:
            return 0
        g = node.val + max(0, compute(node.left), compute(node.right))
        gain[node] = g
        return g

    compute(root)
    best = float("-inf")
    for node in gain:
        left = max(0, gain.get(node.left, 0))
        right = max(0, gain.get(node.right, 0))
        best = max(best, node.val + left + right)
    return best`,
      steps: [
        {
          title: "Pass 1: fill the gain table",
          body:
            "Instead of recomputing, compute each node's best downward gain **once**, bottom-up, and store it in `gain[node]`.\n\nPost-order means children finish before their parent - so every value is ready when it is needed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "compute", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "compute(-10)", state: "active" }],
            },
            { kind: "hash", label: "gain (node → downward)", entries: [], emptyHint: "filled on the way back up" },
          ],
        },
        {
          title: "Leaf 15 → gain 15",
          body:
            "`15` has no children: `15 + max(0, 0, 0) = 15`. Store `gain[15] = 15` and return it to the parent.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "active" },
            },
            { kind: "calc", label: "compute(15)", left: "15", op: "+", right: "max(0, 0, 0)", result: "15" },
            { kind: "hash", label: "gain (node → downward)", entries: [{ key: "15", value: "15", state: "new" }] },
          ],
        },
        {
          title: "Leaf 7 → gain 7",
          body:
            "Same for the sibling: `7 + max(0, 0, 0) = 7`, so `gain[7] = 7`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "visited", 6: "active" },
            },
            { kind: "calc", label: "compute(7)", left: "7", op: "+", right: "max(0, 0, 0)", result: "7" },
            {
              kind: "hash",
              label: "gain (node → downward)",
              entries: [
                { key: "15", value: "15" },
                { key: "7", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "20 → 20 + max(0, 15, 7) = 35",
          body:
            "Both children are now in the table, so 20 combines the stored gains: `20 + max(0, 15, 7) = 35`.\n\n`gain[20] = 35` - the best arm going up through 20.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "visited", 6: "visited" },
            },
            { kind: "calc", label: "compute(20)", left: "20", op: "+", right: "max(0, 15, 7)", result: "35" },
            {
              kind: "hash",
              label: "gain (node → downward)",
              entries: [
                { key: "15", value: "15" },
                { key: "7", value: "7" },
                { key: "20", value: "35", state: "new" },
              ],
            },
          ],
        },
        {
          title: "9 → gain 9",
          body: "`9 + max(0, 0, 0) = 9`. The left arm of the root is stored too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active", 2: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "calc", label: "compute(9)", left: "9", op: "+", right: "max(0, 0, 0)", result: "9" },
            {
              kind: "hash",
              label: "gain (node → downward)",
              entries: [
                { key: "15", value: "15" },
                { key: "7", value: "7" },
                { key: "20", value: "35" },
                { key: "9", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "-10 → -10 + max(0, 9, 35) = 25",
          body:
            "The root finishes last: `-10 + 35 = 25`. Note 25 is **not** the answer - it is only the best arm from the root, forced to pick one side.\n\nPass 1 is complete: every node knows its best downward arm.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "compute(-10)", left: "-10", op: "+", right: "max(0, 9, 35)", result: "25" },
            {
              kind: "hash",
              label: "gain (node → downward)",
              entries: [
                { key: "15", value: "15" },
                { key: "7", value: "7" },
                { key: "20", value: "35" },
                { key: "9", value: "9" },
                { key: "-10", value: "25", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: combine at 20 → 42",
          body:
            "Now walk the nodes again - this time both arms are O(1) lookups. At 20: `max(0, gain[15]) + 20 + max(0, gain[7]) = 15 + 20 + 7 = 42`.\n\n`best` becomes 42.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "hash",
              label: "gain (node → downward)",
              entries: [
                { key: "15", value: "15", state: "found" },
                { key: "7", value: "7", state: "found" },
                { key: "20", value: "35" },
                { key: "9", value: "9" },
                { key: "-10", value: "25" },
              ],
            },
            { kind: "calc", left: "15 + 20", op: "+", right: "7", result: "42" },
            { kind: "vars", items: [{ name: "best", value: "42", state: "found" }] },
          ],
        },
        {
          title: "At -10: 9 + -10 + 35 = 34 → no improvement",
          body:
            "The root combines `gain[9] = 9` and `gain[20] = 35`: `-10 + 9 + 35 = 34`.\n\n34 < 42, so `best` stays 42. Each node is processed twice, O(1) per visit.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "calc",
              label: "through -10",
              left: "9 + -10",
              op: "+",
              right: "35",
              result: "34",
              verdict: "too-small",
              verdictText: "34 < best 42 → keep 42",
            },
            { kind: "vars", items: [{ name: "best", value: "42" }] },
          ],
        },
        {
          title: "Return 42",
          body:
            "The answer is 42. This version is O(n) time, but it keeps a gain for every node - O(n) memory. A tree of height `h` can do better.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "gain (final)", entries: [{ key: "15", value: "15" }, { key: "7", value: "7" }, { key: "20", value: "35" }, { key: "9", value: "9" }, { key: "-10", value: "25" }] },
            { kind: "answer", label: "return", value: "42", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-dfs",
      name: "One DFS, two numbers",
      tagline: "Every call returns one arm upward and updates the global best with a path that may use both arms.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = -inf",
        "def dfs(node):",
        "    if node is None: return 0",
        "    left = max(dfs(node.left), 0)",
        "    right = max(dfs(node.right), 0)",
        "    through = node.val + left + right      # path with node as top",
        "    best = max(best, through)",
        "    return node.val + max(left, right)     # can continue upward",
        "dfs(root)",
        "return best",
      ],
      code: `def max_path_sum(root):
    best = float("-inf")

    def dfs(node):
        nonlocal best
        if node is None:
            return 0
        left = max(dfs(node.left), 0)
        right = max(dfs(node.right), 0)
        through = node.val + left + right
        best = max(best, through)
        return node.val + max(left, right)

    dfs(root)
    return best`,
      steps: [
        {
          title: "One DFS, two different answers",
          body:
            "Each call returns the **best downward arm** from that node - the only thing a parent can extend. Separately, `best` records the best **complete** path seen anywhere, which may bend at some node and cannot be extended.\n\nBoth numbers are updated at every node, so one traversal is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
              pointers: [{ name: "dfs", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(-10)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "-inf" }] },
          ],
        },
        {
          title: "Leaf 9 → through 9, best 9",
          body:
            "`dfs(9)`: both children are `None` and return 0, so `through = 9 + 0 + 0 = 9`.\n\n`best = max(-inf, 9) = 9`, and the call returns `9 + max(0, 0) = 9` to its parent.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(9)", state: "active" },
                { name: "dfs(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "through 9", left: "9", op: "+", right: "0 + 0", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(-inf, 9) = 9", state: "found" },
                { name: "returns", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Leaf 15 → best 15",
          body:
            "Back at 20, its left child 15 is explored: `through = 15 + 0 + 0 = 15`.\n\n`best = max(9, 15) = 15`, and `dfs(15)` returns 15.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "visited", 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(15)", state: "active" },
                { name: "dfs(20)", state: "waiting" },
                { name: "dfs(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "through 15", left: "15", op: "+", right: "0 + 0", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(9, 15) = 15", state: "found" },
                { name: "returns", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Leaf 7 → best stays 15",
          body:
            "The right child of 20: `through = 7 + 0 + 0 = 7`.\n\n`best = max(15, 7) = 15` - no change - and `dfs(7)` returns 7.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "visited", 5: "visited", 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", state: "active" },
                { name: "dfs(20)", state: "waiting" },
                { name: "dfs(-10)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "through 7",
              left: "7",
              op: "+",
              right: "0 + 0",
              result: "7",
              verdict: "too-small",
              verdictText: "7 < best 15 → keep 15",
            },
            { kind: "vars", items: [{ name: "best", value: "15" }] },
          ],
        },
        {
          title: "At 20: 20 + 15 + 7 = 42",
          body:
            "Now 20 has both arms: `left = 15`, `right = 7`. The complete path through 20 is `20 + 15 + 7 = 42`.\n\n`best = max(15, 42) = 42` - a new record.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "visited", 6: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(20)", state: "active" },
                { name: "dfs(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "through 20", left: "20 + 15", op: "+", right: "7", result: "42" },
            { kind: "vars", items: [{ name: "best", value: "max(15, 42) = 42", state: "found" }] },
          ],
        },
        {
          title: "20 returns only its best arm: 35",
          body:
            "The path 15 → 20 → 7 is complete - a parent cannot extend it, because that would visit 20 twice. So the return value picks **one** arm: `20 + max(15, 7) = 20 + 15 = 35`.\n\nThis is the key split: `best` may take both arms, the return value takes one.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(20)", args: "returns 35", state: "returning" },
                { name: "dfs(-10)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "return of dfs(20)", left: "20", op: "+", right: "max(15, 7)", result: "35" },
            { kind: "vars", items: [{ name: "returned arm", value: "35" }] },
          ],
        },
        {
          title: "At -10: left = max(9, 0) = 9",
          body:
            "The root receives 9 from the left. Clamp it at 0 so a negative arm is ignored rather than subtracted: `max(9, 0) = 9`.\n\nThe right arm gets the same clamp on the next line.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [-10, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(-10)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "left", value: "max(9, 0) = 9", state: "found" }] },
          ],
        },
        {
          title: "right = max(35, 0) = 35",
          body:
            "35 is already positive, so the clamp changes nothing: `max(35, 0) = 35`.\n\nBoth arms are ready for the through-sum.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(-10)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "right", value: "max(35, 0) = 35", state: "found" }] },
          ],
        },
        {
          title: "Through -10: -10 + 9 + 35 = 34",
          body:
            "`-10 + 9 + 35 = 34`, but 34 < 42, so `best` stays 42.\n\nThe root's own path cannot beat the path buried under 20.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "through -10", left: "-10 + 9", op: "+", right: "35", result: "34", verdict: "too-small", verdictText: "34 < best 42 → keep 42" },
            { kind: "vars", items: [{ name: "best", value: "42" }] },
          ],
        },
        {
          title: "Return -10 + max(9, 35) = 25",
          body:
            "The root also returns a single arm, `25` - but there is nothing above the root to use it.\n\nEvery node was entered once: O(n) time, O(h) stack space for the recursion.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(-10)", args: "returns 25", state: "returning" }],
            },
            { kind: "calc", label: "return of dfs(-10)", left: "-10", op: "+", right: "max(9, 35)", result: "25" },
          ],
        },
        {
          title: "Return best = 42",
          body:
            "`best` is the maximum over every node of the best path bending there, so it is the global answer: **42**.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "42", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
