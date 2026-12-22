import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** The example tree as tree-widget nodes, from level order [1,2,3,4,-99,-99,7,8,9,-99,-99,12,13,-99,14] (nulls skipped). */
const treeNodes: TreeNodeSpec[] = [
  { label: "1" },
  { label: "2", parent: 0, side: "L" },
  { label: "3", parent: 0, side: "R" },
  { label: "4", parent: 1, side: "L" },
  { label: "-99", parent: 1, side: "R" },
  { label: "-99", parent: 2, side: "L" },
  { label: "7", parent: 2, side: "R" },
  { label: "8", parent: 3, side: "L" },
  { label: "9", parent: 3, side: "R" },
  { label: "-99", parent: 4, side: "L" },
  { label: "-99", parent: 4, side: "R" },
  { label: "12", parent: 5, side: "L" },
  { label: "13", parent: 5, side: "R" },
  { label: "-99", parent: 6, side: "L" },
  { label: "14", parent: 6, side: "R" },
];

/** The same tree with per-node states, keyed by node index (level-order position). */
const treeAt = (states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  treeNodes.map((node, i) => ({ ...node, state: states[i] }));

export const insufficientNodes: Lesson = {
  question: 1080,
  statement:
    "Given the `root` of a binary tree and a number `limit`, delete every node that is insufficient: a node is insufficient when **every** root-to-leaf path passing through it has a sum less than `limit`. Return the root of the pruned tree.",
  example: {
    input: "root = [1,2,3,4,-99,-99,7,8,9,-99,-99,12,13,-99,14], limit = 1",
    output: "[1,2,3,4,null,null,7,8,9,null,14]",
    explanation:
      "The -99 subtrees contain no root-to-leaf path reaching sum 1, so they are removed - 12 and 13 disappear together with their parent.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "mark-sufficient-paths",
      name: "Mark sufficient paths",
      tagline: "Walk every root-to-leaf path, and keep a node only if some path through it reaches the limit.",
      time: "O(n · h)",
      space: "O(n)",
      pseudocode: [
        "keep = set()",
        "walk(node, path, total):",
        "    if node is None: return",
        "    path.append(node)",
        "    total += node.val",
        "    if node is a leaf:",
        "        if total >= limit: keep.update(path)",
        "    else:",
        "        walk(node.left, path, total)",
        "        walk(node.right, path, total)",
        "    path.pop()",
        "walk(root, [], 0)",
        "rebuild(node):",
        "    if node is None or node not in keep: return None",
        "    node.left = rebuild(node.left); node.right = rebuild(node.right)",
        "    return node",
        "return rebuild(root)",
      ],
      code: `def sufficient_subset(root, limit):
    keep = set()

    def walk(node, path, total):
        if not node: return
        path.append(node)
        total += node.val
        if not node.left and not node.right:
            if total >= limit: keep.update(path)
        else:
            walk(node.left, path, total)
            walk(node.right, path, total)
        path.pop()

    def rebuild(node):
        if not node or node not in keep: return None
        node.left, node.right = rebuild(node.left), rebuild(node.right)
        return node

    walk(root, [], 0)
    return rebuild(root)`,
      steps: [
        {
          title: "Keep a node if one path reaches limit",
          body:
            "A node is insufficient when *every* root-to-leaf path through it sums below `limit`. So it survives exactly when **at least one** path through it reaches `limit`.\n\nThe literal plan: walk every root-to-leaf path with its running total, and whenever a path reaches the limit, put every node of that path into `keep`.\n\nThe tree is drawn with its real shape - every node hangs under its parent, and a missing child simply has no node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "tree", label: "tree", nodes: treeAt() },
            { kind: "vars", items: [{ name: "limit", value: "1" }, { name: "keep", value: "∅" }] },
          ],
        },
        {
          title: "Leaves under 4: totals 15 and 16",
          body:
            "Enter the leftmost path one node at a time: 1, 2, 4. Each entry does `total += node.val`, so before the leaves the total is 1 + 2 + 4 = 7.\n\nAt leaf 8: 7 + 8 = 15. At leaf 9: 7 + 9 = 16.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "visited", 7: "active", 8: "compare" }),
            },
            { kind: "calc", label: "path to 8", left: "7", op: "+", right: "8", result: "15" },
            { kind: "calc", label: "path to 9", left: "7", op: "+", right: "9", result: "16" },
          ],
        },
        {
          title: "Both ≥ 1 → mark both paths",
          body:
            "Both leaves pass `total >= limit`. `keep.update(path)` adds 1, 2, 4, 8 for the first path and 1, 2, 4, 9 for the second.\n\nMarking the whole path is the point: every node on a sufficient path is itself sufficient.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "found", 1: "found", 3: "found", 7: "found", 8: "found" }),
            },
            { kind: "vars", items: [{ name: "keep", value: "{1, 2, 4, 8, 9}", state: "found" }] },
          ],
        },
        {
          title: "Path to a -99 leaf: total -195",
          body:
            "Backtrack to 2 and take its right child, then that node's left child - a leaf with value -99.\n\nRunning total before the leaf: 1 + 2 - 99 = -96. At the leaf: -96 + (-99) = -195.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "found", 1: "found", 3: "found", 7: "found", 8: "found", 4: "visited", 9: "active" }),
            },
            { kind: "calc", label: "path to this leaf", left: "-96", op: "+", right: "-99", result: "-195" },
          ],
        },
        {
          title: "-195 < 1 → nothing is marked",
          body:
            "`total >= limit` is false, so `keep` stays as it is. Both -99 nodes remain unmarked - every path through them ends with a negative total, so they cannot survive the rebuild.\n\n`path.pop()` backtracks as the recursion returns.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "found", 1: "found", 3: "found", 7: "found", 8: "found", 4: "muted", 9: "muted" }),
            },
            { kind: "calc", left: "-195", op: "≥", right: "1", result: "False", verdict: "too-small", verdictText: "no node on this path is marked" },
          ],
        },
        {
          title: "Path to 14: total 25",
          body:
            "Now the right side: 1 → 3 → 7 → 14. Before the leaf the total is 1 + 3 + 7 = 11.\n\nAt the leaf: 11 + 14 = 25.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({
                0: "found",
                1: "found",
                3: "found",
                7: "found",
                8: "found",
                4: "muted",
                9: "muted",
                2: "visited",
                6: "visited",
                14: "active",
              }),
            },
            { kind: "calc", label: "path to 14", left: "11", op: "+", right: "14", result: "25" },
          ],
        },
        {
          title: "25 ≥ 1 → mark 1, 3, 7, 14",
          body:
            "Another sufficient path, so `keep` grows again. Every remaining leaf was tested the same way: 9 gave 16, while the -99s, 12 and 13 all ended negative.\n\nThe full tally appears in the next step.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({
                0: "found",
                1: "found",
                3: "found",
                7: "found",
                8: "found",
                4: "muted",
                9: "muted",
                2: "found",
                6: "found",
                14: "found",
              }),
            },
            { kind: "vars", items: [{ name: "keep", value: "{1, 2, 3, 4, 7, 8, 9, 14}", state: "found" }] },
          ],
        },
        {
          title: "Rebuild keeps only marked nodes",
          body:
            "`rebuild` visits every node and returns it only when it is in `keep`; otherwise the subtree becomes `None`.\n\nOnly paths through 8, 9 and 14 reached 1, so the -99 subtrees (with 12 and 13 inside them) are dropped, while 2 and 3 survive because one of their children did.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                6: "found",
                7: "found",
                8: "found",
                14: "found",
                4: "out",
                5: "out",
                9: "out",
                10: "out",
                11: "out",
                12: "out",
                13: "out",
              }),
            },
            {
              kind: "hash",
              label: "root-to-leaf totals",
              entries: [
                { key: "1→2→4→8", value: "15", state: "found" },
                { key: "1→2→4→9", value: "16", state: "found" },
                { key: "1→2→-99→-99", value: "-195 (×2)", state: "muted" },
                { key: "1→3→-99→12", value: "-83", state: "muted" },
                { key: "1→3→-99→13", value: "-82", state: "muted" },
                { key: "1→3→7→-99", value: "-88", state: "muted" },
                { key: "1→3→7→14", value: "25", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,4,null,null,7,8,9,null,14]",
              sub: "the pruned tree in level order",
            },
          ],
        },
      ],
    },
    {
      id: "post-order-path-sums",
      name: "Post-order path sums",
      tagline: "Children report their best root-to-leaf sum first; a node is pruned when even the best cannot reach the limit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "prune(node, above):          # above = sum of the ancestors",
        "    if node is None: return None, -inf",
        "    above += node.val",
        "    if node is a leaf:",
        "        best = above          # the only path ends here",
        "    else:",
        "        node.left, best_l = prune(node.left, above)",
        "        node.right, best_r = prune(node.right, above)",
        "        best = max(best_l, best_r)   # best path through this node",
        "    return (node if best >= limit else None), best",
        "return prune(root, 0)[0]",
      ],
      code: `def sufficient_subset(root, limit):
    def prune(node, above):
        if not node:
            return None, float("-inf")
        above += node.val
        if not node.left and not node.right:
            best = above
        else:
            node.left, best_l = prune(node.left, above)
            node.right, best_r = prune(node.right, above)
            best = max(best_l, best_r)
        return (node if best >= limit else None), best
    return prune(root, 0)[0]`,
      steps: [
        {
          title: "Children report first, parent decides",
          body:
            "Post-order: process both subtrees *before* the node itself. Each call returns a pair - the kept node (or `None`) and the best root-to-leaf sum found in that subtree.\n\nA node survives iff that best sum is at least `limit`: if even the best path is too small, every path is too small.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "tree", label: "tree", nodes: treeAt() },
            { kind: "hash", label: "returns (node, best)", entries: [], emptyHint: "nothing has returned yet" },
            { kind: "vars", items: [{ name: "limit", value: "1" }] },
          ],
        },
        {
          title: "Descend to leaf 8: above = 15",
          body:
            "`above` accumulates the ancestors on the way down: entering 1 gives 1, then 2 gives 3, then 4 gives 7.\n\nAt leaf 8 the last addition is 7 + 8 = 15.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(8)", args: "above = 7", state: "active" },
                { name: "prune(4)", args: "above = 3", state: "waiting" },
                { name: "prune(2)", args: "above = 1", state: "waiting" },
                { name: "prune(1)", args: "above = 0", state: "waiting" },
              ],
            },
            { kind: "calc", label: "above += 8", left: "7", op: "+", right: "8", result: "15" },
          ],
        },
        {
          title: "Leaf 8 returns best = 15",
          body:
            "A leaf has exactly one root-to-leaf sum, `above = 15`. Since 15 ≥ 1, the leaf returns itself together with 15.\n\nIts parent 4 is now waiting for the sibling 9.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(8)", args: "returns (8, 15)", state: "returning" },
                { name: "prune(4)", args: "waiting for 9", state: "active" },
              ],
            },
            { kind: "hash", label: "returns (node, best)", entries: [{ key: "8", value: "15", state: "found" }] },
          ],
        },
        {
          title: "9 returns 16 → 4 takes max(15, 16)",
          body:
            "The sibling leaf 9 sums to 16 and is kept too. Node 4 now has both results: `best = max(15, 16) = 16`, which is ≥ 1, so 4 returns itself as well.\n\nNotice the decision uses the **largest** sum: one good path is enough.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(4)", args: "max(15, 16) = 16 → keep", state: "returning" },
                { name: "prune(2)", args: "waiting", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "returns (node, best)",
              entries: [
                { key: "8", value: "15" },
                { key: "9", value: "16" },
                { key: "4", value: "16", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The -99 subtree: above = -195",
          body:
            "Take 2's right child (-99) and go to its leaf children. Entering -99 makes `above = 1 + 2 - 99 = -96`; each leaf then adds -99: -96 + (-99) = -195.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(-99 leaf)", args: "above = -96", state: "active" },
                { name: "prune(-99)", args: "above = -96", state: "waiting" },
                { name: "prune(2)", args: "above = 3", state: "waiting" },
                { name: "prune(1)", args: "above = 1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "above += -99", left: "-96", op: "+", right: "-99", result: "-195" },
          ],
        },
        {
          title: "-195 < 1 → the -99 subtree is pruned",
          body:
            "Both leaves return best = -195 < 1 and therefore `None`. The parent -99 has no children left: `max(-195, -195) = -195 < 1`, so it returns `None` too.\n\nThat whole branch is insufficient - exactly what the definition says.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(-99)", args: "best = -195 → None", state: "returning" },
                { name: "prune(2)", args: "has 4, waiting", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "returns (node, best)",
              entries: [
                { key: "8", value: "15" },
                { key: "9", value: "16" },
                { key: "4", value: "16" },
                { key: "-99", value: "-195 → None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2 keeps max(16, -195) = 16",
          body:
            "Back at node 2, one child reported 16 and the other was pruned with -195. `16 ≥ 1`, so 2 is kept and its right link becomes `None`.\n\nA pruned child never rescues a parent - its best was already below the limit.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(2)", args: "max(16, -195) = 16 → keep", state: "returning" },
                { name: "prune(1)", args: "waiting", state: "active" },
              ],
            },
            { kind: "hash", label: "returns (node, best)", entries: [{ key: "2", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Right side: 14 rescues 7 and 3",
          body:
            "Under 3: the -99 with leaves 12 (-83) and 13 (-82) is pruned, and 7's left leaf -99 (-88) is pruned too. But 14 sums to 25, so 7 reports 25 and 3 reports `max(-82, 25) = 25`.\n\nBoth survive thanks to that single leaf.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "returns (node, best)",
              entries: [
                { key: "12", value: "-83 → None", state: "muted" },
                { key: "13", value: "-82 → None", state: "muted" },
                { key: "-99", value: "-82 → None", state: "muted" },
                { key: "-99 (under 7)", value: "-88 → None", state: "muted" },
                { key: "14", value: "25", state: "found" },
                { key: "7", value: "25", state: "found" },
                { key: "3", value: "25", state: "found" },
              ],
            },
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 2: "found", 6: "found", 14: "found" }),
            },
          ],
        },
        {
          title: "Root: max(16, 25) = 25 ≥ 1",
          body:
            "The two children report 16 and 25. The best path through the root is 25, so the root is kept and the answer is the pruned tree.\n\nEvery node was visited exactly once - the post-order returns the sums upward instead of recomputing them.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "prune(1)", args: "max(16, 25) = 25 → keep", state: "returning" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,4,null,null,7,8,9,null,14]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "remaining-limit",
      name: "Carry the remaining limit",
      tagline: "Pass limit - val down instead of the path sum up, then prune nodes whose children all disappeared.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "solve(root, limit):",
        "    if root is None: return None",
        "    if root is a leaf:",
        "        return None if root.val < limit else root",
        "    root.left = solve(root.left, limit - root.val)",
        "    root.right = solve(root.right, limit - root.val)",
        "    if root.left is None and root.right is None:",
        "        return None",
        "    return root",
      ],
      code: `def sufficient_subset(root, limit):
    if not root:
        return None
    if not root.left and not root.right:
        return None if root.val < limit else root
    root.left = sufficient_subset(root.left, limit - root.val)
    root.right = sufficient_subset(root.right, limit - root.val)
    if not root.left and not root.right:
        return None
    return root`,
      steps: [
        {
          title: "Shrink the limit on the way down",
          body:
            "Instead of carrying the path sum down, carry what is **still needed**. A leaf with value `v` at remaining limit `L` survives iff `v ≥ L`, which is exactly `path + v ≥ original limit`.\n\nAt the root the remaining limit is the full 1. The tree is drawn with its real shape, so depth grows as you go down.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "tree", label: "tree", nodes: treeAt() },
            { kind: "vars", items: [{ name: "limit", value: "1" }] },
          ],
        },
        {
          title: "Root 1: children need 1 - 1 = 0",
          body:
            "1 is not a leaf, so both recursive calls receive `limit - root.val`.\n\nCompute it first: 1 - 1 = 0. Both 2 and 3 start with a remaining limit of 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "active", 1: "visited", 2: "visited" }),
            },
            { kind: "calc", label: "limit - root.val", left: "1", op: "-", right: "1", result: "0" },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1)", args: "limit = 1", state: "active" }] },
          ],
        },
        {
          title: "Node 2: children need 0 - 2 = -2",
          body:
            "At 2 the remaining limit is 0. Its children 4 and -99 get 0 - 2 = -2.\n\nA negative remaining limit means the path has already overshot - a leaf only has to beat a negative number.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "visited", 1: "active", 3: "visited", 4: "visited" }),
            },
            { kind: "calc", label: "limit - root.val", left: "0", op: "-", right: "2", result: "-2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2)", args: "limit = 0", state: "active" },
                { name: "solve(1)", args: "limit = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Node 4: leaves need -2 - 4 = -6",
          body: "Same rule one level deeper: 4's children 8 and 9 each receive -2 - 4 = -6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "active", 7: "visited", 8: "visited" }),
            },
            { kind: "calc", label: "limit - root.val", left: "-2", op: "-", right: "4", result: "-6" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(4)", args: "limit = -2", state: "active" },
                { name: "solve(2)", args: "limit = 0", state: "waiting" },
                { name: "solve(1)", args: "limit = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 8: 8 ≥ -6 → keep",
          body:
            "A leaf stops the recursion: return `None` if `val < limit`, else the node itself.\n\nCompute the comparison: 8 ≥ -6 is true, so 8 is kept. Leaf 9 (9 ≥ -6) is kept the same way, and 4 now has two children.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 3: "visited", 7: "found", 8: "found" }),
            },
            { kind: "calc", label: "val vs remaining limit", left: "8", op: "≥", right: "-6", result: "True", verdict: "match", verdictText: "keep this leaf" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(8)", args: "8 ≥ -6 → keep", state: "returning" },
                { name: "solve(4)", args: "limit = -2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "-99: children need -2 - (-99) = 97",
          body:
            "Now 2's right child. Subtracting a negative limit raises it: -2 - (-99) = 97.\n\nIts leaf children have value -99, so they would need at least 97.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 4: "active", 9: "visited", 10: "visited" }),
            },
            { kind: "calc", label: "limit - root.val", left: "-2", op: "-", right: "(-99)", result: "97" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(-99)", args: "limit = -2", state: "active" },
                { name: "solve(2)", args: "limit = 0", state: "waiting" },
                { name: "solve(1)", args: "limit = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "-99 < 97 → both leaves go, so -99 goes",
          body:
            "Both leaf children return `None`. The parent then checks: no children left → return `None` as well.\n\nThis is the bottom-up half of the trick - a node is pruned exactly when nothing below it survived.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({ 4: "out", 9: "out", 10: "out" }),
            },
            { kind: "calc", left: "-99", op: "<", right: "97", result: "True", verdict: "too-small", verdictText: "leaf is insufficient → None" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(-99)", args: "no children → None", state: "returning" },
                { name: "solve(2)", args: "limit = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 2 survives, 3 survives",
          body:
            "Node 2 has left = 4 (kept) and right = None, so it returns itself. The right side mirrors it: under 3, the -99 (leaves 12 and 13 need 96) is pruned, while 14 ≥ -10 rescues 7, which rescues 3.\n\nOne surviving child is enough for a node to stay.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({
                1: "found",
                2: "found",
                3: "found",
                6: "found",
                7: "found",
                8: "found",
                14: "found",
                4: "out",
                5: "out",
                9: "out",
                10: "out",
                11: "out",
                12: "out",
                13: "out",
              }),
            },
            {
              kind: "vars",
              items: [
                { name: "remaining at 3", value: "0" },
                { name: "needed under -99", value: "96" },
                { name: "needed under 7", value: "-10" },
                { name: "14", value: "25 ≥ -10 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root keeps both sides",
          body:
            "Both children survived, so the root is returned. The pruned tree, level by level, is the answer.\n\nEvery node is visited once and the work per node is O(1): O(n) time, O(h) stack space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: treeAt({
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                6: "found",
                7: "found",
                8: "found",
                14: "found",
                4: "out",
                5: "out",
                9: "out",
                10: "out",
                11: "out",
                12: "out",
                13: "out",
              }),
            },
            {
              kind: "answer",
              label: "return",
              value: "[1,2,3,4,null,null,7,8,9,null,14]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
