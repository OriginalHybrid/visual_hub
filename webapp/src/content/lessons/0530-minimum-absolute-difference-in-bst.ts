import type { Lesson } from "../../lib/types";

export const minAbsoluteDifferenceBST: Lesson = {
  question: 530,
  statement:
    "Given the `root` of a Binary Search Tree (BST), return the minimum absolute difference between the values of any two different nodes in the tree.",
  example: {
    input: "root = [4, 2, 6, 1, 3]",
    output: "1",
    explanation: "The closest pair is 2 and 3 (also 1 and 2, and 3 and 4): |3 - 2| = 1.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "all-pairs",
      name: "Brute force pairs",
      tagline: "Collect every value, then compare all pairs - the BST order is ignored.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "collect every node value into values",
        "best = inf",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        best = min(best, |values[i] - values[j]|)",
        "return best",
      ],
      code: `def get_minimum_difference(root):
    values = []
    def collect(node):
        if node is None:
            return
        values.append(node.val)
        collect(node.left)
        collect(node.right)
    collect(root)
    best = float("inf")
    for i in range(len(values)):
        for j in range(i + 1, len(values)):
            best = min(best, abs(values[i] - values[j]))
    return best`,
      steps: [
        {
          title: "Collect all node values",
          body:
            "The most literal solution: flatten the tree into a list, then compare every pair. `collect` appends a node and only then recurses into its children.\n\nPreorder gives `values = [4, 2, 1, 3, 6]` - deliberately unsorted, because this approach ignores the BST order.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "index 0 = 4 · children of index i sit at 2i + 1 and 2i + 2",
            },
            {
              kind: "array",
              label: "values (collected)",
              values: [4, 2, 1, 3, 6],
              caption: "flattened tree - not sorted",
            },
          ],
        },
        {
          title: "|4 − 2| = 2 → best = 2",
          body:
            "The double loop starts with `i = 0, j = 1`, so the pair is 4 and 2.\n\nCompute the difference first: `|4 - 2| = 2`. Only then update: `best = min(inf, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 1, 3, 6],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", label: "|4 − 2|", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "found" },
                { name: "was", value: "inf" },
              ],
            },
          ],
        },
        {
          title: "|4 − 1| = 3 → keep 2",
          body:
            "Next pair: `values[0] = 4` and `values[2] = 1`.\n\n`|4 - 1| = 3`, and 3 is bigger than the current best 2, so `best` stays 2.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 1, 3, 6],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "|4 − 1|",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > best 2 · keep 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "|4 − 3| = 1 → best = 1",
          body:
            "Pair 4 and 3: `|4 - 3| = 1`.\n\nNow 1 is smaller than 2, so `best` drops to 1.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 1, 3, 6],
              states: { 0: "active", 3: "compare" },
            },
            {
              kind: "calc",
              label: "|4 − 3|",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < best 2 · new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "|4 − 6| = 2 → keep 1",
          body:
            "The last pair with `i = 0` is 4 and 6. The absolute difference is `6 - 4 = 2`.\n\n2 is bigger than 1, so `best` stays 1.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 1, 3, 6],
              states: { 0: "active", 4: "compare" },
            },
            {
              kind: "calc",
              label: "|4 − 6|",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "|2 − 1| = 1 → tie",
          body:
            "`i` advances to index 1 (value 2) and `j` restarts at index 2 (value 1).\n\n`|2 - 1| = 1` equals the best, so nothing changes.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 2, 1, 3, 6],
              states: { 1: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "|2 − 1|",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 == best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The remaining pairs cannot beat 1: `|2-3| = 1`, `|2-6| = 4`, `|1-3| = 2`, `|1-6| = 5`, `|3-6| = 3`.\n\nAll 10 pairs were compared and the smallest difference is 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "remaining pairs",
              entries: [
                { key: "|2 − 3|", value: "1", state: "muted" },
                { key: "|2 − 6|", value: "4", state: "muted" },
                { key: "|1 − 3|", value: "2", state: "muted" },
                { key: "|1 − 6|", value: "5", state: "muted" },
                { key: "|3 − 6|", value: "3", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "minimum over all 10 pairs" },
          ],
        },
      ],
    },
    {
      id: "sort-adjacent",
      name: "Sort + adjacent gaps",
      tagline: "The closest pair must be neighbours once the values are sorted - check n-1 gaps.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "collect every node value into values",
        "sort values ascending",
        "best = inf",
        "for i in 1..n-1:",
        "    best = min(best, values[i] - values[i-1])",
        "return best",
      ],
      code: `def get_minimum_difference(root):
    values = []
    def collect(node):
        if node is None:
            return
        values.append(node.val)
        collect(node.left)
        collect(node.right)
    collect(root)
    values.sort()
    best = float("inf")
    for i in range(1, len(values)):
        best = min(best, values[i] - values[i - 1])
    return best`,
      steps: [
        {
          title: "Collect all node values",
          body:
            "Same flattening as before: gather every node value into one list.\n\n`values = [4, 2, 1, 3, 6]`. Nothing is compared yet.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "values (collected)", values: [4, 2, 1, 3, 6] },
          ],
        },
        {
          title: "Sort the values",
          body:
            "In sorted order the closest pair must be **neighbours**: if `a < b < c`, then `b` is closer to `a` than `c` is, so a non-adjacent pair can never win.\n\n`[4, 2, 1, 3, 6]` becomes `[1, 2, 3, 4, 6]` - only 4 gaps left to check instead of 10 pairs.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "sorted - the minimum difference hides in an adjacent gap",
            },
          ],
        },
        {
          title: "Gap 2 − 1 = 1 → best = 1",
          body:
            "First adjacent gap: `values[1] - values[0] = 2 - 1 = 1`.\n\n`best = min(inf, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", label: "gap", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "was", value: "inf" },
              ],
            },
          ],
        },
        {
          title: "Gap 3 − 2 = 1 → tie",
          body:
            "Next gap: `3 - 2 = 1`.\n\nEqual to the best, so `best` stays 1.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 1: "compare", 2: "active" },
            },
            {
              kind: "calc",
              label: "gap",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 == best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Gap 4 − 3 = 1 → tie",
          body:
            "`4 - 3 = 1` - another tie.\n\nThree equal gaps already suggest the answer, but the loop still checks the last one.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 2: "compare", 3: "active" },
            },
            {
              kind: "calc",
              label: "gap",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "1 == best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Gap 6 − 4 = 2 → keep 1",
          body:
            "Last gap: `6 - 4 = 2`.\n\nIt is larger than 1, so `best` is unchanged and the loop ends.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 3: "compare", 4: "active" },
            },
            {
              kind: "calc",
              label: "gap",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Sorting costs O(n log n) and the gap scan is O(n), so this beats the pair loop. But the sort was avoidable: the BST already stores its values in order - if we read them the right way.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "inorder-neighbours",
      name: "Inorder neighbours",
      tagline: "A BST's inorder walk is already sorted - track the previous value and min the differences.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = inf",
        "prev = None",
        "visit(node):                # inorder",
        "    if node is None: return",
        "    visit(node.left)         # smallest values first",
        "    if prev is not None:",
        "        best = min(best, node.val - prev)",
        "    prev = node.val",
        "    visit(node.right)",
        "visit(root)",
        "return best",
      ],
      code: `def get_minimum_difference(root):
    best = float("inf")
    prev = None
    def inorder(node):
        nonlocal best, prev
        if node is None:
            return
        inorder(node.left)
        if prev is not None:
            best = min(best, node.val - prev)
        prev = node.val
        inorder(node.right)
    inorder(root)
    return best`,
      steps: [
        {
          title: "Dive to the leftmost node",
          body:
            "Key BST fact: inorder traversal visits values in **sorted order** - left subtree, then node, then right subtree. So the closest pair is always two neighbours in that order, and it can be checked on the fly without storing anything.\n\nThe recursion dives left: 4 → 2 → 1. Nothing is visited until the leftmost node is reached.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "active" },
              caption: "diving left: 4 → 2 → 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=1", state: "active" },
                { name: "inorder", args: "node=2", state: "waiting" },
                { name: "inorder", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First node: prev is None",
          body:
            "Node 1 has no children, so it is the first value in inorder. The guard `if prev is not None` is False - there is no neighbour to subtract from yet.\n\nNo difference is computed. We only remember the value: `prev = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "found" },
            },
            {
              kind: "array",
              label: "inorder (visited)",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "None → 1" },
                { name: "best", value: "inf" },
              ],
            },
          ],
        },
        {
          title: "2 − 1 = 1 → best = 1",
          body:
            "Unwinding to node 2: its left subtree is done, so 2 is next in order. Compute `node.val - prev = 2 - 1 = 1`.\n\n`best = min(inf, 1) = 1`, then `prev` becomes 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=2", state: "active" },
                { name: "inorder", args: "node=4", state: "waiting" },
              ],
            },
            { kind: "array", label: "inorder (visited)", values: [1, 2], states: { 0: "found", 1: "active" } },
            {
              kind: "calc",
              label: "node.val − prev",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < inf · new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "prev", value: "1 → 2" }] },
          ],
        },
        {
          title: "3 − 2 = 1 → tie",
          body:
            "Node 2 calls its right child: node 3 has no children, so it comes right after 2. Compute `3 - 2 = 1`.\n\nIt ties the best, so `best` stays 1, and `prev` becomes 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 3: "found", 4: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=3", state: "active" },
                { name: "inorder", args: "node=2", state: "waiting" },
                { name: "inorder", args: "node=4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder (visited)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "calc",
              label: "node.val − prev",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 == best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "prev", value: "2 → 3" }] },
          ],
        },
        {
          title: "4 − 3 = 1 → tie",
          body:
            "Node 2's subtree is complete, so control returns to 4. Compute `4 - 3 = 1` - another tie.\n\n`best` stays 1, and `prev` becomes 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active", 1: "visited", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "inorder", args: "node=4", state: "active" }],
            },
            {
              kind: "array",
              label: "inorder (visited)",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "calc",
              label: "node.val − prev",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "1 == best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "prev", value: "3 → 4" }] },
          ],
        },
        {
          title: "6 − 4 = 2 → keep 1",
          body:
            "Finally the right child of 4: `6 - 4 = 2`.\n\n2 is larger than the best 1, so nothing changes - and the traversal is over.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 6, 1, 3],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=6", state: "active" },
                { name: "inorder", args: "node=4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder (visited)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
            },
            {
              kind: "calc",
              label: "node.val − prev",
              left: "6",
              op: "−",
              right: "4",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > best 1 · keep 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "prev", value: "4 → 6" }] },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Every node was visited once with O(1) work per node: O(n) time. The only extra memory is the recursion stack, O(h).\n\nThe inorder sequence `[1, 2, 3, 4, 6]` confirms the answer - the smallest gap between neighbours is 1.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "inorder (visited)",
              values: [1, 2, 3, 4, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
