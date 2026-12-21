import type { Lesson } from "../../lib/types";

export const constructTreePostorder: Lesson = {
  question: 106,
  statement:
    "Given two integer arrays `inorder` and `postorder` - the inorder and postorder traversals of the same binary tree with unique values - reconstruct and return the tree.",
  example: {
    input: "inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]",
    output: "[3, 9, 20, null, null, 15, 7]",
    explanation:
      "postorder ends with the root 3; in inorder, [9] sits left of 3 and [15, 20, 7] right of it. 20 then splits into 15 and 7.",
  },
  tags: ["Tree", "Array", "Hash Table", "Divide and Conquer", "Binary Tree"],
  approaches: [
    {
      id: "slice-recursion",
      name: "Slice & recurse",
      tagline: "Take the last postorder value as root, split both arrays at its inorder index, and recurse on the slices.",
      time: "O(n²)",
      space: "O(n²) worst case for the slices",
      pseudocode: [
        "def build(inorder, postorder):",
        "    if not inorder:",
        "        return None",
        "    root = TreeNode(postorder[-1])",
        "    mid = inorder.index(root.val)",
        "    root.left = build(inorder[:mid], postorder[:mid])",
        "    root.right = build(inorder[mid+1:], postorder[mid:-1])",
        "    return root",
      ],
      code: `def build_tree(inorder, postorder):
    if not inorder:
        return None
    root = TreeNode(postorder[-1])
    mid = inorder.index(root.val)
    root.left = build_tree(inorder[:mid], postorder[:mid])
    root.right = build_tree(inorder[mid + 1:], postorder[mid:-1])
    return root`,
      steps: [
        {
          title: "Postorder ends at the root",
          body:
            "Postorder visits `left, right, root`, so the **last** value of any postorder segment is the root of that subtree. For the whole tree: `postorder[-1] = 3`.\n\nInorder visits `left, root, right` - once 3 is located there, the values to its left and right are exactly the two subtrees.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "inorder · left, root, right",
              values: [9, 3, 15, 20, 7],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "postorder · left, right, root",
              values: [9, 15, 7, 20, 3],
              states: { 4: "active" },
              pointers: [{ name: "last", index: 4 }],
            },
            { kind: "vars", items: [{ name: "root", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Find 3 in inorder → mid = 1",
          body:
            "`inorder.index(3)` scans from the left: index 0 holds 9, index 1 holds 3 → `mid = 1`.\n\nSo the left subtree holds 1 value and the right subtree holds 3. Those counts decide how postorder is split next.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "1", state: "found" },
                { name: "left values", value: "1" },
                { name: "right values", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Split both arrays at mid",
          body:
            "The left subtree has `mid = 1` node and postorder lists it first: `postorder[:1] = [9]`. The rest, minus the root, is the right subtree: `postorder[1:-1] = [15, 7, 20]`.\n\nInorder splits the same way: `inorder[:1] = [9]` and `inorder[2:] = [15, 20, 7]`. Two recursive calls now carry these four slices.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "postorder",
              values: [9, 15, 7, 20, 3],
              states: { 1: "compare", 2: "compare", 3: "compare", 4: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "left call", value: "[9] · [9]" },
                { name: "right call", value: "[15,20,7] · [15,7,20]" },
              ],
            },
          ],
        },
        {
          title: "Left call: root = 9",
          body:
            "Recurse into the left pieces: `build([9], [9])`. In this new frame `postorder[-1] = 9` is the root, and the outer frame waits for the result - it will become `root.left`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build([9], [9])", args: "root = 9", state: "active" },
                { name: "build(5 values, 5 values)", args: "waiting for root.left", state: "waiting" },
              ],
            },
            { kind: "array", label: "inorder slice", values: [9], states: { 0: "active" } },
            { kind: "array", label: "postorder slice", values: [9], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "root", value: "9", state: "active" }] },
          ],
        },
        {
          title: "mid = 0 → both sides empty",
          body:
            "`inorder.index(9) = 0`, so the left slice is `[:0] = []` and the right slice is `[1:] = []`.\n\nBoth child calls hit `if not inorder` and return `None` - 9 is a leaf. This frame then returns 9 to the caller.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "inorder slice",
              values: [9],
              states: { 0: "found" },
              pointers: [{ name: "mid", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left slice", value: "[]", state: "muted" },
                { name: "right slice", value: "[]", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build([9], [9])", args: "children None → returns 9", state: "returning" },
                { name: "build(5 values, 5 values)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right call: root = 20",
          body:
            "Back in the top frame, `root.left = 9` is attached, and the right call starts on `[15, 20, 7]` / `[15, 7, 20]`. Again the last postorder value is the root: `postorder[-1] = 20`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build([15, 20, 7], [15, 7, 20])", state: "active" },
                { name: "build(5 values, 5 values)", args: "root.left = 9 attached", state: "waiting" },
              ],
            },
            { kind: "array", label: "inorder slice", values: [15, 20, 7], states: { 1: "active" } },
            {
              kind: "array",
              label: "postorder slice",
              values: [15, 7, 20],
              states: { 2: "active" },
              pointers: [{ name: "last", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "20", state: "active" },
                { name: "root.left", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = 1 in [15, 20, 7]",
          body:
            "`inorder.index(20)` on the slice `[15, 20, 7]`: 15 is not 20, then 20 matches at index 1 → `mid = 1`.\n\nLeft part `[15]` has 1 value, right part `[7]` has 1 value.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "inorder slice",
              values: [15, 20, 7],
              states: { 0: "visited", 1: "found", 2: "muted" },
              pointers: [{ name: "mid", index: 1 }],
            },
            { kind: "vars", items: [{ name: "mid", value: "1", state: "found" }, { name: "left values", value: "1" }, { name: "right values", value: "1" }] },
          ],
        },
        {
          title: "Split around 20 → [15] and [7]",
          body:
            "`inorder[:1] = [15]` with `postorder[:1] = [15]`, and `inorder[2:] = [7]` with `postorder[1:-1] = [7]`.\n\nBoth children are single values, so the next calls are `build([15], [15])` and `build([7], [7])`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "inorder slice",
              values: [15, 20, 7],
              states: { 1: "active" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "postorder slice",
              values: [15, 7, 20],
              states: { 2: "active" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "left call", value: "[15] · [15]" },
                { name: "right call", value: "[7] · [7]" },
              ],
            },
          ],
        },
        {
          title: "15 and 7 are leaves",
          body:
            "`build([15], [15])`: root 15, `index(15) = 0` → both slices empty → returns 15. `build([7], [7])`: root 7 → returns 7.\n\nEvery remaining frame has now returned; each parent attached its children as the results came back.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build([7], [7])", args: "returns 7", state: "returning" },
                { name: "build([15], [15])", args: "returns 15", state: "returning" },
                { name: "build([15, 20, 7], [15, 7, 20])", args: "20 gets children 15 and 7", state: "returning" },
                { name: "build(5 values, 5 values)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "20.left", value: "15", state: "found" },
                { name: "20.right", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind: the tree is complete",
          body:
            "Each frame returns its root to its caller, and the caller attaches it as `left` or `right`. The top frame returns 3, whose left is 9 and right is 20 (with children 15 and 7).\n\nSerialized level by level: `[3, 9, 20, null, null, 15, 7]`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found", 3: "muted", 4: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 20, null, null, 15, 7]",
              sub: "O(n²) time · slices copied at every level",
            },
          ],
        },
      ],
    },
    {
      id: "bounds",
      name: "Bounds, no slicing",
      tagline: "The same recursion, but pass index ranges instead of sliced copies - nothing is duplicated.",
      time: "O(n²)",
      space: "O(h) call stack",
      pseudocode: [
        "def build(in_start, in_end, post_end):",
        "    if in_start == in_end:",
        "        return None",
        "    root_val = postorder[post_end - 1]",
        "    mid = inorder.index(root_val)",
        "    root = TreeNode(root_val)",
        "    root.left = build(in_start, mid, post_end - (in_end - mid))",
        "    root.right = build(mid + 1, in_end, post_end - 1)",
        "    return root",
        "return build(0, len(inorder), len(postorder))",
      ],
      code: `def build_tree(inorder, postorder):
    def build(in_start, in_end, post_end):
        if in_start == in_end:
            return None
        root_val = postorder[post_end - 1]
        mid = inorder.index(root_val)
        root = TreeNode(root_val)
        root.left = build(in_start, mid, post_end - (in_end - mid))
        root.right = build(mid + 1, in_end, post_end - 1)
        return root
    return build(0, len(inorder), len(postorder))`,
      steps: [
        {
          title: "Same recursion, index ranges",
          body:
            "Instead of copying slices, pass three indexes: `[in_start, in_end)` is the current inorder range, and `post_end` is the exclusive end of the matching postorder block.\n\nThe first call covers everything: `build(0, 5, 5)`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(0, 5, 5)", args: "inorder [0, 5) · postorder block ends at 5", state: "active" }],
            },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], window: { from: 0, to: 4 } },
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], window: { from: 0, to: 4 } },
            {
              kind: "vars",
              items: [
                { name: "in_start", value: "0" },
                { name: "in_end", value: "5" },
                { name: "post_end", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Root = postorder[4] = 3",
          body:
            "The root of this block is the last element before `post_end`: `postorder[5 - 1] = postorder[4] = 3`.\n\nNothing is copied - the root is just an index away.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "postorder",
              values: [9, 15, 7, 20, 3],
              states: { 4: "active" },
              pointers: [{ name: "post_end−1", index: 4 }],
            },
            { kind: "vars", items: [{ name: "root_val", value: "3", state: "active" }] },
          ],
        },
        {
          title: "mid = index(3) = 1",
          body:
            "`inorder.index(3)` still scans the array - this version has not changed the time complexity yet - and finds 3 at index 1.\n\n`mid = 1` splits the inorder range into `[0, 1)` and `[2, 5)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "1", state: "found" },
                { name: "left range", value: "[0, 1)" },
                { name: "right range", value: "[2, 5)" },
              ],
            },
          ],
        },
        {
          title: "Left post_end = 5 − (5 − 1) = 1",
          body:
            "The left subtree's postorder block ends where the right subtree begins. `in_end - mid = 4` counts the right subtree plus the root, so the left block ends at `post_end - 4 = 1`.\n\nThe left call is `build(0, 1, 1)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "post_end − (in_end − mid)", left: "5", op: "−", right: "4", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 1, 1)", args: "left subtree", state: "active" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left call: root = postorder[0] = 9",
          body:
            "Inside `build(0, 1, 1)` the inorder range is just index 0. Its postorder block is one element, and `postorder[0] = 9` is the root.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 1, 1)", args: "inorder [0, 1) · postorder [0, 1)", state: "active" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], window: { from: 0, to: 0 }, states: { 0: "active" } },
            {
              kind: "array",
              label: "postorder",
              values: [9, 15, 7, 20, 3],
              states: { 0: "active" },
              pointers: [{ name: "post_end−1", index: 0 }],
            },
            { kind: "vars", items: [{ name: "root_val", value: "9", state: "active" }] },
          ],
        },
        {
          title: "mid = 0 → both child ranges empty",
          body:
            "`index(9) = 0`. The left child would get `[0, 0)` and the right child `[1, 1)` - both empty, so both calls hit `in_start == in_end` and return `None`.\n\nThe frame returns 9, which the parent stores as `root.left`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 0: "found" },
              pointers: [{ name: "mid", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "left range", value: "[0, 0)", state: "muted" },
                { name: "right range", value: "[1, 1)", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 0, 0)", args: "in_start == in_end → None", state: "returning" },
                { name: "build(0, 1, 1)", args: "returns 9", state: "returning" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right call: post_end − 1 = 4",
          body:
            "The root's right child is `build(mid + 1, in_end, post_end - 1)` = `build(2, 5, 4)`. Exactly one element - the root 3 - is consumed from the postorder block.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "post_end − 1", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 5, 4)", args: "right subtree", state: "active" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right call: root = postorder[3] = 20",
          body:
            "The new block is `postorder[0..4)`; its last element, index 3, is 20.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], states: { 3: "active" }, pointers: [{ name: "post_end−1", index: 3 }] },
            {
              kind: "vars",
              items: [
                { name: "root_val", value: "20", state: "active" },
                { name: "in_start", value: "2" },
                { name: "in_end", value: "5" },
                { name: "post_end", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = index(20) = 3",
          body:
            "Scanning inorder within the block finds 20 at index 3, so its left part is `[2, 3)` and its right part is `[4, 5)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [9, 3, 15, 20, 7],
              states: { 2: "visited", 3: "found", 4: "muted" },
              pointers: [{ name: "mid", index: 3 }],
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "mid", value: "3", state: "found" }] },
          ],
        },
        {
          title: "20's children: post_end 2 and 3",
          body:
            "Left call: `post_end − (in_end − mid) = 4 − 2 = 2` → `build(2, 3, 2)`. Right call: `post_end − 1 = 3` → `build(4, 5, 3)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "left child post_end", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 3, 2)", args: "20.left", state: "active" },
                { name: "build(2, 5, 4)", args: "waiting", state: "waiting" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "right call", value: "build(4, 5, 3)" }] },
          ],
        },
        {
          title: "Single-element ranges → leaves",
          body:
            "`build(2, 3, 2)`: root `postorder[1] = 15`, mid 2 → child ranges `[2, 2)` and `[3, 3)` are empty. `build(4, 5, 3)`: root `postorder[2] = 7` → also a leaf.\n\nThey return 15 and 7, and 20 attaches them as its children.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(4, 5, 3)", args: "returns 7", state: "returning" },
                { name: "build(2, 3, 2)", args: "returns 15", state: "returning" },
                { name: "build(2, 5, 4)", args: "gets 15 and 7", state: "returning" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "20.left", value: "15", state: "found" },
                { name: "20.right", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: the rebuilt tree",
          body:
            "All ranges collapsed onto single elements and every frame returned a node. The tree serializes to `[3, 9, 20, null, null, 15, 7]`.\n\nSame recursion as the slicing version, but no copies - the extra memory is only the O(h) call stack.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "[3, 9, 20, null, null, 15, 7]", sub: "O(n²) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "index-map",
      name: "Index map + bounds",
      tagline: "Precompute each value's inorder index, so every split is one O(1) lookup instead of a scan.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pos = {val: i for i, val in enumerate(inorder)}",
        "def build(in_start, in_end, post_end):",
        "    if in_start == in_end:",
        "        return None",
        "    root_val = postorder[post_end - 1]",
        "    mid = pos[root_val]",
        "    root = TreeNode(root_val)",
        "    root.left = build(in_start, mid, post_end - (in_end - mid))",
        "    root.right = build(mid + 1, in_end, post_end - 1)",
        "    return root",
        "return build(0, len(inorder), len(postorder))",
      ],
      code: `def build_tree(inorder, postorder):
    pos = {val: i for i, val in enumerate(inorder)}
    def build(in_start, in_end, post_end):
        if in_start == in_end:
            return None
        root_val = postorder[post_end - 1]
        mid = pos[root_val]
        root = TreeNode(root_val)
        root.left = build(in_start, mid, post_end - (in_end - mid))
        root.right = build(mid + 1, in_end, post_end - 1)
        return root
    return build(0, len(inorder), len(postorder))`,
      steps: [
        {
          title: "Map every value to its inorder index",
          body:
            "Build `pos` in one pass: value → index. From now on a split never scans - `pos[root_val]` is O(1).\n\nThis one-time cost is what upgrades the whole algorithm from O(n²) to O(n).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1" },
                { key: "15", value: "2" },
                { key: "20", value: "3" },
                { key: "7", value: "4" },
              ],
            },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
          ],
        },
        {
          title: "First call: build(0, 5, 5)",
          body:
            "Same bounds as before: the full inorder range `[0, 5)` and the full postorder block ending at 5.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "build(0, 5, 5)", state: "active" }] },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], window: { from: 0, to: 4 } },
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], window: { from: 0, to: 4 } },
            { kind: "vars", items: [{ name: "in_start", value: "0" }, { name: "in_end", value: "5" }, { name: "post_end", value: "5" }] },
          ],
        },
        {
          title: "Root = postorder[4] = 3",
          body: "The last postorder element of the block is the root: `postorder[4] = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], states: { 4: "active" }, pointers: [{ name: "post_end−1", index: 4 }] },
            { kind: "vars", items: [{ name: "root_val", value: "3", state: "active" }] },
          ],
        },
        {
          title: "mid = pos[3] = 1",
          body:
            "One dictionary lookup replaces the scan: `pos[3] = 1`. The matching hash row lights up, and the inorder cell at index 1 becomes the split point.\n\nIndex 0 lies left of it, indexes 2-4 right of it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "9", value: "0" },
                { key: "3", value: "1", state: "found" },
                { key: "15", value: "2" },
                { key: "20", value: "3" },
                { key: "7", value: "4" },
              ],
            },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], states: { 1: "found" }, pointers: [{ name: "mid", index: 1 }] },
            { kind: "vars", items: [{ name: "mid", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Left call: post_end = 5 − 4 = 1",
          body:
            "`post_end − (in_end − mid) = 5 − (5 − 1) = 5 − 4 = 1`, so the left call is `build(0, 1, 1)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "post_end − (in_end − mid)", left: "5", op: "−", right: "4", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 1, 1)", args: "left subtree", state: "active" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left call: root = postorder[0] = 9",
          body: "The block `[0, 1)` has a single element: `postorder[0] = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], states: { 0: "active" }, pointers: [{ name: "post_end−1", index: 0 }] },
            { kind: "vars", items: [{ name: "root_val", value: "9", state: "active" }, { name: "in_start", value: "0" }, { name: "in_end", value: "1" }, { name: "post_end", value: "1" }] },
          ],
        },
        {
          title: "mid = pos[9] = 0 → empty ranges",
          body:
            "`pos[9] = 0`. The left range `[0, 0)` and the right range `[1, 1)` are both empty, so both child calls return None - 9 is a leaf.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "9", value: "0", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "15", value: "2", state: "muted" },
                { key: "20", value: "3", state: "muted" },
                { key: "7", value: "4", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 0, 0)", args: "in_start == in_end → None", state: "returning" },
                { name: "build(0, 1, 1)", args: "returns 9", state: "returning" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right call: build(2, 5, 4)",
          body:
            "The root's right child uses `post_end − 1 = 4`: `build(2, 5, 4)`. One element (the root 3) left the postorder block.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "post_end − 1", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 5, 4)", args: "right subtree", state: "active" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right call: root = postorder[3] = 20",
          body: "`postorder[4 − 1] = postorder[3] = 20` is the root of the right block.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "postorder", values: [9, 15, 7, 20, 3], states: { 3: "active" }, pointers: [{ name: "post_end−1", index: 3 }] },
            { kind: "vars", items: [{ name: "root_val", value: "20", state: "active" }, { name: "in_start", value: "2" }, { name: "in_end", value: "5" }, { name: "post_end", value: "4" }] },
          ],
        },
        {
          title: "mid = pos[20] = 3",
          body:
            "`pos[20] = 3` - again a single lookup. The left block is `[2, 3)` and the right block is `[4, 5)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "9", value: "0", state: "muted" },
                { key: "3", value: "1", state: "muted" },
                { key: "15", value: "2", state: "muted" },
                { key: "20", value: "3", state: "found" },
                { key: "7", value: "4", state: "muted" },
              ],
            },
            { kind: "array", label: "inorder", values: [9, 3, 15, 20, 7], states: { 3: "found" }, pointers: [{ name: "mid", index: 3 }], window: { from: 2, to: 4 } },
          ],
        },
        {
          title: "The remaining calls fill in 15 and 7",
          body:
            "`build(2, 3, 2)` takes `postorder[1] = 15`, `build(4, 5, 3)` takes `postorder[2] = 7`. Both are leaves, and 20 attaches them.\n\nEvery node is created once and every split is one lookup → O(n) total.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 3, 2)", args: "returns 15", state: "returning" },
                { name: "build(4, 5, 3)", args: "returns 7", state: "returning" },
                { name: "build(2, 5, 4)", args: "gets 15 and 7", state: "returning" },
                { name: "build(0, 5, 5)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "20.left", value: "15", state: "found" }, { name: "20.right", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Answer: the rebuilt tree",
          body:
            "3 with left 9 and right 20, and 20 with children 15 and 7 - serialized `[3, 9, 20, null, null, 15, 7]`.\n\nEvery split was one hash lookup, so the whole build runs in linear time.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 9, 20, "null", "null", 15, 7],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "found", 1: "found", 2: "found", 5: "found", 6: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "[3, 9, 20, null, null, 15, 7]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
