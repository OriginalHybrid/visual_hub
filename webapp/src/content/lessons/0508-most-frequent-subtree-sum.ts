import type { Lesson } from "../../lib/types";

export const mostFrequentSubtreeSum: Lesson = {
  question: 508,
  statement:
    "Given the `root` of a binary tree, return the subtree sum that occurs most often. The subtree sum of a node is the sum of all values in the subtree rooted at that node; if several sums tie for the highest frequency, return all of them in any order.",
  example: {
    input: "root = [5, 2, -3]",
    output: "[2, -3, 4]",
    explanation:
      "Subtree sums: node 2 → 2, node -3 → -3, node 5 → 5 + 2 + (-3) = 4. Each appears once, so all three tie at frequency 1 and are returned (order does not matter).",
  },
  tags: ["Hash Table", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recount",
      name: "Recount every subtree",
      tagline: "For each node, walk its whole subtree to sum it - then count the sums.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "def subtree_sum(node):",
        "    if node is null: return 0",
        "    return node.val + subtree_sum(node.left) + subtree_sum(node.right)",
        "def walk(node):",
        "    if node:",
        "        sums.append(subtree_sum(node))",
        "        walk(node.left)",
        "        walk(node.right)",
        "walk(root)",
        "counts = Counter(sums)",
        "best = max(counts.values())",
        "return [s for s, c in counts.items() if c == best]",
      ],
      code: `from collections import Counter
def find_frequent_tree_sum(root):
    sums = []
    def subtree_sum(node):
        if not node:
            return 0
        return node.val + subtree_sum(node.left) + subtree_sum(node.right)
    def walk(node):
        if node:
            sums.append(subtree_sum(node))
            walk(node.left)
            walk(node.right)
    walk(root)
    counts = Counter(sums)
    best = max(counts.values())
    return [s for s, c in counts.items() if c == best]`,
      steps: [
        {
          title: "walk visits the root",
          body:
            "`walk` touches every node once and appends `subtree_sum(node)` for each one.\n\nAt the root 5 it calls `subtree_sum(5)`, which must add 5 plus the sums of both children - so the children are computed first.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "-3", parent: 0, side: "R" },
              ],
              caption: "root 5 · left child 2 · right child -3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum", args: "node=5", state: "active" },
                { name: "walk", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5.left = 2 → descend",
          body:
            "`subtree_sum(5)` first evaluates its left child: `5.left = 2`, so a frame for node 2 is pushed on top and frame 5 waits.\n\nNothing is added yet - a parent sum cannot be computed before its children.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "-3", parent: 0, side: "R" },
              ],
              caption: "descending into the left subtree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum", args: "node=2", state: "active" },
                { name: "subtree_sum", args: "node=5", state: "waiting" },
                { name: "walk", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf → returns 2",
          body:
            "Node 2 has no children, so both recursive calls return 0. Compute `2 + 0 + 0 = 2` and return 2 to the waiting frame.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "-3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum", args: "node=2 · left/right = None", state: "returning" },
                { name: "subtree_sum", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 + 0", op: "+", right: "0", result: "2", verdictText: "leaf sum" },
          ],
        },
        {
          title: "5.right = -3 → descend",
          body:
            "Back in frame 5, the left call returned 2. Now the right child: `5.right = -3`, so push `subtree_sum(-3)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "-3", parent: 0, side: "R", state: "active" },
              ],
              caption: "left done · now the right subtree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum", args: "node=-3", state: "active" },
                { name: "subtree_sum", args: "node=5", state: "waiting" },
                { name: "walk", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "-3 is a leaf → returns -3",
          body: "Both children are None: `-3 + 0 + 0 = -3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "2", parent: 0, side: "L" },
                { label: "-3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "subtree_sum", args: "node=-3 · left/right = None", state: "returning" },
                { name: "subtree_sum", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "-3 + 0", op: "+", right: "0", result: "-3", verdictText: "leaf sum" },
          ],
        },
        {
          title: "Parent: 5 + 2 + (-3) = 4",
          body:
            "Both child sums are in: left 2, right -3. Only now can the parent be computed: `5 + 2 + (-3) = 4`.\n\nNotice the order - children first, parent last.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 0, side: "R", state: "found" },
              ],
              caption: "the children's sums feed the parent's sum",
            },
            { kind: "calc", left: "5 + 2", op: "+", right: "(-3)", result: "4", verdictText: "parent sum" },
          ],
        },
        {
          title: "walk appends 4",
          body:
            "`subtree_sum(5)` returned 4, so `walk` records it: `sums = [4]`. Then it recurses into the children - even though their sums were already computed.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "sums", values: [4], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk", args: "node=5", state: "active" }],
            },
          ],
        },
        {
          title: "walk(2) recomputes 2",
          body:
            "`walk(2)` calls `subtree_sum(2)` **again** - the leaf sum is recalculated from scratch: `2 + 0 + 0 = 2`. Append it: `sums = [4, 2]`.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "This is the waste",
            text: "In a skewed tree every subtree is summed again by each of its ancestors, which is where the O(n²) comes from.",
          },
          visual: [
            { kind: "calc", left: "2 + 0", op: "+", right: "0", result: "2", verdictText: "same sum, computed twice" },
            { kind: "array", label: "sums", values: [4, 2], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "walk(-3) appends -3",
          body: "Same story for the right child: `-3 + 0 + 0 = -3`, so `sums = [4, 2, -3]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "-3 + 0", op: "+", right: "0", result: "-3" },
            { kind: "array", label: "sums", values: [4, 2, -3], states: { 0: "visited", 1: "visited", 2: "found" } },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "-3", parent: 0, side: "R", state: "visited" },
              ],
              caption: "every node has been summed",
            },
          ],
        },
        {
          title: "Count the sums",
          body: "`Counter([4, 2, -3])` gives each sum a frequency: every value appears exactly once.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1" },
                { key: "2", value: "1" },
                { key: "-3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = 1 → return all three",
          body:
            "`max(counts.values()) = 1`, and all three sums have that count - a three-way tie. The problem says return them all, in any order.\n\nThis code's walk order yields `[4, 2, -3]`; LeetCode lists the expected answer as `[2, -3, 4]`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "4", value: "1", state: "found" },
                { key: "2", value: "1", state: "found" },
                { key: "-3", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[4, 2, -3]", sub: "all tied at 1 · any order accepted" },
          ],
        },
      ],
    },
    {
      id: "post-order-counter",
      name: "Post-order + counter",
      tagline: "Sum children first, count each sum the moment it is finished, and reuse the children's results.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}    # subtree sum -> frequency",
        "def post_order(node):",
        "    if node is null: return 0",
        "    total = node.val + post_order(node.left) + post_order(node.right)",
        "    counts[total] += 1",
        "    return total",
        "post_order(root)",
        "best = max(counts.values())",
        "return [s for s, c in counts.items() if c == best]",
      ],
      code: `from collections import defaultdict
def find_frequent_tree_sum(root):
    counts = defaultdict(int)
    def post_order(node):
        if not node:
            return 0
        total = node.val + post_order(node.left) + post_order(node.right)
        counts[total] += 1
        return total
    post_order(root)
    best = max(counts.values())
    return [s for s, c in counts.items() if c == best]`,
      steps: [
        {
          title: "counts empty, call post_order(5)",
          body:
            "Post-order means: left subtree, right subtree, then the node itself - exactly the moment a subtree sum becomes computable.\n\nA `defaultdict(int)` counts how often each sum appears. Start at the root 5.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "-3", parent: 0, side: "R" },
              ],
              caption: "root 5 · left child 2 · right child -3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "post_order", args: "node=5", state: "active" }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no sums yet" },
          ],
        },
        {
          title: "5.left = 2 → descend",
          body: "`post_order(5)` recurses left first: `5.left = 2`. Frame 5 waits.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "-3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post_order", args: "node=2", state: "active" },
                { name: "post_order", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 2: 2 + 0 + 0 = 2",
          body: "Node 2 has no children, so both calls return 0: `total = 2 + 0 + 0 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "post_order", args: "node=2 · left/right = None", state: "active" }],
            },
            { kind: "calc", left: "2 + 0", op: "+", right: "0", result: "2", verdictText: "subtree sum of node 2" },
          ],
        },
        {
          title: "Count 2: counts[2] = 1",
          body: "Before returning, record the sum: `counts[2] = 1`. Returning 2 hands it to the parent.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post_order", args: "node=2 → returns 2", state: "returning" },
                { name: "post_order", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5.right = -3 → descend",
          body: "The left subtree is done (it returned 2). Now the right child: push `post_order(-3)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "-3", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post_order", args: "node=-3", state: "active" },
                { name: "post_order", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "1" }] },
          ],
        },
        {
          title: "Leaf -3: -3 + 0 + 0 = -3",
          body: "No children either: `total = -3 + 0 + 0 = -3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "post_order", args: "node=-3 · left/right = None", state: "active" }],
            },
            { kind: "calc", left: "-3 + 0", op: "+", right: "0", result: "-3", verdictText: "subtree sum of node -3" },
          ],
        },
        {
          title: "Count -3: counts[-3] = 1",
          body: "`counts[-3] = 1`, then return -3 to the waiting parent.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "1" }, { key: "-3", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "post_order", args: "node=-3 → returns -3", state: "returning" },
                { name: "post_order", args: "node=5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Parent: 5 + 2 + (-3) = 4",
          body:
            "Frame 5 now has both child sums: left 2, right -3. `total = 5 + 2 + (-3) = 4`.\n\nThis is the key difference from brute force: the children's results are reused, never recomputed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "5", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 0, side: "R", state: "found" },
              ],
              caption: "child sums flow into the parent sum",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "post_order", args: "node=5 · left=2 · right=-3", state: "active" }],
            },
            { kind: "calc", left: "5 + 2", op: "+", right: "(-3)", result: "4", verdictText: "subtree sum of node 5" },
          ],
        },
        {
          title: "Count 4 → every sum is in",
          body: "`counts[4] = 1`. Each subtree sum was produced exactly once: 2, -3 and 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1" },
                { key: "-3", value: "1" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "best = 1 → return all tied sums",
          body:
            "`max(counts.values()) = 1` and every sum has count 1, so all three are returned - a tie.\n\nOne post-order pass touched each node once, so this is O(n) time instead of O(n²).",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "-3", value: "1", state: "found" },
                { key: "4", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, -3, 4]", sub: "all sums tied at 1 · O(n)" },
          ],
        },
      ],
    },
  ],
};
