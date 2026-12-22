import type { Lesson } from "../../lib/types";

const TREE = [4, 2, 6, 1, 3];
const TREE_CAPTION =
  "index 0 = 4 (root) · 1 = 2 (4's left) · 2 = 6 (4's right) · 3 = 1 (2's left) · 4 = 3 (2's right)";

export const minimumDistanceBetweenBSTNodes: Lesson = {
  question: 783,
  statement:
    "Given the `root` of a binary search tree, return the minimum difference between the values of any two different nodes in the tree.",
  example: {
    input: "root = [4, 2, 6, 1, 3]",
    output: "1",
    explanation: "2 − 1 = 1 (and 4 − 3 = 1): no pair of nodes is closer than 1.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "every-pair",
      name: "Every pair",
      tagline: "Collect every node value into a list, then compare all pairs.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "collect(root)               # gather every node value",
        "best = inf",
        "for i in range(len(values)):",
        "    for j in range(i + 1, len(values)):",
        "        best = min(best, abs(values[i] - values[j]))",
        "return best",
      ],
      code: `def min_diff(root):
    values = []

    def collect(node):
        if node:
            values.append(node.val)
            collect(node.left)
            collect(node.right)

    collect(root)
    best = float('inf')
    for i in range(len(values)):
        for j in range(i + 1, len(values)):
            best = min(best, abs(values[i] - values[j]))
    return best`,
      steps: [
        {
          title: "Flatten the tree into a list",
          body:
            "The most literal reading of the problem: the tree shape does not matter, only the values. Walk every node once and copy its value into a plain list.\n\nAfter the walk `values = [4, 2, 6, 1, 3]` - five numbers in the order they were met.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: TREE_CAPTION,
            },
            { kind: "array", label: "values", values: [4, 2, 6, 1, 3] },
          ],
        },
        {
          title: "best = ∞ · 10 pairs to check",
          body:
            "With 5 values there are 5·4/2 = **10 unordered pairs**. `best` starts at infinity so the very first difference becomes the new minimum.\n\nEach pair uses `abs`, so only the size of the gap matters, never its direction.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: "values", values: [4, 2, 6, 1, 3] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "pairs", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Pair 4 and 2: 4 − 2 = 2",
          body:
            "`i = 0` fixes 4, `j = 1` adds 2. Compute the gap first - larger minus smaller: `4 − 2 = 2`.\n\nOnly now compare: 2 is smaller than infinity, so `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "4 − 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "2 < ∞ → new best" },
            { kind: "vars", items: [{ name: "best", value: "∞ → 2", state: "found" }] },
          ],
        },
        {
          title: "Pair 4 and 6: 6 − 4 = 2",
          body:
            "Next pair: 4 with 6. The larger value is 6, so compute `6 − 4 = 2`.\n\nThe comparison is `2 < 2` → False. A tie never improves a minimum, so `best` stays 2.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "visited", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "6 − 4", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2", verdict: "too-big", verdictText: "2 ≥ 2 → keep best" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Pair 4 and 1: 4 − 1 = 3",
          body:
            "4 with 1: `4 − 1 = 3`.\n\n3 is bigger than the current best 2, so this pair is discarded and `best` does not move.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "visited", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "4 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-big", verdictText: "3 ≥ 2 → keep best" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Pair 4 and 3: 4 − 3 = 1",
          body:
            "Last pair that starts at 4: `4 − 3 = 1`.\n\n1 is smaller than 2 - the first real improvement since the start. `best` drops to 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "visited", 4: "compare" },
              connectors: [{ from: 0, to: 4, label: "4 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "1 < 2 → new best" },
            { kind: "vars", items: [{ name: "best", value: "2 → 1", state: "found" }] },
          ],
        },
        {
          title: "The other six pairs",
          body:
            "`i` now moves on: (2, 6) → 4, (2, 1) → 1, (2, 3) → 1, (6, 1) → 5, (6, 3) → 3, (1, 3) → 2.\n\nThe smallest of them is 1 - equal, never smaller - so `best` finishes the loop at 1.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "active", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "remaining", value: "6 pairs · min 1" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "No pair was closer than `2 − 1 = 1`, so the answer is 1.\n\nCorrect - but 10 pairs were checked for just 5 nodes. A tree with n nodes needs n(n−1)/2 checks, which is quadratic.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 6, 1, 3],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "1", sub: "closest pair: 2 − 1 = 1" },
          ],
        },
      ],
    },
    {
      id: "sort-neighbours",
      name: "Sort + neighbours",
      tagline: "Sort the values once, then only adjacent pairs can be the closest.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "collect(root)              # any traversal order",
        "values.sort()",
        "best = inf",
        "for i in range(1, len(values)):",
        "    best = min(best, values[i] - values[i - 1])",
        "return best",
      ],
      code: `def min_diff(root):
    values = []

    def collect(node):
        if node:
            values.append(node.val)
            collect(node.left)
            collect(node.right)

    collect(root)
    values.sort()
    best = float('inf')
    for i in range(1, len(values)):
        best = min(best, values[i] - values[i - 1])
    return best`,
      steps: [
        {
          title: "Collect, then sort",
          body:
            "Same flat list as before - but now sort it before comparing anything.\n\nSorting puts similar values next to each other, which is exactly what a minimum gap needs.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: TREE_CAPTION,
            },
            { kind: "array", label: "values (unsorted)", values: [4, 2, 6, 1, 3] },
          ],
        },
        {
          title: "Sorted: [1, 2, 3, 4, 6]",
          body:
            "`values.sort()` rearranges the same five numbers into increasing order.\n\nFrom now on the loop compares each value with its **left neighbour** only - the next step shows why nothing else can win.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: "values (sorted)", values: [1, 2, 3, 4, 6] },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Skip a value → bigger gap",
          body:
            "Take 1, 4, 6. The skipping pair is 5 apart, but the neighbour pairs inside it are only 3 and 2 apart.\n\nIn general, for a < b < c both b − a and c − b are smaller than c − a. So a pair that skips values can never be the minimum - comparing neighbours is enough.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "active", 3: "compare", 4: "active" },
              connectors: [
                { from: 0, to: 4, label: "6 − 1 = 5", tone: "muted" },
                { from: 0, to: 3, label: "4 − 1 = 3", tone: "accent" },
                { from: 3, to: 4, label: "6 − 4 = 2", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
              verdict: "too-big",
              verdictText: "skipping 4 → 5 > 3 and 5 > 2",
            },
          ],
        },
        {
          title: "i = 1: 2 − 1 = 1 → best = 1",
          body:
            "First neighbour pair: `2 − 1 = 1`.\n\n1 is smaller than infinity, so `best` becomes 1 immediately.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "2 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "1 < ∞ → new best" },
            { kind: "vars", items: [{ name: "best", value: "∞ → 1", state: "found" }] },
          ],
        },
        {
          title: "Two more gaps of 1 - ties",
          body:
            "`i = 2` gives `3 − 2 = 1` and `i = 3` gives `4 − 3 = 1`. Both equal the current best, so neither replaces it.\n\nTies are common in a BST - many pairs can share the minimum.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 1: "visited", 2: "visited", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "4 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-big", verdictText: "1 ≥ 1 → keep best" },
          ],
        },
        {
          title: "i = 4: 6 − 4 = 2 → no change",
          body:
            "Last pair: `6 − 4 = 2`, larger than 1. The loop ends.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 3: "visited", 4: "compare" },
              connectors: [{ from: 3, to: 4, label: "6 − 4", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2", verdict: "too-big", verdictText: "2 ≥ 1 → keep best" },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Sorting costs O(n log n), but the scan afterwards is linear and only ever looks at neighbours.\n\nThat is already much better than every pair - and the next approach removes the sort entirely.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "values (sorted)", values: [1, 2, 3, 4, 6], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "inorder-prev",
      name: "In-order with previous",
      tagline: "A BST is already sorted in-order - compare each node with the one before it, no list needed.",
      time: "O(n)",
      space: "O(h) stack",
      pseudocode: [
        "best, prev = inf, None",
        "def visit(node):",
        "    if node is None:",
        "        return",
        "    visit(node.left)",
        "    if prev is not None:",
        "        best = min(best, node.val - prev)",
        "    prev = node.val",
        "    visit(node.right)",
        "visit(root)",
        "return best",
      ],
      code: `def min_diff(root):
    best = float('inf')
    prev = None

    def visit(node):
        nonlocal best, prev
        if node is None:
            return
        visit(node.left)
        if prev is not None:
            best = min(best, node.val - prev)
        prev = node.val
        visit(node.right)

    visit(root)
    return best`,
      steps: [
        {
          title: "Visit the tree in order",
          body:
            "A BST has a gift: an **in-order** walk (left, node, right) meets values in sorted order. So the neighbour argument from the previous approach works without ever building or sorting a list - just remember the previous value in `prev`.\n\nStart at the root: `best = ∞`, `prev = None`, call `visit(4)`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "frames", label: "call stack", frames: [{ name: "visit", args: "node=4", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "prev", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Descend left: visit(2)",
          body:
            "4 is not None, so the first action is always `visit(node.left)` - before looking at 4 itself. Node 2 becomes the top frame and 4 waits.\n\nIn-order means the smallest value will be met first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend again: visit(1)",
          body:
            "2 also has a left child, so the walk dives once more: `visit(1)`. Three frames are alive, only the top one runs.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 3: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=1", state: "active" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 1: prev is None → skip",
          body:
            "1 has no left child, so `visit(None)` returns instantly and node 1 is finally processed.\n\nCheck `prev is not None`: prev is still None, so the comparison is False and no difference is computed - 1 is the first in-order node, it has no predecessor.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 3: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=1", state: "active" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "calc", label: "prev is not None", left: "None", op: "is not", right: "None", result: "False" },
          ],
        },
        {
          title: "prev = 1, then visit(1.right)",
          body:
            "Remember this node for the next comparison: `prev = 1`. Then `visit(1.right)` - None - returns immediately.\n\nFrame 1 is done; the walk unwinds to 2, the next value in order.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active", 3: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Node 2: 2 − 1 = 1 → best = 1",
          body:
            "Back in `visit(2)`: `prev = 1` is not None, so compute the difference `2 − 1 = 1`.\n\nCompare with `best = ∞`: 1 is smaller, so `best = 1`. First real candidate.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "active", 3: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=2", state: "active" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "1 < ∞ → new best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞ → 1", state: "found" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Node 3: 3 − 2 = 1 → tie",
          body:
            "After 2, `prev = 2` and the walk enters 2's right child, 3. Compute `3 − 2 = 1`.\n\n1 is not smaller than `best = 1`, so nothing changes - the neighbour gap simply repeats.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 4: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=3", state: "active" },
                { name: "visit", args: "node=2", state: "waiting" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "too-big", verdictText: "1 ≥ 1 → keep best" },
            { kind: "vars", items: [{ name: "prev", value: "2 → 3" }] },
          ],
        },
        {
          title: "Node 4: 4 − 3 = 1 → tie",
          body:
            "The left subtree is finished, so 4 itself is processed. `prev` is now 3 - the largest value below 4, its exact in-order neighbour. `4 − 3 = 1` ties again.\n\nThen `prev = 4` and the walk enters the right subtree.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active", 1: "visited", 3: "visited", 4: "visited" },
              caption: TREE_CAPTION,
            },
            { kind: "frames", label: "call stack", frames: [{ name: "visit", args: "node=4", state: "active" }] },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "too-big", verdictText: "1 ≥ 1 → keep best" },
          ],
        },
        {
          title: "Node 6: 6 − 4 = 2 → no change",
          body:
            "Last node: `6 − 4 = 2`, bigger than the best. Every node has now been compared with its in-order predecessor only.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=6", state: "active" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2", verdict: "too-big", verdictText: "2 ≥ 1 → keep best" },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "All frames unwind and `return best` gives 1. Each node is visited once and at most O(h) frames are alive at any moment - h is the tree height, not the node count.\n\nOn a balanced tree that is O(log n) extra space, while the sort approach always needed O(n).",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "in-order values",
              values: [1, 2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted" },
              connectors: [{ from: 0, to: 1, label: "1", tone: "mint" }, { from: 1, to: 2, label: "1", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
  ],
};
