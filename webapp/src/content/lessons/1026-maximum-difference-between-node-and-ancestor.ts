import type { Lesson } from "../../lib/types";

export const maxDifferenceBetweenNodeAndAncestor: Lesson = {
  question: 1026,
  statement:
    "Given the `root` of a binary tree, return the maximum value `V` such that there exist different nodes `A` and `B` where `V = |A.val - B.val|` and `A` is an ancestor of `B`. A node is an ancestor of `B` when it lies on the path from the root down to `B`.",
  example: {
    input: "root = [8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]",
    output: "7",
    explanation: "8 is an ancestor of 1 and |8 - 1| = 7. The next best pair is 8 and 14 with |8 - 14| = 6.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "compare-every-ancestor",
      name: "Compare every ancestor",
      tagline: "For each node, walk the whole path above it and keep the biggest gap.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node, ancestors):",
        "    if node is None:",
        "        return",
        "    for a in ancestors:",
        "        best = max(best, abs(a - node.val))",
        "    ancestors.append(node.val)",
        "    dfs(node.left, ancestors)",
        "    dfs(node.right, ancestors)",
        "    ancestors.pop()",
        "dfs(root, [])",
        "return best",
      ],
      code: `def max_ancestor_diff(root):
    best = 0
    def dfs(node, ancestors):
        nonlocal best
        if node is None:
            return
        for a in ancestors:
            best = max(best, abs(a - node.val))
        ancestors.append(node.val)
        dfs(node.left, ancestors)
        dfs(node.right, ancestors)
        ancestors.pop()
    dfs(root, [])
    return best`,
      steps: [
        {
          title: "Start DFS at the root",
          body:
            "The most literal plan: walk the tree while keeping a list of the values seen on the way down. At every node, compare it with **every** ancestor in that list.\n\n`dfs(8, [])` starts with an empty ancestor list. The tree is drawn as a binary tree: each node hangs under its parent, left or right.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
              caption: "each node hangs under its parent · entries missing from the level-order list are simply absent",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(8)", args: "ancestors = []", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "8 has no ancestors → push it",
          body:
            "At the root the loop over `ancestors` runs zero times, so `best` stays 0. Then 8 is appended and the call descends into its left child.\n\nFrom here on, every node sees its entire path above it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
              caption: "now exploring node 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "ancestors = [8]", state: "active" },
                { name: "dfs(8)", args: "waiting on the left call", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "ancestors", value: "[8]" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "At 3: |8 − 3| = 5",
          body:
            "The only ancestor is 8. Compute the gap first: `8 − 3 = 5`.\n\n5 beats the current best 0, so `best` becomes 5. Then 3 joins the path and the walk continues left to 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "|ancestor − node|", left: "8", op: "−", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(0, 5) = 5", state: "found" },
                { name: "ancestors", value: "[8, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "At 1: |8 − 1| = 7",
          body:
            "Now `ancestors = [8, 3]`, so two gaps are computed: `8 − 1 = 7` and `3 − 1 = 2`.\n\nThe larger is 7, which beats 5 - `best` becomes 7. This is the final answer, but the DFS cannot know that yet and keeps exploring.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(5, 7) = 7", state: "found" }] },
          ],
        },
        {
          title: "At 6: |8 − 6| = 2, |3 − 6| = 3",
          body:
            "1 is a leaf, so its calls return and it is popped. Back at 3, the right child 6 is visited with `ancestors = [8, 3]`.\n\n`8 − 6 = 2` and `6 − 3 = 3` - neither beats 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "visited" },
                { label: "6", parent: 1, side: "R", state: "active" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "6", result: "2" },
            { kind: "calc", left: "6", op: "−", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "At 4: three ancestors to check",
          body:
            "4 sits under 6, so `ancestors = [8, 3, 6]`. The gaps are `8 − 4 = 4`, `6 − 4 = 2` and `4 − 3 = 1`.\n\nThe largest is 4 - still below 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R", state: "visited" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L", state: "active" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Right subtree: at 13",
          body:
            "Now the right side: 10 is a child of 8, 14 a child of 10, and 13 a child of 14 - so `ancestors = [8, 10, 14]` at node 13.\n\n`13 − 8 = 5`, `13 − 10 = 3` and `14 − 13 = 1`: nothing beats 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R", state: "visited" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L", state: "active" },
              ],
            },
            { kind: "calc", left: "13", op: "−", right: "8", result: "5" },
            { kind: "calc", left: "13", op: "−", right: "10", result: "3" },
            { kind: "calc", left: "14", op: "−", right: "13", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Traversal finished → return 7",
          body:
            "Every node was compared with every ancestor, and the largest gap seen was `|8 − 1| = 7`.\n\nThe cost: a node at depth `h` does up to `h` comparisons, so the total is `O(n·h)` - on a skewed tree that degrades to `O(n²)`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
              caption: "the best pair: 8 is an ancestor of 1",
            },
            { kind: "answer", label: "return", value: "7", sub: "|8 − 1| · O(n·h) time" },
          ],
        },
      ],
    },
    {
      id: "path-extremes",
      name: "Path max − min",
      tagline: "Every pair lies on a root-to-leaf path, and on a path only the extremes can give the biggest gap.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node, path):",
        "    if node is None:",
        "        return",
        "    path.append(node.val)",
        "    if not node.left and not node.right:",
        "        best = max(best, max(path) - min(path))",
        "    dfs(node.left, path)",
        "    dfs(node.right, path)",
        "    path.pop()",
        "dfs(root, [])",
        "return best",
      ],
      code: `def max_ancestor_diff(root):
    best = 0
    def dfs(node, path):
        nonlocal best
        if node is None:
            return
        path.append(node.val)
        if not node.left and not node.right:
            best = max(best, max(path) - min(path))
        dfs(node.left, path)
        dfs(node.right, path)
        path.pop()
    dfs(root, [])
    return best`,
      steps: [
        {
          title: "Only the extremes of a path matter",
          body:
            "Every ancestor-descendant pair lies on some root-to-leaf path. On one path, the biggest gap is always between its **smallest** and **largest** value - no other pair can beat `max − min`.\n\nSo collect each path and score it at the leaf. `dfs(8, [8])` starts the first path.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(8)", args: "path = [8]", state: "active" }] },
            { kind: "vars", items: [{ name: "path", value: "[8]" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "First leaf: path [8, 3, 1]",
          body:
            "Push 3, then 1 - and 1 has no children, so it is a leaf. Compute the extremes first: `max = 8`, `min = 1`.\n\nThen the gap: `8 − 1 = 7`, so `best` becomes 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            {
              kind: "vars",
              label: "path [8, 3, 1]",
              items: [{ name: "max(path)", value: "8" }, { name: "min(path)", value: "1" }],
            },
            { kind: "calc", label: "path gap", left: "8", op: "−", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "best", value: "max(0, 7) = 7", state: "found" }] },
          ],
        },
        {
          title: "Next leaf: path [8, 3, 6, 4]",
          body:
            "Backtrack to 6, then push 4. The path is `[8, 3, 6, 4]`: `max = 8`, `min = 4`.\n\n`8 − 4 = 4` does not beat 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R", state: "visited" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L", state: "active" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            {
              kind: "vars",
              label: "path [8, 3, 6, 4]",
              items: [{ name: "max(path)", value: "8" }, { name: "min(path)", value: "4" }],
            },
            { kind: "calc", label: "path gap", left: "8", op: "−", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Next leaf: path [8, 3, 6, 7]",
          body:
            "The right child of 6 is 7: `max = 8`, `min = 7`, gap `8 − 7 = 1`.\n\nNo update - this path is nearly constant.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R", state: "visited" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R", state: "active" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            {
              kind: "vars",
              label: "path [8, 3, 6, 7]",
              items: [{ name: "max(path)", value: "8" }, { name: "min(path)", value: "7" }],
            },
            { kind: "calc", label: "path gap", left: "8", op: "−", right: "7", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Right leaf: path [8, 10, 14, 13]",
          body:
            "Now the right side of the root: 8 → 10 → 14 → 13. Extremes: `max = 14`, `min = 8`.\n\n`14 − 8 = 6` - the closest competitor, but still below 7.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R", state: "visited" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L", state: "active" },
              ],
            },
            {
              kind: "vars",
              label: "path [8, 10, 14, 13]",
              items: [{ name: "max(path)", value: "14" }, { name: "min(path)", value: "8" }],
            },
            { kind: "calc", label: "path gap", left: "14", op: "−", right: "8", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Return best = 7",
          body:
            "All four leaves are scored and the largest path gap was 7. Return it.\n\nThis is the same `O(n·h)` cost as before: every leaf rescans its whole path with `max` and `min`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "answer", label: "return", value: "7", sub: "max path gap · O(n·h)" },
          ],
        },
      ],
    },
    {
      id: "carry-min-max",
      name: "Carry min/max down",
      tagline: "Pass the running minimum and maximum into each call - every node is visited exactly once.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node, lo, hi):",
        "    if node is None:",
        "        return",
        "    best = max(best, hi - node.val, node.val - lo)",
        "    lo = min(lo, node.val)",
        "    hi = max(hi, node.val)",
        "    dfs(node.left, lo, hi)",
        "    dfs(node.right, lo, hi)",
        "dfs(root, root.val, root.val)",
        "return best",
      ],
      code: `def max_ancestor_diff(root):
    best = 0
    def dfs(node, lo, hi):
        nonlocal best
        if node is None:
            return
        best = max(best, hi - node.val, node.val - lo)
        lo = min(lo, node.val)
        hi = max(hi, node.val)
        dfs(node.left, lo, hi)
        dfs(node.right, lo, hi)
    dfs(root, root.val, root.val)
    return best`,
      steps: [
        {
          title: "Carry the path's min and max",
          body:
            "The path version rescans the path at every leaf. Fix that: pass the running `lo` and `hi` straight into the call and update them while descending.\n\nAt a node, the best pair involving it is `max(hi − node.val, node.val − lo)`. Start at the root with `lo = hi = 8`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why a node compared with itself is harmless",
            text: "At the root both terms are 8 − 8 = 0. A real pair can never score below 0, so starting best at 0 loses nothing.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
              caption: "one visit per node · lo/hi only ever travel downward",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(8, lo=8, hi=8)", args: "node = 8", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "8" },
                { name: "hi", value: "8" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "At 3: 8 − 3 = 5",
          body:
            "Compute both sides before deciding: `hi − 3 = 8 − 3 = 5` and `3 − lo = 3 − 8 = −5`.\n\n`best = max(0, 5, −5) = 5`. Then refresh the range: `lo = min(8, 3) = 3`, while `hi` stays 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "8", op: "−", right: "3", result: "5" },
            { kind: "calc", label: "node − lo", left: "3", op: "−", right: "8", result: "−5" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "min(8, 3) = 3", state: "new" },
                { name: "hi", value: "8" },
                { name: "best", value: "max(0, 5, −5) = 5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 1: 8 − 1 = 7",
          body:
            "The range carried to 1 is `lo = 3, hi = 8`. Compute `8 − 1 = 7` and `1 − 3 = −2`.\n\n`best` becomes `max(5, 7, −2) = 7`. Update: `lo = min(3, 1) = 1`, `hi = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "active" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", label: "node − lo", left: "1", op: "−", right: "3", result: "−2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "min(3, 1) = 1", state: "new" },
                { name: "hi", value: "8" },
                { name: "best", value: "max(5, 7, −2) = 7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 6: 8 − 6 = 2, 6 − 3 = 3",
          body:
            "Back on 3's other branch. `8 − 6 = 2` and `6 − 3 = 3` - the largest is 3, below 7.\n\nRange update: `lo = min(3, 6) = 3`, `hi = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R", state: "active" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "8", op: "−", right: "6", result: "2" },
            { kind: "calc", label: "node − lo", left: "6", op: "−", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "min(3, 6) = 3" },
                { name: "hi", value: "8" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "At 4: nothing new",
          body:
            "The leaf 4 is checked with `lo = 3, hi = 8`: `8 − 4 = 4` and `4 − 3 = 1`.\n\nThe best stays 7 - the left subtree is exhausted.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "visited" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R", state: "visited" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L", state: "active" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "8", op: "−", right: "4", result: "4" },
            { kind: "calc", label: "node − lo", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "At 14: the lo side finally wins",
          body:
            "Down the right: at 10 the range grows to `hi = 10`. At 14: `hi − 14 = 10 − 14 = −4` and `14 − lo = 14 − 8 = 6`.\n\n6 is the best on this side, but not enough to beat 7. Update `hi = 14`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R", state: "active" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "10", op: "−", right: "14", result: "−4" },
            { kind: "calc", label: "node − lo", left: "14", op: "−", right: "8", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "8" },
                { name: "hi", value: "max(10, 14) = 14", state: "new" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "At 13: 14 − 13 = 1, 13 − 8 = 5",
          body:
            "The last node: `14 − 13 = 1` and `13 − 8 = 5`.\n\nStill under 7, so nothing changes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "visited" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R", state: "visited" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L", state: "active" },
              ],
            },
            { kind: "calc", label: "hi − node", left: "14", op: "−", right: "13", result: "1" },
            { kind: "calc", label: "node − lo", left: "13", op: "−", right: "8", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Return best = 7",
          body:
            "Every node was visited exactly once, each time with the min and max of its path in hand. Return 7.\n\n`O(n)` time and `O(h)` space - the space is just the recursion depth.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "10", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "6", parent: 1, side: "R" },
                { label: "14", parent: 2, side: "R" },
                { label: "4", parent: 4, side: "L" },
                { label: "7", parent: 4, side: "R" },
                { label: "13", parent: 5, side: "L" },
              ],
              caption: "8 and 1 differ by 7 - nobody beats it",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
