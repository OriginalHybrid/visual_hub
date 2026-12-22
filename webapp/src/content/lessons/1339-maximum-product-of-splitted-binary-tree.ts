import type { Lesson } from "../../lib/types";

export const maximumProductOfSplittedBinaryTree: Lesson = {
  question: 1339,
  statement:
    "Given the `root` of a binary tree, delete exactly one edge to split it into two subtrees. Return the maximum product of the sums of the two subtrees, modulo `10^9 + 7`.",
  example: {
    input: "root = [1,2,3,4,5,6]",
    output: "110",
    explanation:
      "Cutting the edge from 1 down to 2 leaves sums 11 (2 + 4 + 5) and 10 (21 − 11): 11 × 10 = 110.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every edge, re-walk the child's subtree to get its sum - then score the cut.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "total = sum of all node values",
        "best = 0",
        "for every edge parent -> child:",
        "    s = sum of the child's subtree",
        "    best = max(best, s * (total - s))",
        "return best % (10**9 + 7)",
      ],
      code: `def max_product(root):
    MOD = 10**9 + 7

    def subtree_sum(node):
        if node is None:
            return 0
        return node.val + subtree_sum(node.left) + subtree_sum(node.right)

    total = subtree_sum(root)
    best = 0

    def cut(node):
        nonlocal best
        if node is None:
            return
        for child in (node.left, node.right):
            if child is not None:
                s = subtree_sum(child)
                best = max(best, s * (total - s))
                cut(child)

    cut(root)
    return best % MOD`,
      steps: [
        {
          title: "Every edge is a possible cut",
          body:
            "Splitting the tree means deleting exactly one edge. The lower endpoint of that edge becomes the root of one subtree and everything else is the other part. If the child's subtree sums to `s`, the two parts are `s` and `total − s`.\n\nThe literal plan: visit every edge, recompute the child's subtree sum from scratch, and keep the best product.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "nodes", value: "6" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Total first: 1+2+3+4+5+6 = 21",
          body:
            "Every product needs `total − s`, so compute the whole-tree sum once: `subtree_sum(root)` adds all six values → `21`.\n\nFrom here on, a cut is scored as `s × (21 − s)`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", left: "1+2+3", op: "+", right: "4+5+6", result: "21" },
            { kind: "vars", items: [{ name: "total", value: "21" }] },
          ],
        },
        {
          title: "Cut below 2: sum 2+4+5",
          body:
            "Try the edge root → 2. The child's subtree holds `2, 4, 5`, so `subtree_sum(2)` re-walks those three nodes: `2 + 4 + 5 = 11`.\n\nThree visits - used for a single product.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 1: "active", 3: "compare", 4: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "4 + 5", result: "11" },
          ],
        },
        {
          title: "Score it: 11 × 10 = 110",
          body:
            "The other side is `21 − 11 = 10`. Multiply: `11 × 10 = 110`, which beats the current best of 0.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 1: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "21", op: "−", right: "11", result: "10" },
            {
              kind: "calc",
              left: "11",
              op: "×",
              right: "10",
              result: "110",
              verdict: "match",
              verdictText: "110 > best 0 → best = 110",
            },
            { kind: "vars", items: [{ name: "best", value: "110", state: "found" }] },
          ],
        },
        {
          title: "Cut below 3: 3 + 6 = 9",
          body: "Next edge: root → 3. Its subtree is `3, 6`, so `subtree_sum(3) = 3 + 6 = 9`.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 2: "active", 5: "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9" },
          ],
        },
        {
          title: "Score it: 9 × 12 = 108",
          body: "`21 − 9 = 12` and `9 × 12 = 108`. Smaller than 110 - the best stays 110.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 2: "found", 5: "found" },
            },
            { kind: "calc", left: "21", op: "−", right: "9", result: "12" },
            {
              kind: "calc",
              left: "9",
              op: "×",
              right: "12",
              result: "108",
              verdict: "too-small",
              verdictText: "108 < best 110 → keep 110",
            },
            { kind: "vars", items: [{ name: "best", value: "110" }] },
          ],
        },
        {
          title: "Leaves score even lower",
          body:
            "The last three edges lead to leaves: `4 × 17 = 68`, `5 × 16 = 80`, `6 × 15 = 90`. None beats 110 - and each one was another fresh subtree walk.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", left: "4", op: "×", right: "17", result: "68", verdict: "too-small", verdictText: "68 < 110" },
            { kind: "calc", left: "5", op: "×", right: "16", result: "80", verdict: "too-small", verdictText: "80 < 110" },
            { kind: "calc", left: "6", op: "×", right: "15", result: "90", verdict: "too-small", verdictText: "90 < 110" },
          ],
        },
        {
          title: "Return 110",
          body:
            "The best cut was root → 2 with 110, so return `110 % (10^9 + 7) = 110`.\n\nThe cost: every edge re-walks its whole subtree - on a chain of n nodes that is O(n²).",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "answer", label: "return", value: "110", sub: "O(n²) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "collect-sums",
      name: "Collect all subtree sums",
      tagline: "One post-order walk appends every subtree sum to a list, then score the list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "sums = []",
        "dfs(root)                    # post-order: append every subtree sum",
        "total = sums[-1]             # the root's sum is appended last",
        "best = max(s * (total - s) for s in sums)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_product(root):
    MOD = 10**9 + 7
    sums = []

    def dfs(node):
        if node is None:
            return 0
        s = node.val + dfs(node.left) + dfs(node.right)
        sums.append(s)
        return s

    dfs(root)
    total = sums[-1]
    best = max(s * (total - s) for s in sums)
    return best % MOD`,
      steps: [
        {
          title: "Collect every subtree sum once",
          body:
            "Every candidate `s` is the sum of some subtree, and a post-order walk visits each subtree exactly once. So walk once, append each subtree sum to a list, and score the whole list afterwards.\n\nNo edge is ever re-walked.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "active" },
              caption: "children of index i sit at 2i + 1 and 2i + 2",
            },
            { kind: "vars", items: [{ name: "sums", value: "[]" }] },
          ],
        },
        {
          title: "Leaves 4 and 5 append first",
          body:
            "`dfs(4)` has no children: `s = 4 + 0 + 0 = 4`, appended. `dfs(5)` appends 5.\n\nChildren always land in the list before their parent.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 3: "active", 4: "active" },
            },
            { kind: "array", label: "sums", values: [4, 5], states: { 0: "visited", 1: "found" }, caption: "appended left to right" },
          ],
        },
        {
          title: "Node 2: 2 + 4 + 5 = 11",
          body:
            "Both children returned, so node 2 computes `2 + 4 + 5 = 11` and appends it right after their entries.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 1: "active", 3: "visited", 4: "visited" },
            },
            { kind: "calc", left: "2", op: "+", right: "4 + 5", result: "11" },
            { kind: "array", label: "sums", values: [4, 5, 11], states: { 2: "found" } },
          ],
        },
        {
          title: "Right side: 6, then 3 + 6 = 9",
          body:
            "Node 6 is a leaf → append 6. Node 3 then adds its own value: `3 + 6 = 9` → append 9.\n\nThe list now reads `[4, 5, 11, 6, 9]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 2: "active", 5: "visited" },
            },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9" },
            { kind: "array", label: "sums", values: [4, 5, 11, 6, 9], states: { 4: "found" } },
          ],
        },
        {
          title: "Root last: 1 + 11 + 9 = 21",
          body:
            "The root finishes after everyone: `1 + 11 + 9 = 21`, appended at the end.\n\nBecause it is last, `sums[-1]` is the total.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "1", op: "+", right: "11 + 9", result: "21" },
            { kind: "array", label: "sums", values: [4, 5, 11, 6, 9, 21], states: { 5: "found" } },
          ],
        },
        {
          title: "total = sums[-1] = 21",
          body: "Read the total straight from the tail of the list - no second tree walk needed.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            { kind: "array", label: "sums", values: [4, 5, 11, 6, 9, 21], states: { 5: "active" } },
            { kind: "vars", items: [{ name: "total", value: "21" }] },
          ],
        },
        {
          title: "Score every entry",
          body:
            "Evaluate `s × (21 − s)` for all six entries: 4·17 = 68, 5·16 = 80, 11·10 = 110, 6·15 = 90, 9·12 = 108, 21·0 = 0.\n\nThe largest is 110.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "s → s × (21 − s)",
              entries: [
                { key: "4", value: "68" },
                { key: "5", value: "80" },
                { key: "11", value: "110", state: "found" },
                { key: "6", value: "90" },
                { key: "9", value: "108" },
                { key: "21", value: "0" },
              ],
            },
            { kind: "calc", left: "11", op: "×", right: "10", result: "110", verdict: "match", verdictText: "the maximum" },
          ],
        },
        {
          title: "Return 110",
          body:
            "One walk collects the sums, one pass scores them: O(n) time. But the list holds one entry per node - O(n) space.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "110", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-pass-dfs",
      name: "Two-pass DFS with running best",
      tagline: "Compute the total, then score each subtree on the way back up - O(n) time, O(h) space.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = subtree_sum(root)            # pass 1",
        "best = 0",
        "def score(node, total):               # pass 2",
        "    s = node.val + score(left) + score(right)",
        "    best = max(best, s * (total - s))",
        "    return s",
        "score(root, total)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_product(root):
    MOD = 10**9 + 7
    best = 0

    def subtree_sum(node):
        if node is None:
            return 0
        return node.val + subtree_sum(node.left) + subtree_sum(node.right)

    def score(node, total):
        nonlocal best
        if node is None:
            return 0
        s = node.val + score(node.left, total) + score(node.right, total)
        best = max(best, s * (total - s))
        return s

    total = subtree_sum(root)
    score(root, total)
    return best % MOD`,
      steps: [
        {
          title: "Pass 1 computes the total",
          body:
            "The total is needed before any product: `subtree_sum` walks the tree once and returns `1+2+3+4+5+6 = 21`.\n\nThen a second walk scores each subtree the moment its sum is known - no list, just one `best`.",
          pseudoLine: 1,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "21", state: "found" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Dive to leaf 4: s = 4",
          body:
            "`score(1, 21)` must finish its children first, so the call stack dives 1 → 2 → 4. At leaf 4 both children are `None`: `s = 4 + 0 + 0 = 4`.\n\nNothing is scored yet - `s` is returned upward only after the best-update line runs.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "score(4, 21)", state: "active" },
                { name: "score(2, 21)", state: "waiting" },
                { name: "score(1, 21)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "s", value: "4" }] },
          ],
        },
        {
          title: "Score 4: 4 × 17 = 68",
          body: "Now the product: `s × (total − s) = 4 × 17 = 68`. It beats 0, so `best = 68`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "17",
              result: "68",
              verdict: "match",
              verdictText: "best 0 → 68",
            },
            { kind: "vars", items: [{ name: "best", value: "68", state: "found" }] },
          ],
        },
        {
          title: "Score 5: 5 × 16 = 80",
          body: "Leaf 5 returns 5 and is scored the same way: `5 × 16 = 80` → new best.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "16",
              result: "80",
              verdict: "match",
              verdictText: "80 > 68 → best 80",
            },
            { kind: "vars", items: [{ name: "best", value: "80", state: "found" }] },
          ],
        },
        {
          title: "At 2: s = 2 + 4 + 5 = 11",
          body: "Both children returned, so node 2 computes `s = 2 + 4 + 5 = 11`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 1: "active", 3: "visited", 4: "visited" },
            },
            { kind: "calc", left: "2", op: "+", right: "4 + 5", result: "11" },
            { kind: "vars", items: [{ name: "s", value: "11" }] },
          ],
        },
        {
          title: "Score 2: 11 × 10 = 110",
          body: "`11 × 10 = 110` - the best cut so far, because the other side is `21 − 11 = 10`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 1: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "11",
              op: "×",
              right: "10",
              result: "110",
              verdict: "match",
              verdictText: "110 > 80 → best 110",
            },
            { kind: "vars", items: [{ name: "best", value: "110", state: "found" }] },
          ],
        },
        {
          title: "Right side scores lower",
          body:
            "The same walk scores 6 (`6 × 15 = 90`) and then 3 (`9 × 12 = 108`) - both below 110.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "15", result: "90", verdict: "too-small", verdictText: "90 < 110" },
            { kind: "calc", left: "9", op: "×", right: "12", result: "108", verdict: "too-small", verdictText: "108 < 110" },
            { kind: "vars", items: [{ name: "best", value: "110" }] },
          ],
        },
        {
          title: "Root: 21 × 0 = 0",
          body: "The root's sum is the whole tree, so its cut leaves an empty side: `21 × 0 = 0`. No change.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "21", op: "×", right: "0", result: "0", verdict: "too-small", verdictText: "0 < 110" },
            { kind: "vars", items: [{ name: "best", value: "110" }] },
          ],
        },
        {
          title: "Return 110",
          body:
            "One sum walk plus one scoring walk - each node is handled a constant number of times: O(n) time and O(h) stack space.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "110", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
