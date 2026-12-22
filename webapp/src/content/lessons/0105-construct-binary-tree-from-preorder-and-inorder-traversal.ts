import type { Lesson } from "../../lib/types";

export const constructTree: Lesson = {
  question: 105,
  statement:
    "Given two integer arrays `preorder` and `inorder` of a binary tree, construct and return the tree. `preorder` lists each node before its subtrees; `inorder` lists the left subtree, the node, then the right subtree. All values are unique.",
  example: {
    input: "preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]",
    output: "[3, 9, 20, null, null, 15, 7]",
    explanation: "preorder starts with the root 3; inorder splits into [9] | 3 | [15, 20, 7].",
  },
  tags: ["Array", "Hash Table", "Divide and Conquer", "Tree", "Binary Tree"],
  approaches: [
    {
      id: "slice-and-recurse",
      name: "Slice and recurse",
      tagline: "The root is preorder[0]; find it in inorder, slice both arrays, and recurse.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "if not preorder: return None",
        "root_val = preorder[0]              # preorder visits the root first",
        "mid = inorder.index(root_val)       # inorder tells where it splits",
        "left  = build(preorder[1:mid+1], inorder[:mid])",
        "right = build(preorder[mid+1:], inorder[mid+1:])",
        "return TreeNode(root_val, left, right)",
      ],
      code: `def build_tree(preorder, inorder):
    if not preorder:
        return None
    root_val = preorder[0]
    root = TreeNode(root_val)
    mid = inorder.index(root_val)
    root.left = build_tree(preorder[1:mid + 1], inorder[:mid])
    root.right = build_tree(preorder[mid + 1:], inorder[mid + 1:])
    return root`,
      steps: [
        {
          title: "Preorder's first value is the root",
          body:
            "`preorder` visits a node before its subtrees, so `preorder[0]` must be the root. `inorder` visits the left subtree, then the root, then the right subtree - so once the root is found there, everything to its left belongs to the left subtree and everything to its right to the right subtree.\n\nFor `preorder = [3, 9, 20, 15, 7]` and `inorder = [9, 3, 15, 20, 7]`, the root is `3`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              caption: "where does the root 3 sit in here?",
            },
            { kind: "vars", items: [{ name: "root_val", value: "3" }] },
          ],
        },
        {
          title: "Find 3 in inorder → mid = 1",
          body:
            "Scan `inorder` for `3`: it sits at index `1`. That single index splits the problem - left subtree size `1 - 0 = 1`, right subtree size `5 - 1 - 1 = 3`.\n\nThe counts must agree in both orders, so they also tell us how to slice `preorder`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "active", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "1", state: "found" },
                { name: "left size", value: "1" },
                { name: "right size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Slice both arrays at mid",
          body:
            "The left call gets `preorder[1:2] = [9]` with `inorder[:1] = [9]` - one node each. The right call gets `preorder[2:] = [20, 15, 7]` with `inorder[2:] = [15, 20, 7]` - three nodes each.\n\nSlicing allocates new lists at every level: that is where the quadratic cost comes from.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "found", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              caption: "root | left call | right call",
            },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "active", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "left pre / in", value: "[9] / [9]", state: "new" },
                { name: "right pre / in", value: "[20, 15, 7] / [15, 20, 7]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Left call: build([9], [9])",
          body:
            "Recurse on the left slice first. Inside this call `preorder[0]` is the global `9`, so `9` is the root of the left subtree. The big call waits below until it returns.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[9] · in=[9]", state: "active" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              window: { from: 1, to: 1 },
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "9 is a leaf → returns 9",
          body:
            "Inside the left call, `mid = inorder.index(9) = 0`. The slices `[1:1]` and `[0:0]` are both empty, so both children are `None` and the call returns `TreeNode(9)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[9] · in=[9] → returns 9", state: "returning" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "0" },
                { name: "left", value: "None", state: "muted" },
                { name: "right", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right call: root = 20",
          body:
            "Back in the big call, `3.left` is now `9`. The right slice begins: its `preorder[0]` is the global `20`, so `20` is the root of the right subtree.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[20, 15, 7] · in=[15, 20, 7]", state: "active" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              window: { from: 2, to: 4 },
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "mid = index(20) = 1 → [15] | [7]",
          body:
            "In this slice `inorder = [15, 20, 7]`, and `20` sits at local index `1` (global index `3`). Left call: `[15]`. Right call: `[7]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              window: { from: 2, to: 4 },
              states: { 2: "active", 3: "found", 4: "muted" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mid (slice)", value: "1" },
                { name: "left", value: "[15]" },
                { name: "right", value: "[7]" },
              ],
            },
          ],
        },
        {
          title: "Left leaf 15 returns",
          body:
            "`build([15], [15])`: `mid = 0`, both slices empty → returns `TreeNode(15)` as `20.left`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[15] · in=[15] → returns 15", state: "returning" },
                { name: "build", args: "pre=[20, 15, 7] · in=[15, 20, 7]", state: "waiting" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
          ],
        },
        {
          title: "Right leaf 7 returns",
          body:
            "`build([7], [7])`: same story - `mid = 0`, no children → returns `TreeNode(7)` as `20.right`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[7] · in=[7] → returns 7", state: "returning" },
                { name: "build", args: "pre=[20, 15, 7] · in=[15, 20, 7]", state: "waiting" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
          ],
        },
        {
          title: "20 returns with children 15 and 7",
          body:
            "The right call assembles `TreeNode(20, 15, 7)` and hands it back to the root call as `3.right`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "pre=[20, 15, 7] · in=[15, 20, 7] → returns 20", state: "returning" },
                {
                  name: "build",
                  args: "pre=[3, 9, 20, 15, 7] · in=[9, 3, 15, 20, 7]",
                  state: "waiting",
                },
              ],
            },
          ],
        },
        {
          title: "Root returns the whole tree",
          body:
            "`TreeNode(3, 9, 20)` - and since `20` already holds `15` and `7`, the tree is complete. Serialized in level order: `[3, 9, 20, null, null, 15, 7]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "the rebuilt tree",
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 20, null, null, 15, 7]",
              sub: "rebuilt from preorder + inorder",
            },
          ],
        },
      ],
    },
    {
      id: "index-map-bounds",
      name: "Index map + bounds",
      tagline: "Look the split point up in O(1) and pass index ranges instead of copying lists.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "index = {value: position} from inorder",
        "pre = 0",
        "def build(in_start, in_end):",
        "    if in_start > in_end: return None",
        "    root_val = preorder[pre]; pre += 1",
        "    mid = index[root_val]",
        "    left  = build(in_start, mid - 1)",
        "    right = build(mid + 1, in_end)",
        "    return TreeNode(root_val, left, right)",
        "return build(0, n - 1)",
      ],
      code: `def build_tree(preorder, inorder):
    index = {v: i for i, v in enumerate(inorder)}
    pre = 0
    def build(in_start, in_end):
        nonlocal pre
        if in_start > in_end:
            return None
        root_val = preorder[pre]
        pre += 1
        mid = index[root_val]
        root = TreeNode(root_val)
        root.left = build(in_start, mid - 1)
        root.right = build(mid + 1, in_end)
        return root
    return build(0, len(inorder) - 1)`,
      steps: [
        {
          title: "Map every value to its index",
          body:
            "The slicing version rescans `inorder` for the root at every call. Instead, build the map once: value → index. Every later split is then a single dictionary lookup.\n\n`pre` is the position in `preorder` of the next root to consume - it only ever moves forward.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1" },
                { key: "15", value: "2" },
                { key: "20", value: "3" },
                { key: "7", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "pre", value: "0" }, { name: "call", value: "build(0, 4)" }] },
          ],
        },
        {
          title: "Root is 3: consume preorder[0]",
          body:
            "`root_val = preorder[0] = 3`, then `pre` advances to `1`. The next call will read `preorder[1]`, so each value is consumed exactly once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "active" },
              pointers: [{ name: "pre", index: 0 }],
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1", state: "active" },
                { key: "15", value: "2" },
                { key: "20", value: "3" },
                { key: "7", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "root_val", value: "3" }, { name: "pre", value: "0 → 1", state: "new" }] },
          ],
        },
        {
          title: "mid = index[3] = 1 → two ranges",
          body:
            "One lookup gives the split: `mid = 1`. The left subtree lives in `inorder[0..0]` and the right in `inorder[2..4]` - just two pairs of numbers, nothing copied.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              window: { from: 0, to: 4 },
              states: { 1: "found" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1", state: "found" },
                { key: "15", value: "2" },
                { key: "20", value: "3" },
                { key: "7", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "in_start", value: "0" },
                { name: "in_end", value: "4" },
                { name: "left range", value: "[0, 0]" },
                { name: "right range", value: "[2, 4]" },
              ],
            },
          ],
        },
        {
          title: "Left range [0, 0]: root 9",
          body:
            "Recurse left. The range holds one index, and `preorder[1] = 9`, so `pre` becomes `2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=0 · in_end=0", state: "active" },
                { name: "build", args: "in_start=0 · in_end=4 · mid=1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "pre", index: 1 }],
            },
            { kind: "vars", items: [{ name: "root_val", value: "9" }, { name: "pre", value: "1 → 2", state: "new" }] },
          ],
        },
        {
          title: "mid = 0 → empty ranges → return 9",
          body:
            "`index[9] = 0`, so the children ranges are `[0, -1]` and `[1, 0]`. Both have `in_start > in_end`: the emptiness check returns `None` for each, and the call returns the leaf `9`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              window: { from: 0, to: 0 },
              states: { 0: "found" },
              pointers: [{ name: "mid", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=0 · in_end=0 → returns 9", state: "returning" },
                { name: "build", args: "in_start=0 · in_end=4 · mid=1 · left=9", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left range", value: "[0, -1] empty", state: "muted" },
                { name: "right range", value: "[1, 0] empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right range [2, 4]: root 20",
          body:
            "Now the right call. `preorder[2] = 20`, and `pre` becomes `3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=2 · in_end=4", state: "active" },
                { name: "build", args: "in_start=0 · in_end=4 · mid=1 · left=9", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "pre", index: 2 }],
            },
            { kind: "vars", items: [{ name: "root_val", value: "20" }, { name: "pre", value: "2 → 3", state: "new" }] },
          ],
        },
        {
          title: "mid = index[20] = 3 → [2, 2] | [4, 4]",
          body:
            "`20` is at index `3`, so the left range is `[2, 2]` and the right range is `[4, 4]`. Each holds exactly one node.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              window: { from: 2, to: 4 },
              states: { 3: "found" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1" },
                { key: "15", value: "2" },
                { key: "20", value: "3", state: "found" },
                { key: "7", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left range", value: "[2, 2]" },
                { name: "right range", value: "[4, 4]" },
              ],
            },
          ],
        },
        {
          title: "15 is a leaf",
          body:
            "Left range `[2, 2]`: consume `preorder[3] = 15` (`pre` → 4), look up `index[15] = 2`. The child ranges `[2, 1]` and `[3, 2]` are empty, so `15` returns as a leaf.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=2 · in_end=2 → returns 15", state: "returning" },
                { name: "build", args: "in_start=2 · in_end=4 · mid=3 · left=15", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "index",
              entries: [{ key: "15", value: "2", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "preorder[3]", value: "15" },
                { name: "pre", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "7 is a leaf",
          body:
            "Right range `[4, 4]`: consume `preorder[4] = 7` (`pre` → 5), look up `index[7] = 4`. Again both child ranges are empty, so `7` returns as a leaf.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=4 · in_end=4 → returns 7", state: "returning" },
                { name: "build", args: "in_start=2 · in_end=4 · mid=3 · left=15 · right=7", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "index",
              entries: [{ key: "7", value: "4", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "preorder[4]", value: "7" },
                { name: "pre", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "20 returns with 15 and 7",
          body:
            "Both children of `20` are back: `TreeNode(20, 15, 7)`. This subtree is done, so the call returns to the root.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "in_start=2 · in_end=4 → returns 20", state: "returning" },
                { name: "build", args: "in_start=0 · in_end=4 · mid=1 · left=9 · right=20", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root returns the whole tree",
          body:
            "`TreeNode(3, 9, 20)` completes the tree. Every value was consumed once, every lookup was O(1) - this is the expected O(n) solution.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "the rebuilt tree",
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 20, null, null, 15, 7]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Walk preorder and keep a stack of ancestors; inorder tells you when to climb back up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if not preorder: return None",
        "root = TreeNode(preorder[0])",
        "stack = [root]; in_index = 0",
        "for i in 1..n-1:",
        "    node = stack[-1]",
        "    if node.val != inorder[in_index]:",
        "        node.left = TreeNode(preorder[i])",
        "        stack.append(node.left)",
        "    else:",
        "        while stack and stack[-1].val == inorder[in_index]:",
        "            node = stack.pop()",
        "            in_index += 1",
        "        node.right = TreeNode(preorder[i])",
        "        stack.append(node.right)",
        "return root",
      ],
      code: `def build_tree(preorder, inorder):
    if not preorder:
        return None
    root = TreeNode(preorder[0])
    stack = [root]
    in_index = 0
    for i in range(1, len(preorder)):
        node = stack[-1]
        if node.val != inorder[in_index]:
            node.left = TreeNode(preorder[i])
            stack.append(node.left)
        else:
            while stack and stack[-1].val == inorder[in_index]:
                node = stack.pop()
                in_index += 1
            node.right = TreeNode(preorder[i])
            stack.append(node.right)
    return root`,
      steps: [
        {
          title: "Stack = path down the left spine",
          body:
            "No recursion needed: walk `preorder` and keep the current path in a stack. While the top matches `inorder[in_index]`, that subtree is finished and we climb back up; otherwise the next preorder value is a left child.\n\nStart with root `3` on the stack and `in_index = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "in_index", value: "0" }] },
          ],
        },
        {
          title: "i = 1 (9): 3 ≠ 9 → go left",
          body:
            "Compare the stack top `3` with `inorder[0] = 9`. They differ, so `9` cannot be an ancestor of `3` - it must be a left descendant. Attach it as `3.left` and push it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "9", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "stack top", value: "3" },
                { name: "inorder[in_index]", value: "9" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "compare" },
              pointers: [{ name: "in_index", index: 0 }],
            },
          ],
        },
        {
          title: "i = 2 (20): 9 == 9 → climb",
          body:
            "Now the top `9` equals `inorder[0] = 9`. That means the left subtree rooted at `9` is complete - we do **not** create another left child; we enter the `while` loop.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "9", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "stack top", value: "9" },
                { name: "inorder[in_index]", value: "9" },
                { name: "equal?", value: "yes → while", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "found" },
              pointers: [{ name: "in_index", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 9, then pop 3",
          body:
            "Pop `9` and advance `in_index` to 1. The new top is `3`, and `inorder[1] = 3` matches too - pop it as well and move `in_index` to 2. The stack is empty, so the climb stops. The last popped node is `3`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "in_index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "9, then 3" },
                { name: "in_index", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Attach 20 as right child of 3",
          body:
            "`20` is the first value after the finished left subtree, so it must be the right child of the last popped node `3`. Attach it and push it.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "20", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "parent", value: "3" }, { name: "child", value: "20", state: "new" }] },
          ],
        },
        {
          title: "i = 3 (15): 20 ≠ 15 → go left",
          body:
            "Top `20` differs from `inorder[2] = 15`, so `15` is a left descendant of `20`. Attach and push.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "20" }, { value: "15", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "stack top", value: "20" },
                { name: "inorder[in_index]", value: "15" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 2: "compare" },
              pointers: [{ name: "in_index", index: 2 }],
            },
          ],
        },
        {
          title: "i = 4 (7): unwind 15 and 20",
          body:
            "Top `15` equals `inorder[2] = 15`: pop it and move `in_index` to 3. Top `20` equals `inorder[3] = 20`: pop it too and move to 4. The stack is empty, so the last popped node is `20`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "in_index", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "15, then 20" },
                { name: "in_index", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Attach 7 as right child of 20",
          body:
            "The last preorder value `7` becomes the right child of the last popped node `20`, and it is pushed.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "7", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "preorder",
              values: [3, 9, 20, 15, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "parent", value: "20" }, { name: "child", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Return root 3",
          body:
            "Preorder is exhausted. The tree was built in place by attaching children as we walked: `[3, 9, 20, null, null, 15, 7]`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "the rebuilt tree",
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 20, null, null, 15, 7]",
              sub: "O(n) time · O(h) stack space",
            },
          ],
        },
      ],
    },
  ],
};
