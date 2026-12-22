import type { Lesson } from "../../lib/types";

export const validSequenceFromRootToLeaves: Lesson = {
  question: 1430,
  statement:
    "Given a binary tree whose nodes hold digits and an array `arr`, return `true` if `arr` is a valid sequence: the values on some path from the root down to a **leaf** must match `arr` exactly, in order. A path that matches but stops before a leaf is not valid.",
  example: {
    input: "root = [0, 1, 0, 0, 1, 0, null, null, 1, 0, 0], arr = [0, 1, 0, 1]",
    output: "true",
    explanation:
      "The path 0 → 1 → 0 → 1 ends at a leaf. Other valid sequences are 0 → 1 → 1 → 0 and 0 → 0 → 0.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-paths",
      name: "Collect every path",
      tagline: "Enumerate all root-to-leaf paths first, then check whether arr is one of them.",
      time: "O(n · h)",
      space: "O(n · h)",
      pseudocode: [
        "def isValidSequence(root, arr):",
        "    paths = []",
        "    def collect(node, path):",
        "        if node is None:",
        "            return",
        "        path = path + [node.val]",
        "        if node.left is None and node.right is None:",
        "            paths.append(path)",
        "            return",
        "        collect(node.left, path)",
        "        collect(node.right, path)",
        "    collect(root, [])",
        "    return arr in paths",
      ],
      code: `def isValidSequence(root, arr):
    paths = []
    def collect(node, path):
        if node is None:
            return
        path = path + [node.val]
        if node.left is None and node.right is None:
            paths.append(path)
            return
        collect(node.left, path)
        collect(node.right, path)
    collect(root, [])
    return arr in paths`,
      steps: [
        {
          title: "Plan: list every root-to-leaf path",
          body:
            "`arr` is only valid if it equals the values on some root-to-leaf path, so the literal plan is: enumerate **all** paths, then check membership.\n\nThe tree is stored level by level: index 0 is the root, and index i has children 2i+1 and 2i+2. Start `collect(root, [])`.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right) · dot = missing node",
            },
            { kind: "vars", items: [{ name: "path", value: "[]" }, { name: "paths", value: "[]" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect(0, [])", args: "path = []", state: "active" }],
            },
          ],
        },
        {
          title: "Descend left: path [0] → [0, 1]",
          body:
            "At the root the path grows to `[0]`, and since 0 is not a leaf the walk recurses into its left child 1: `path = [0, 1]`. Still not a leaf, so it goes left again to the 0 at index 3.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "visited", 1: "visited", 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "array", label: "path so far", values: [0, 1] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect(0 @ index 3, [0, 1])", state: "active" },
                { name: "collect(1, [0])", state: "waiting" },
                { name: "collect(0, [])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First leaf: 0 → 1 → 0 → 1",
          body:
            "From index 3 the only child is the 1 at index 8 (the left child is missing). `path = [0, 1, 0, 1]` and this node has no children - a leaf. The path is recorded.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "visited", 1: "visited", 3: "visited", 8: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "matrix",
              label: "paths",
              rows: [[0, 1, 0, 1]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found" },
              caption: "one row per recorded root-to-leaf path",
            },
          ],
        },
        {
          title: "Backtrack: record [0, 1, 1, 0]",
          body:
            "Back at index 1, the walk tries the right child 1 at index 4, then its two children 0 and 0. Both are leaves, so the same path `[0, 1, 1, 0]` is appended twice.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 1: "visited", 4: "visited", 9: "found", 10: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "matrix",
              label: "paths",
              rows: [
                [0, 1, 0, 1],
                [0, 1, 1, 0],
                [0, 1, 1, 0],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
              },
              caption: "two different leaves, same value sequence",
            },
          ],
        },
        {
          title: "Right subtree: record [0, 0, 0]",
          body:
            "The root's right child 0 at index 2 goes left to the leaf 0 at index 5: path `[0, 0, 0]` is appended. All four root-to-leaf paths are now collected.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 2: "visited", 5: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "matrix",
              label: "paths",
              rows: [
                [0, 1, 0, 1],
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
              },
            },
          ],
        },
        {
          title: "Is arr one of the rows?",
          body:
            "Now compare `arr = [0, 1, 0, 1]` with each collected path. Row 0 matches element by element; the other rows differ at some position.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "matrix",
              label: "paths",
              rows: [
                [0, 1, 0, 1],
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "0,3": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "compare",
                "1,3": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "compare",
                "2,3": "muted",
                "3,0": "muted",
                "3,1": "compare",
                "3,2": "muted",
              },
              caption: "row 0 equals arr · row 1 differs at index 2 · row 3 is shorter",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`arr in paths` is true, so return True.\n\nThis approach does the full walk regardless of `arr` - it even records paths that could never match - and stores every path. That is O(n·h) time and space in the worst case.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "arr matches the path 0 → 1 → 0 → 1" },
          ],
        },
      ],
    },
    {
      id: "bfs-frontier",
      name: "Level-by-level frontier",
      tagline: "Walk arr one level at a time, keeping only the nodes whose path matches so far.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "def isValidSequence(root, arr):",
        "    if root is None or root.val != arr[0]:",
        "        return False",
        "    level = [root]",
        "    for i in 1..len(arr)-1:",
        "        children = all children of nodes in level",
        "        level = [n for n in children if n.val == arr[i]]",
        "        if not level:",
        "            return False",
        "    return any(n is a leaf for n in level)",
      ],
      code: `def isValidSequence(root, arr):
    if not root or root.val != arr[0]:
        return False
    level = [root]
    for i in range(1, len(arr)):
        children = []
        for node in level:
            children += [c for c in (node.left, node.right) if c]
        level = [n for n in children if n.val == arr[i]]
        if not level:
            return False
    return any(not n.left and not n.right for n in level)`,
      steps: [
        {
          title: "Root 0 matches arr[0]",
          body:
            "The first check is a gate: a missing root or a root value different from `arr[0]` means no sequence can start. Here `0 == 0`, so the frontier starts as `level = [root]`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "level", value: "[root]" }] },
          ],
        },
        {
          title: "i = 1: gather children of root",
          body:
            "Expand every node of the current frontier into its children: root 0 gives `[1, 0]` - left child 1 at index 1, right child 0 at index 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "visited", 1: "active", 2: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "children", values: [1, 0] },
          ],
        },
        {
          title: "i = 1: keep only value 1",
          body:
            "Filter the children by `arr[1] = 1`: the 1 survives, the 0 at index 2 is dropped along with its whole subtree. The frontier is `[1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 1: "found", 2: "out" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "array", label: "level", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "i = 2: children of 1",
          body: "Expand the frontier: node 1 has children 0 (index 3) and 1 (index 4).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 1: "visited", 3: "active", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "array", label: "children", values: [0, 1] },
          ],
        },
        {
          title: "i = 2: keep only value 0",
          body:
            "`arr[2] = 0`, so only the 0 at index 3 survives. Node 4 and everything under it is pruned.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 3: "found", 4: "out" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 1: "visited", 2: "found" },
            },
            { kind: "array", label: "level", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "i = 3: children of 0 @ index 3",
          body:
            "Index 3's left child is missing; its right child is 1 at index 8. So `children = [1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 3: "visited", 8: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "array", label: "children", values: [1] },
          ],
        },
        {
          title: "i = 3: keep only value 1",
          body:
            "`arr[3] = 1` matches, so `level = [1]` - the node at index 8. `arr` is now fully consumed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 8: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 0, 1],
              states: { 2: "visited", 3: "found" },
            },
            { kind: "array", label: "level", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Is 1 @ index 8 a leaf? → True",
          body:
            "After the loop the only thing left to verify is the ending: the matched node must be a **leaf**. Index 8 has no children, so the answer is True.\n\nHad it had a child, the path would have matched `arr` but stopped early - not valid.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 8: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "arr = [0, 1, 0, 1] ends on the leaf 1" },
          ],
        },
      ],
    },
    {
      id: "dfs-prune",
      name: "DFS with pruning",
      tagline: "Match arr as you descend; abandon a branch the moment its value differs or arr runs out before a leaf.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def isValidSequence(root, arr):",
        "    def dfs(node, i):",
        "        if node is None or i == len(arr) or node.val != arr[i]:",
        "            return False",
        "        if i == len(arr) - 1:",
        "            return node.left is None and node.right is None",
        "        return dfs(node.left, i + 1) or dfs(node.right, i + 1)",
        "    return dfs(root, 0)",
      ],
      code: `def isValidSequence(root, arr):
    def dfs(node, i):
        if node is None or i == len(arr) or node.val != arr[i]:
            return False
        if i == len(arr) - 1:
            return node.left is None and node.right is None
        return dfs(node.left, i + 1) or dfs(node.right, i + 1)
    return dfs(root, 0)`,
      steps: [
        {
          title: "Call dfs(root, 0)",
          body:
            "The helper receives a node and the index `i` it must match next. It never explores blindly: a branch dies as soon as it disagrees with `arr`.\n\nStart with the root and `i = 0`; `arr = [0, 1, 0, 1]`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "array", label: "arr", values: [0, 1, 0, 1], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, i=0)", args: "want arr[0] = 0", state: "active" }],
            },
          ],
        },
        {
          title: "0 == arr[0] → keep going",
          body:
            "The guard checks three things at once: node exists, `i` is in range, and `node.val == arr[i]`. Compute the value check: `0 == 0` → True.\n\nSince `i = 0` is not the last index, the call will recurse.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "node.val == arr[i]", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "i = 0 is not the last index" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, i=0)", args: "guard passed", state: "active" }],
            },
          ],
        },
        {
          title: "Descend left: dfs(1, 1)",
          body:
            "`dfs(node.left, i + 1)` becomes the active call; the root call waits for its result.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 0: "visited", 1: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "array", label: "arr", values: [0, 1, 0, 1], states: { 0: "visited", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, i=1)", state: "active" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 == arr[1] → keep going",
          body: "Guard: `1 == 1` → True, and `i = 1` is not the last index.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "node.val == arr[i]", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "i = 1 is not the last index" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, i=1)", args: "guard passed", state: "active" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend left: dfs(0, 2)",
          body: "Go left again, to the 0 at index 3. `i` becomes 2.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 1: "visited", 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "array", label: "arr", values: [0, 1, 0, 1], states: { 1: "visited", 2: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0 @ index 3, i=2)", state: "active" },
                { name: "dfs(1, i=1)", state: "waiting" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "0 == arr[2] → keep going",
          body: "`0 == 0` → True; `i = 2` is still not the last index.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "node.val == arr[i]", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "i = 2 is not the last index" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0 @ index 3, i=2)", args: "guard passed", state: "active" },
                { name: "dfs(1, i=1)", state: "waiting" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left child is None → False",
          body:
            "The call tries `dfs(node.left, 3)` first, but index 3 has no left child: the guard `node is None` fires and returns False. The `or` then moves on to the right child.\n\nNothing below a mismatching branch is ever visited - that is the pruning.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 3: "active", 8: "compare" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left child", value: "None → False", state: "muted" },
                { name: "next", value: "try the right child" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0 @ index 3, i=2)", args: "left failed, trying right", state: "active" },
                { name: "dfs(1, i=1)", state: "waiting" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right: dfs(1, 3)",
          body:
            "The right child of index 3 is the 1 at index 8. `i` becomes 3 - the last index.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 3: "visited", 8: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "array", label: "arr", values: [0, 1, 0, 1], states: { 2: "visited", 3: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1 @ index 8, i=3)", state: "active" },
                { name: "dfs(0 @ index 3, i=2)", state: "waiting" },
                { name: "dfs(1, i=1)", state: "waiting" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 == arr[3] and i is last → leaf check",
          body:
            "Guard passes: `1 == 1`. Now `i == len(arr) - 1`, so this is the deciding line: the node must be a leaf. Index 8 has no children → True.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "node.val == arr[i]", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "last index - now require a leaf" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [0, 1, 0, 0, 1, 0, "·", "·", 1, 0, 0],
              states: { 8: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 3, to: 8 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "index 8 has no children - it is a leaf",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1 @ index 8, i=3)", args: "leaf → returns True", state: "returning" },
                { name: "dfs(0 @ index 3, i=2)", state: "waiting" },
                { name: "dfs(1, i=1)", state: "waiting" },
                { name: "dfs(0, i=0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "That True travels back up through every `or` - each waiting call returns True immediately, so no other branch is explored.\n\nTime is O(n) in the worst case but usually far less thanks to pruning; space is O(len(arr)) recursion depth.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "matched 0 → 1 → 0 → 1 and ended on a leaf" },
          ],
        },
      ],
    },
  ],
};
