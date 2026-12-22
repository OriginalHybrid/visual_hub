import type { Lesson } from "../../lib/types";

export const longestUnivaluePath: Lesson = {
  question: 687,
  statement:
    "Given the `root` of a binary tree, return the length of the longest path in which every node has the same value. The length of a path between two nodes is the number of edges between them, and the path does not have to pass through the root.",
  example: {
    input: "root = [5,4,5,1,1,null,5]",
    output: "2",
    explanation: "The path 5 → 5 → 5 (root, its right child, and that child's right child) has 2 edges.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "brute-force-arms",
      name: "Brute force arms",
      tagline: "For every node as the top, extend down both sides while values match and keep the longest sum.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "for each node v in the tree:",
        "    left  = arm(v.left, v.val)",
        "    right = arm(v.right, v.val)",
        "    best = max(best, left + right)",
        "return best",
        "arm(node, value):",
        "    if node is None or node.val != value: return 0",
        "    return 1 + max(arm(node.left, value), arm(node.right, value))",
      ],
      code: `def longest_univalue_path(root):
    best = 0

    def arm(node, value):
        if node is None or node.val != value:
            return 0
        return 1 + max(arm(node.left, value), arm(node.right, value))

    def visit(node):
        nonlocal best
        if node is None:
            return
        left = arm(node.left, node.val)
        right = arm(node.right, node.val)
        best = max(best, left + right)
        visit(node.left)
        visit(node.right)

    visit(root)
    return best`,
      steps: [
        {
          title: "Every node can be the top",
          body:
            "A univalue path is a chain of equal values, so it has exactly one highest node - its **top**. Try every node as the top: measure the longest equal-value arm down the left, the same down the right, and add them.\n\n`arm(node, value)` counts edges while values keep matching; `best` keeps the record.",
          pseudoLine: 2,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "top", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "rule", value: "top = highest node of the path" },
              ],
            },
          ],
        },
        {
          title: "Root's left arm: 4 ≠ 5",
          body:
            "Top is the root, value 5. The left arm starts at node 4 - and 4 is not 5, so not even one edge can be taken.\n\n`arm(4, 5) = 0`.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L", state: "compare" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [
                { name: "v", node: 0 },
                { name: "v.left", node: 1 },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "≠",
              right: "5",
              result: "0",
              verdictText: "values differ → the arm stops here",
            },
          ],
        },
        {
          title: "Leaf 5: 1 + max(0, 0)",
          body:
            "The right arm starts well: root.right is 5, equal to the top. At the leaf 5 below it both children are None, so `arm(leaf, 5) = 1 + max(0, 0) = 1`.\n\nThat 1 is the edge from the leaf up to its parent.",
          pseudoLine: 9,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "compare", tag: "5 = 5" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "compare", tag: "5 = 5" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "max(0, 0)",
              result: "1",
              verdictText: "the leaf contributes one edge",
            },
          ],
        },
        {
          title: "Back at node 5: 1 + max(0, 1)",
          body:
            "Now the parent: `arm(5, 5) = 1 + max(arm(None), arm(leaf))` = `1 + max(0, 1) = 2`.\n\nThe right arm is 2 edges long: root 5 → right 5 → right-right 5.",
          pseudoLine: 9,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found", tag: "1 edge" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "max(0, 1)",
              result: "2",
              verdictText: "right arm = 2 edges",
            },
          ],
        },
        {
          title: "Add the arms: 0 + 2",
          body:
            "Both arms are measured: left = 0, right = 2. Adding them gives the longest univalue path whose top is the root: `0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L", state: "out" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "v", node: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "best = max(0, 2) = 2",
          body:
            "Only now compare with the record: `best = max(0, 2) = 2`.\n\nEvery other top has to beat 2.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "best", op: "=", right: "max(0, 2)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Top 4: both arms 0 + 0",
          body:
            "Move to node 4, the root's left child. Its children are both 1, so `arm(1, 4) = 0` on each side: `0 + 0 = 0`.\n\nThe sum does not beat the record: `max(2, 0) = 2`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "compare" },
                { label: "1", parent: 1, side: "R", state: "compare" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "v", node: 1 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < best 2",
            },
          ],
        },
        {
          title: "Top 5 (right child): 0 + 1 = 1",
          body:
            "Top is the right child 5. Its left child is None (arm 0) and its right child is 5, giving an arm of 1: `0 + 1 = 1`.\n\n`max(2, 1)` is still 2.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "compare" },
              ],
              pointers: [{ name: "v", node: 2 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < best 2",
            },
          ],
        },
        {
          title: "The leaves add nothing",
          body:
            "The three leaves (1, 1, 5) have no children at all, so each gives `0 + 0 = 0`. After every node has been a top, `best` is still 2.",
          pseudoLine: 2,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "muted" },
                { label: "1", parent: 1, side: "R", state: "muted" },
                { label: "5", parent: 2, side: "R", state: "muted" },
              ],
              pointers: [{ name: "next top", node: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The longest univalue path is 5 → 5 → 5, with 2 edges.\n\nThe cost: `arm` re-walks a whole subtree for every top, so a skewed tree does O(n²) work. The next approach fixes that.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "found" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "5 → 5 → 5" },
          ],
        },
      ],
    },
    {
      id: "post-order-arrows",
      name: "Post-order arrow lengths",
      tagline: "Each node returns its longest downward univalue arrow; the best path through it is left arrow + right arrow.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node):",
        "    if node is None: return 0",
        "    left  = dfs(node.left)",
        "    right = dfs(node.right)",
        "    left  = left + 1  if node.left  and node.left.val  == node.val else 0",
        "    right = right + 1 if node.right and node.right.val == node.val else 0",
        "    best = max(best, left + right)",
        "    return max(left, right)",
        "dfs(root)",
        "return best",
      ],
      code: `def longest_univalue_path(root):
    best = 0

    def dfs(node):
        nonlocal best
        if node is None:
            return 0
        left = dfs(node.left)
        right = dfs(node.right)
        left = left + 1 if node.left and node.left.val == node.val else 0
        right = right + 1 if node.right and node.right.val == node.val else 0
        best = max(best, left + right)
        return max(left, right)

    dfs(root)
    return best`,
      steps: [
        {
          title: "One post-order pass",
          body:
            "Instead of re-walking subtrees, let `dfs(node)` return the longest univalue **arrow** starting at this node and going down. An arrow never bends - so at each node the best path with this node as its top is just left arrow + right arrow.\n\n`best` is updated on the way back up, when both arrows are known.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "dfs(5)", node: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(5)", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Base case: dfs(None) = 0",
          body:
            "Post-order dives to the bottom first. An empty child has no edges below it, so it returns 0 - that is the only line the None calls hit.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(None)", args: "returns 0", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
                { name: "dfs(4)", state: "waiting" },
                { name: "dfs(5)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 1: no child matches",
          body:
            "At the leaf 1 (left child of 4) both children are None. The conditionals check `node.left` first - it does not exist - so both arrows stay 0: `0 + 0 = 0`.\n\n`best = max(0, 0) = 0` and the node returns `max(0, 0) = 0`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returns 0", state: "returning" },
                { name: "dfs(4)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "calc", left: "best", op: "=", right: "max(0, 0)", result: "0" },
          ],
        },
        {
          title: "Node 4: children are 1, not 4",
          body:
            "The two leaf 1s return 0 each. Then the value check: `node.left.val == node.val` → `1 == 4` is False, so the left arrow is reset to 0 (same on the right).\n\nNode 4 returns 0 - its children cannot extend a path of 4s.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "compare" },
                { label: "1", parent: 1, side: "R", state: "compare" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "4",
              result: "False",
              verdictText: "the arrows stay 0",
            },
          ],
        },
        {
          title: "Node 5 (R): right child matches",
          body:
            "Now the right child 5. The leaf 5 below it returned 0, but `5 == 5` is True, so the arrow grows by one: `right = 0 + 1 = 1`. The left child is None, so `left = 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "compare" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "calc",
              label: "right = dfs(right) + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Path through it: 0 + 1 = 1",
          body:
            "The path whose top is this node uses both arrows: `0 + 1 = 1`. Compare with the record: `best = max(0, 1) = 1`.\n\nReturn `max(0, 1) = 1` upward - the longer single arrow.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "best", op: "=", right: "max(0, 1)", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Root's left: 4 ≠ 5 → 0",
          body:
            "Back at the root. The left subtree returned 0, and the value check `4 == 5` fails, so the left arrow is 0 - even though the subtree exists.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", left: "4", op: "==", right: "5", result: "False", verdictText: "left arrow = 0" },
          ],
        },
        {
          title: "Root's right: 1 + 1 = 2",
          body:
            "The right child returned 1. Since `5 == 5`, the root extends that arrow: `right = 1 + 1 = 2`.\n\nThat is the 5 → 5 → 5 chain, two edges long.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "visited", tag: "5 = 5" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found", tag: "5 = 5" },
              ],
            },
            { kind: "calc", label: "right = dfs(right) + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "best = max(1, 0 + 2) = 2",
          body:
            "The path through the root joins both arrows: `0 + 2 = 2`. Compare: `max(1, 2) = 2`, so `best` becomes 2. The root returns `max(0, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "best", op: "=", right: "max(1, 0 + 2)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every node was visited exactly once: O(n) time and O(h) stack space. The answer is 2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "found" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L" },
                { label: "1", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
