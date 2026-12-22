import type { Lesson } from "../../lib/types";

export const findDistanceInABinaryTree: Lesson = {
  question: 1740,
  statement:
    "Given the `root` of a binary tree and two integers `p` and `q`, return the distance between the nodes with those values - the number of edges on the unique path between them. All node values are unique and both nodes exist in the tree.",
  example: {
    input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 0",
    output: "3",
    explanation: "The path is 5 → 3 → 1 → 0, which has 3 edges.",
  },
  tags: ["Tree", "Binary Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "paths-compare",
      name: "Root paths, then compare",
      tagline: "Walk down to each node remembering the route; the shared prefix is the way up, the rest is the way down.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def path_to(node, target, path):",
        "    if node is None: return None",
        "    path = path + [node.val]",
        "    if node.val == target: return path",
        "    return path_to(node.left, target, path) or path_to(node.right, target, path)",
        "pp = path_to(root, p, [])",
        "pq = path_to(root, q, [])",
        "i = 0",
        "while i < len(pp) and i < len(pq) and pp[i] == pq[i]:",
        "    i += 1",
        "return (len(pp) - i) + (len(pq) - i)",
      ],
      code: `def find_distance(root, p, q):
    def path_to(node, target, path):
        if not node:
            return None
        path = path + [node.val]
        if node.val == target:
            return path
        return (path_to(node.left, target, path)
                or path_to(node.right, target, path))

    pp = path_to(root, p, [])
    pq = path_to(root, q, [])
    i = 0
    while i < len(pp) and i < len(pq) and pp[i] == pq[i]:
        i += 1
    return (len(pp) - i) + (len(pq) - i)`,
      steps: [
        {
          title: "Distance via the root paths",
          body:
            "The only path between two nodes goes up from each one to their lowest common ancestor and back down. So the distance is: edges from p up to the LCA + edges from the LCA down to q.\n\nRecord the root-to-p path `pp` and the root-to-q path `pq`. Their **shared prefix** is exactly the route to the LCA - if it has length `i`, the answer is `(len(pp) - i) + (len(pq) - i)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "3 on top · 5 and 1 below it · 6, 2, 0, 8 one level deeper · 7, 4 under 2",
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "5" },
                { name: "q", value: "0" },
              ],
            },
          ],
        },
        {
          title: "DFS to p: 3 → 5",
          body:
            "`path_to` tries the left child first. At 3 the path is `[3]`; at 5 it becomes `[3, 5]` - and `5 == p`, so it returns immediately: `pp = [3, 5]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "5", op: "==", right: "5", result: "True", verdict: "match", verdictText: "return [3, 5]" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "path_to(5, 5)", args: "returns [5]", state: "returning" },
                { name: "path_to(3, 5)", args: "prepends 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "pp", value: "[3, 5]", state: "found" }] },
          ],
        },
        {
          title: "DFS to q: the left subtree fails",
          body:
            "For `q = 0` the search still enters the left subtree first (5, 6, 2, 7, 4) - none of those values is 0, so every call under it returns None.\n\nOnly when the left attempt comes back empty does `or` move on to the right child.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
              caption: "searched first - no 0 anywhere in this subtree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "path_to(5, 0)", args: "returns None", state: "returning" },
                { name: "path_to(3, 0)", args: "left failed → try right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right side reaches 0: [3, 1, 0]",
          body:
            "Down the right: 3 → 1 → 0. At 0 the target matches, so the call returns `[0]`, then 1 prepends itself and 3 prepends itself: `pq = [3, 1, 0]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "active" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "return [3, 1, 0]" },
            { kind: "vars", items: [{ name: "pq", value: "[3, 1, 0]", state: "found" }] },
          ],
        },
        {
          title: "Two paths side by side",
          body:
            "`pp = [3, 5]` and `pq = [3, 1, 0]`. Start at `i = 0` and advance while both paths agree - the agreeing part is the route to the LCA.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "pp", values: [3, 5], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "pq", values: [3, 1, 0], pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "3 == 3 → i = 1",
          body: "Index 0 agrees: both paths start at the root 3. Advance to `i = 1`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "pp", values: [3, 5], states: { 0: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "pq", values: [3, 1, 0], states: { 0: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "shared → i becomes 1" },
          ],
        },
        {
          title: "5 vs 1 → stop at i = 1",
          body: "Index 1 differs (`5 ≠ 1`), so the shared prefix ends. `i = 1`, and the LCA is `pp[0] = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "pp", values: [3, 5], states: { 0: "found", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "pq", values: [3, 1, 0], states: { 0: "found", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "5", op: "==", right: "1", result: "False", verdictText: "differ → stop" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Distance = 1 + 2 = 3",
          body:
            "Up from 5 to 3: `len(pp) - i = 2 - 1 = 1` edge. Down from 3 to 0: `len(pq) - i = 3 - 1 = 2` edges. Total `1 + 2 = 3`.\n\nEach DFS visits O(n) nodes and keeps a path of O(h) nodes: O(n) time, O(h) space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "(2 − 1)", op: "+", right: "(3 − 1)", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "5 → 3 → 1 → 0" },
          ],
        },
      ],
    },
    {
      id: "lca-depths",
      name: "LCA + depths",
      tagline: "Distance = depth(p) + depth(q) − 2 × depth(LCA). Record depths once, then find the lowest common ancestor.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "depth = {}                       # value -> depth from the root",
        "def walk(node, d):",
        "    if node is None: return",
        "    depth[node.val] = d",
        "    walk(node.left, d + 1)",
        "    walk(node.right, d + 1)",
        "walk(root, 0)",
        "def lca(node):",
        "    if node is None or node.val in (p, q): return node",
        "    left = lca(node.left)",
        "    right = lca(node.right)",
        "    if left and right: return node",
        "    return left or right",
        "common = lca(root)",
        "return depth[p] + depth[q] - 2 * depth[common.val]",
      ],
      code: `def find_distance(root, p, q):
    depth = {}
    def walk(node, d):
        if not node:
            return
        depth[node.val] = d
        walk(node.left, d + 1)
        walk(node.right, d + 1)
    walk(root, 0)
    def lca(node):
        if not node or node.val in (p, q):
            return node
        left = lca(node.left)
        right = lca(node.right)
        if left and right:
            return node
        return left or right
    common = lca(root)
    return depth[p] + depth[q] - 2 * depth[common.val]`,
      steps: [
        {
          title: "Depths make distance easy",
          body:
            "If `a` is the lowest common ancestor of p and q, the path p → a → q has length `depth(p) + depth(q) - 2·depth(a)`: climb from p, climb from q, but the climb to `a` was counted twice.\n\nSo the plan is: record every node's depth, find the LCA, plug in.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "5" },
                { name: "q", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Walk records all depths",
          body:
            "A preorder walk fills `depth`: the root is 0, its children 1, grandchildren 2, and 7 and 4 sit at depth 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "depth",
              entries: [
                { key: "3", value: "0" },
                { key: "5", value: "1", state: "found" },
                { key: "1", value: "1" },
                { key: "6", value: "2" },
                { key: "2", value: "2" },
                { key: "0", value: "2", state: "found" },
                { key: "8", value: "2" },
                { key: "7", value: "3" },
                { key: "4", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: "height", value: "3" }] },
          ],
        },
        {
          title: "LCA: 3 is neither 5 nor 0",
          body:
            "`lca` returns a node when it is p or q, otherwise it combines both children's results. At 3: `3 ∈ {5, 0}` is false, so recurse into both sides.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "3", op: "∈", right: "{5, 0}", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lca(3)", args: "recurse both children", state: "active" }],
            },
          ],
        },
        {
          title: "Left side finds 5",
          body:
            "The left call reaches 5: `5 ∈ {5, 0}` is true, so it returns 5 without exploring 5's children.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(5)", args: "returns 5", state: "returning" },
                { name: "lca(3)", args: "left = 5", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Right side: 1 returns 0",
          body:
            "Inside the right subtree, 1 is not a target. Its left call finds 0 and its right call finds nothing, so `left or right` returns the only non-None result: 0.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(1)", args: "left 0, right None → 0", state: "returning" },
                { name: "lca(3)", args: "right = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Both sides non-None → LCA is 3",
          body:
            "Back at 3: `left = 5` and `right = 0`, both truthy - the two targets lie in different subtrees, so 3 is the lowest common ancestor.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "0" },
                { name: "both truthy", value: "True", state: "found" },
                { name: "common", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "depth 1 + 2 − 2·0 = 3",
          body:
            "`depth[5] = 1`, `depth[0] = 2`, `depth[3] = 0` → `1 + 2 - 0 = 3`.\n\nOne walk plus one LCA search: O(n) time, O(h) space.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "1 + 2", op: "−", right: "2 × 0", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "depth(p) + depth(q) − 2·depth(LCA)" },
          ],
        },
      ],
    },
    {
      id: "one-pass-dfs",
      name: "One-pass DFS",
      tagline: "Each call reports the distance down to the nearest found target; when both sides report, the current node is the junction.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "answer = [-1]",
        "def dfs(node):                  # distance down to nearest target, or -1",
        "    if node is None: return -1",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    if left != -1 and right != -1:",
        "        answer[0] = left + right + 2",
        "        return -1",
        "    if node.val in (p, q):",
        "        if left == -1 and right == -1:",
        "            return 0",
        "        answer[0] = max(left, right) + 1",
        "        return -1",
        "    if left != -1 or right != -1:",
        "        return max(left, right) + 1",
        "    return -1",
        "dfs(root)",
        "return answer[0]",
      ],
      code: `def find_distance(root, p, q):
    answer = [-1]
    def dfs(node):
        if not node:
            return -1
        left = dfs(node.left)
        right = dfs(node.right)
        if left != -1 and right != -1:
            answer[0] = left + right + 2
            return -1
        if node.val in (p, q):
            if left == -1 and right == -1:
                return 0
            answer[0] = max(left, right) + 1
            return -1
        if left != -1 or right != -1:
            return max(left, right) + 1
        return -1
    dfs(root)
    return answer[0]`,
      steps: [
        {
          title: "One DFS, distances upward",
          body:
            "`dfs(node)` returns the distance from `node` down to the nearest of p/q in its subtree, or -1 if there is none. A node that is itself p or q has distance 0.\n\nWhen a node gets **two** non-negative reports, p and q are in different subtrees: the path between them passes through this node, and its length is `left + right + 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "p = 5, q = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Empty children return -1",
          body:
            "Leaves like 6, 7 and 4 have no children: `dfs(None)` returns -1 for both sides, and since they are not targets either, they return -1 too.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "no children → -1", state: "returning" },
                { name: "dfs(5)", args: "left = -1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 has no target below → -1",
          body:
            "Node 2 sees `left = -1` (from 7) and `right = -1` (from 4). It is not p or q and nothing was found, so it reports -1 as well.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns -1", state: "returning" },
                { name: "dfs(5)", args: "right = -1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "-1" },
                { name: "right", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "5 is p, nothing below → 0",
          body:
            "At 5 both children report -1, but `5 ∈ {5, 0}` - it is a target - so it returns 0: the distance from 5 to itself.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "5", op: "∈", right: "{5, 0}", result: "True", verdict: "match", verdictText: "return 0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "returns 0", state: "returning" },
                { name: "dfs(3)", args: "left = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "0 is q → also 0",
          body:
            "In the right subtree the target 0 returns 0 immediately; its sibling 8 reports -1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0)", args: "returns 0", state: "returning" },
                { name: "dfs(1)", args: "left = 0, right = -1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 passes the single result up: 1",
          body:
            "Node 1 is not a target, but one side found something. It reports `max(left, right) + 1 = 0 + 1 = 1` - the distance from 1 down to 0.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "max(0, −1)", op: "+", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returns 1", state: "returning" },
                { name: "dfs(3)", args: "right = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 gets both sides → answer 3",
          body:
            "At the root `left = 0` and `right = 1`, both non-negative - 3 is the junction where the p-path and the q-path meet. `answer = 0 + 1 + 2 = 3`.\n\nThe `+ 2` counts the two edges from 3 down to each side's nearest target.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "left + right + 2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "sets answer = 3", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "answer", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return answer[0] = 3",
          body:
            "The answer was written into the one-element list from inside the recursion, so `dfs` can return it after the traversal.\n\nEach node is visited once: O(n) time, O(h) space.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
  ],
};
