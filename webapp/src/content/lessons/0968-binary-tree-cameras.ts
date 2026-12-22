import type { Lesson } from "../../lib/types";

export const binaryTreeCameras: Lesson = {
  question: 968,
  statement:
    "You are given the `root` of a binary tree. A camera placed on a node watches that node, its parent and its immediate children. Return the minimum number of cameras needed so that every node of the tree is watched.",
  example: {
    input: "root = [0,0,null,0,0]",
    output: "1",
    explanation:
      "The tree is r (root) with one left child A; A has children B and C. A single camera on A watches A, r, B and C.",
  },
  tags: ["Tree", "Depth-First Search", "Dynamic Programming", "Greedy"],
  approaches: [
    {
      id: "brute-subsets",
      name: "Brute force subsets",
      tagline: "Try every set of nodes as camera locations, smallest sets first, and take the first one that watches the whole tree.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "nodes = level_order(root)          # index i -> node",
        "adj = neighbours of every node",
        "for k in 0..n:                     # fewest cameras first",
        "    for cam in combinations(range(n), k):",
        "        covered = set(cam)         # a camera covers itself",
        "        for i in cam: covered |= adj[i]",
        "        if len(covered) == n: return k",
      ],
      code: `from itertools import combinations

def min_camera_cover(root):
    nodes = level_order(root)          # index -> node
    n = len(nodes)
    adj = [[] for _ in range(n)]
    for i, node in enumerate(nodes):
        for child in (node.left, node.right):
            if child:
                j = nodes.index(child)
                adj[i].append(j)
                adj[j].append(i)
    for k in range(n + 1):              # fewest cameras first
        for cam in combinations(range(n), k):
            covered = set(cam)         # a camera covers itself
            for i in cam:
                covered.update(adj[i])
            if len(covered) == n:
                return k`,
      steps: [
        {
          title: "Four nodes, four indexes",
          body:
            "The example tree has 4 nodes: **r** the root, **A** its only child (left), and **B**, **C** - A's children. In level order that is `[r, A, ∅, B, C]`, the same shape as `[0,0,null,0,0]` (∅ = missing child).\n\nThe brute force treats every subset of nodes as a camera placement, so number them first: `r = 0, A = 1, B = 2, C = 3`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "active" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "active" },
                { label: "C", parent: 1, side: "R", state: "active" },
              ],
              caption: "node ids: r = 0 · A = 1 · B = 2 · C = 3",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Who can a camera see?",
          body:
            "A camera watches its own node, its parent and its immediate children. As adjacency lists: `r` sees `A`; `A` sees `r`, `B` and `C`; `B` and `C` see only `A`.\n\nThis tiny table is the entire coverage logic - a placement is valid when the union of these lists (plus the cameras themselves) is all 4 nodes.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "muted" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "r", value: "A" },
                { key: "A", value: "r · B · C" },
                { key: "B", value: "A" },
                { key: "C", value: "A" },
              ],
            },
          ],
        },
        {
          title: "k = 0: no cameras",
          body:
            "Smallest camera count first: `cam = {}`. The covered set starts as the cameras themselves - empty - so 0 of the 4 nodes are watched.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "muted" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
            },
            { kind: "hash", label: "covered", entries: [], emptyHint: "nothing covered yet" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "covered", value: "0 of 4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "0 < 4 → reject k = 0",
          body:
            "`len(covered)` is 0, not 4, so no cameras at all cannot work. The outer loop moves on to `k = 1`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "coverage check",
              left: "0",
              op: "<",
              right: "4",
              result: "True",
              verdict: "too-small",
              verdictText: "not all nodes watched → next k",
            },
          ],
        },
        {
          title: "k = 1: camera at r",
          body:
            "The first one-camera subset is `{r}`. A camera on r covers r itself plus its only neighbour A - 2 nodes. B and C stay dark.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "active" },
                { label: "A", parent: 0, side: "L", state: "found" },
                { label: "B", parent: 1, side: "L", state: "muted" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
              pointers: [{ name: "cam", node: 0 }],
            },
            {
              kind: "hash",
              label: "covered",
              entries: [
                { key: "r", value: "✓", state: "found" },
                { key: "A", value: "✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "covered", value: "2 of 4" }] },
          ],
        },
        {
          title: "2 < 4 → try the next subset",
          body:
            "B and C are still unwatched, so `{r}` is rejected. `combinations` hands over the next single-camera subset, `{A}`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "coverage check",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "too-small",
              verdictText: "still 2 nodes dark",
            },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "visited" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "muted" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
              pointers: [{ name: "next cam", node: 1 }],
            },
          ],
        },
        {
          title: "Camera at A covers everything",
          body:
            "A's neighbourhood is r, B and C - and a camera also covers A itself: `{A, r, B, C}`, all 4 nodes.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "found" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "found" },
                { label: "C", parent: 1, side: "R", state: "found" },
              ],
              pointers: [{ name: "cam", node: 1 }],
            },
            {
              kind: "hash",
              label: "covered",
              entries: [
                { key: "A", value: "✓", state: "found" },
                { key: "r", value: "✓", state: "found" },
                { key: "B", value: "✓", state: "found" },
                { key: "C", value: "✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "covered", value: "4 of 4", state: "found" }] },
          ],
        },
        {
          title: "4 == 4 → return 1",
          body:
            "The first `k` that covers the tree is 1, and `k = 0` already failed - so 1 camera is minimal.\n\nBrute force is correct but tries up to 2ⁿ subsets. For a tree with 1000 nodes that is hopeless - which is why the next approaches think instead of enumerate.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "camera on A watches all 4 nodes" },
          ],
        },
      ],
    },
    {
      id: "tree-dp",
      name: "Tree DP (three states)",
      tagline: "For each node compute the cheapest subtree under three assumptions: camera here, covered, or left uncovered for the parent.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dp(node):                    # returns (cam, cov, unc)",
        "    if node is None: return (∞, 0, ∞)",
        "    left, right = dp(left child), dp(right child)",
        "    cam = 1 + min(left) + min(right)",
        "    cov = min(left.cam + min(right.cam, right.cov),",
        "              right.cam + min(left.cam, left.cov))",
        "    unc = min(left.cam, left.cov) + min(right.cam, right.cov)",
        "    return (cam, cov, unc)",
        "return min(dp(root).cam, dp(root).cov)",
      ],
      code: `def min_camera_cover(root):
    INF = float("inf")
    def dp(node):                      # (with camera, covered, uncovered)
        if node is None:
            return (INF, 0, INF)
        left = dp(node.left)
        right = dp(node.right)
        cam = 1 + min(left) + min(right)
        cov = min(left[0] + min(right[0], right[1]),
                  right[0] + min(left[0], left[1]))
        unc = min(left[0], left[1]) + min(right[0], right[1])
        return (cam, cov, unc)
    cam, cov, _ = dp(root)
    return min(cam, cov)`,
      steps: [
        {
          title: "Three numbers per node",
          body:
            "For every node compute the cheapest subtree in three situations: **cam** = a camera sits on the node, **cov** = the node is watched but has no camera, **unc** = the node is not watched and its parent must handle it.\n\nA node with a camera watches its children, so child states mix freely. A node without one needs a child camera to be covered. That difference is the whole DP.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "active" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "active" },
                { label: "C", parent: 1, side: "R", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "·", "·", "·"],
                ["C", "·", "·", "·"],
                ["A", "·", "·", "·"],
                ["r", "·", "·", "·"],
              ],
              caption: "bottom-up order: leaves first, root last",
            },
          ],
        },
        {
          title: "A missing child: (∞, 0, ∞)",
          body:
            "Before real nodes, settle what `None` contributes: `(∞, 0, ∞)`. It cannot hold a camera (∞), it is trivially covered at no cost (0), and it can never be left uncovered (∞) - there is nothing there to watch.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r" },
                { label: "A", parent: 0, side: "L", state: "visited" },
                { label: "B", parent: 1, side: "L" },
                { label: "C", parent: 1, side: "R" },
              ],
              caption: "∅ = r's missing right child",
            },
            { kind: "vars", items: [{ name: "dp(None)", value: "(∞, 0, ∞)", state: "active" }] },
          ],
        },
        {
          title: "Leaves B and C: cam = 1 + 0 + 0",
          body:
            "A leaf has two `None` children, and `min(∞, 0, ∞) = 0`. So `cam = 1 + 0 + 0 = 1`: one camera on the leaf. `cov = ∞` - no child could ever watch it. `unc = 0` - if the parent places a camera the leaf is fine, so nothing is needed inside.\n\nC is identical.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "cam = 1 + min(left) + min(right)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "·", "·", "·"],
                ["r", "·", "·", "·"],
              ],
              states: {
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
              caption: "leaf: camera 1 · covered impossible · uncovered free",
            },
          ],
        },
        {
          title: "A with camera: 1 + min(B) + min(C)",
          body:
            "Now A. `min(B) = 0` (B's uncovered state - A's camera will watch B) and `min(C) = 0` as well. So `cam = 1 + 0 + 0 = 1`: one camera on A handles A's whole subtree.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "cam = 1 + min(B) + min(C)",
              left: "1",
              op: "+",
              right: "0 + 0",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "1", "·", "·"],
                ["r", "·", "·", "·"],
              ],
              states: { "3,1": "found", "1,3": "active", "2,3": "active" },
            },
          ],
        },
        {
          title: "A covered, no camera: a child must hold it",
          body:
            "If A has no camera but must be covered, at least one child has a camera. B costs 1 as a camera and C may then be anything but uncovered: `min(C.cam, C.cov) = min(1, ∞) = 1`. Total `1 + 1 = 2`.\n\nThe symmetric choice (camera on C) costs the same.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "cov = B.cam + min(C.cam, C.cov)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "1", "2", "·"],
                ["r", "·", "·", "·"],
              ],
              states: { "3,2": "found", "1,1": "active", "2,1": "active" },
            },
          ],
        },
        {
          title: "A uncovered: children must be at least covered",
          body:
            "If A is left uncovered, its parent will watch it - so each child only has to be covered or carry a camera, never uncovered: `min(B.cam, B.cov) + min(C.cam, C.cov) = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "unc = min(B.cam, B.cov) + min(C.cam, C.cov)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "1", "2", "2"],
                ["r", "·", "·", "·"],
              ],
              states: { "3,3": "found" },
            },
          ],
        },
        {
          title: "Root r with camera: 1 + min(A) + 0",
          body:
            "At the root, the missing right child contributes `min(∞, 0, ∞) = 0`, and `min(A) = 1` (A's own camera). So `cam = 1 + 1 + 0 = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "cam = 1 + min(A) + min(∅)",
              left: "1 + 1",
              op: "+",
              right: "0",
              result: "2",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "1", "2", "2"],
                ["r", "2", "·", "·"],
              ],
              states: { "4,1": "found", "3,1": "active" },
            },
          ],
        },
        {
          title: "Root r covered: min(1 + 0, ...) = 1",
          body:
            "Without a camera on r, a child must hold it - but A already can: `A.cam + min(∅.cam, ∅.cov) = 1 + 0 = 1`. The other term is ∞ because `∅` cannot hold a camera.\n\nThis is the magic number: one camera at A covers the entire tree.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "cov = A.cam + min(∅.cam, ∅.cov)",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
            },
            {
              kind: "matrix",
              label: "dp[node] = (cam, cov, unc)",
              rows: [
                ["node", "cam", "cov", "unc"],
                ["B", "1", "∞", "0"],
                ["C", "1", "∞", "0"],
                ["A", "1", "2", "2"],
                ["r", "2", "1", "·"],
              ],
              states: { "4,2": "found", "3,1": "active" },
            },
          ],
        },
        {
          title: "Answer: min(2, 1) = 1",
          body:
            "The root has no parent, so it must be either a camera or covered: `min(cam, cov) = min(2, 1) = 1`.\n\nEvery node was visited once and combined its children's three numbers - O(n) time, O(h) stack space.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-dfs",
      name: "Greedy states DFS",
      tagline: "Post-order: each call returns whether its subtree is covered, needs a camera, or is still uncovered - and leaves get cameras at their parent.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "UNCOVERED, COVERED, CAMERA = 0, 1, 2",
        "count = 0",
        "def dfs(node):",
        "    if node is None: return COVERED",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    if left == UNCOVERED or right == UNCOVERED:",
        "        count += 1",
        "        return CAMERA",
        "    if left == CAMERA or right == CAMERA:",
        "        return COVERED",
        "    return UNCOVERED",
        "if dfs(root) == UNCOVERED: count += 1",
        "return count",
      ],
      code: `def min_camera_cover(root):
    UNCOVERED, COVERED, CAMERA = 0, 1, 2
    count = 0

    def dfs(node):
        nonlocal count
        if not node:
            return COVERED
        left = dfs(node.left)
        right = dfs(node.right)
        if left == UNCOVERED or right == UNCOVERED:
            count += 1
            return CAMERA
        if left == CAMERA or right == CAMERA:
            return COVERED
        return UNCOVERED

    if dfs(root) == UNCOVERED:
        count += 1
    return count`,
      steps: [
        {
          title: "Three states, one post-order walk",
          body:
            "Each call reports one of three things about its subtree: **UNCOVERED** (0) - nobody here watches this node, a parent must; **COVERED** (1) - it is watched; **CAMERA** (2) - it holds a camera.\n\nThe key greedy move: if a node has an uncovered child, the cheapest place for a camera is the node itself - one camera watches the child, the node and the other child at once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "active" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "active" },
                { label: "C", parent: 1, side: "R", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(r)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "states", value: "0 unc · 1 cov · 2 cam" },
              ],
            },
          ],
        },
        {
          title: "dfs(B): both children are None",
          body:
            "Depth first: the first real node reached is B. Its two children are `None`, and the base case returns `COVERED` for each - a missing child is never a problem.\n\nSo at B: `left = COVERED`, `right = COVERED`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "active" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
              pointers: [{ name: "dfs", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(B)", args: "leaf", state: "active" },
                { name: "dfs(A)", state: "waiting" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "COVERED (1)" },
                { name: "right", value: "COVERED (1)" },
              ],
            },
          ],
        },
        {
          title: "B decides: no camera below → UNCOVERED",
          body:
            "Neither child is UNCOVERED, so no camera is placed here. Neither is a CAMERA, so nothing watches B either - it returns **UNCOVERED** and asks its parent for help.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(B)", args: "returns UNCOVERED", state: "returning" },
                { name: "dfs(A)", state: "waiting" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "B →", value: "UNCOVERED (0)", state: "active" }] },
          ],
        },
        {
          title: "dfs(C): the same two base cases",
          body:
            "Back in A, the next call is C - another leaf. Again both children are `None` and return `COVERED`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "active" },
              ],
              pointers: [{ name: "dfs", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(C)", args: "leaf", state: "active" },
                { name: "dfs(A)", state: "waiting" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "COVERED (1)" },
                { name: "right", value: "COVERED (1)" },
              ],
            },
          ],
        },
        {
          title: "C also returns UNCOVERED",
          body:
            "Same rule as B: no uncovered child, no camera below - so C returns **UNCOVERED** too. A now knows both of its children are asking for coverage.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "muted" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(C)", args: "returns UNCOVERED", state: "returning" },
                { name: "dfs(A)", state: "waiting" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "C →", value: "UNCOVERED (0)", state: "active" }] },
          ],
        },
        {
          title: "A sees two UNCOVERED children",
          body:
            "Inside A: `left = UNCOVERED (0)` from B and `right = UNCOVERED (0)` from C. The first condition tests `left == UNCOVERED or right == UNCOVERED` - the left side alone is already True.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "active" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "visited" },
              ],
              pointers: [{ name: "dfs", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(A)", state: "active" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "UNCOVERED (0)", state: "active" },
                { name: "right", value: "UNCOVERED (0)" },
                { name: "left == 0?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place a camera on A: count = 1",
          body:
            "The branch fires: `count += 1` and A returns **CAMERA**. That one camera watches B, C and A itself - and it reaches up to r as well. This is why the greedy is optimal: a camera here is strictly better than one on B or C.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "muted" },
                { label: "A", parent: 0, side: "L", state: "found" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "visited" },
              ],
              pointers: [{ name: "camera", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(A)", args: "returns CAMERA", state: "returning" },
                { name: "dfs(r)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "found" },
                { name: "A →", value: "CAMERA (2)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root r: left is CAMERA",
          body:
            "r receives `left = CAMERA (2)` and `right = COVERED (1)` from the missing child. Nothing is UNCOVERED, but the second condition `left == CAMERA` is True.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "active" },
                { label: "A", parent: 0, side: "L", state: "found" },
                { label: "B", parent: 1, side: "L", state: "visited" },
                { label: "C", parent: 1, side: "R", state: "visited" },
              ],
              pointers: [{ name: "dfs", node: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(r)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "CAMERA (2)", state: "active" },
                { name: "right", value: "COVERED (1)" },
                { name: "left == 2?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r returns COVERED - no camera needed",
          body:
            "A child camera watches r, so r reports **COVERED** without spending anything.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "r", state: "found" },
                { label: "A", parent: 0, side: "L", state: "found" },
                { label: "B", parent: 1, side: "L", state: "found" },
                { label: "C", parent: 1, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(r)", args: "returns COVERED", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "r →", value: "COVERED (1)", state: "active" }] },
          ],
        },
        {
          title: "Root is covered → answer 1",
          body:
            "The last check is `if dfs(root) == UNCOVERED` - it is COVERED, so no extra camera is added. Total `count = 1`.\n\nThe whole tree was walked once: O(n) time, O(h) stack space.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "one camera on A · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
