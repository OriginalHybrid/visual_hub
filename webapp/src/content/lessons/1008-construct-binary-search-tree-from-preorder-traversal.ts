import type { Lesson } from "../../lib/types";

export const bstFromPreorder: Lesson = {
  question: 1008,
  statement:
    "Given `preorder`, the preorder traversal of a binary search tree, construct the tree and return its root. Preorder visits a node, then its left subtree, then its right subtree; in a BST every value on the left is smaller and every value on the right is larger, so `preorder` alone determines the shape.",
  example: {
    input: "preorder = [8, 5, 1, 7, 10, 12]",
    output: "[8, 5, 10, 1, 7, null, 12]",
    explanation:
      "Level order of the rebuilt tree: 8 is the root, 5 and 10 are its children, 1 and 7 hang below 5, and 12 below 10.",
  },
  tags: ["Array", "Binary Search Tree", "Tree", "Binary Tree", "Recursion"],
  approaches: [
    {
      id: "insert-one-by-one",
      name: "Insert one by one",
      tagline: "Replay the preorder sequence as ordinary BST insertions into an empty tree.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "root = None",
        "for val in preorder:",
        "    root = insert(root, val)",
        "return root",
        "",
        "def insert(node, val):",
        "    if node is None: return TreeNode(val)",
        "    if val < node.val:",
        "        node.left = insert(node.left, val)",
        "    else:",
        "        node.right = insert(node.right, val)",
        "    return node",
      ],
      code: `def bst_from_preorder(preorder):
    root = None
    for val in preorder:
        root = insert(root, val)
    return root

def insert(node, val):
    if node is None:
        return TreeNode(val)
    if val < node.val:
        node.left = insert(node.left, val)
    else:
        node.right = insert(node.right, val)
    return node`,
      steps: [
        {
          title: "Replay preorder as insertions",
          body:
            "`preorder` lists every node before its whole subtree: root first, then the left subtree, then the right. Inserting the values in exactly that order into an empty BST puts each one back where it came from - the first value becomes the root, and every later value falls into the same slot.\n\nStart with an empty tree and the first value, 8, ready to insert.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "active" },
              pointers: [{ name: "val", index: 0 }],
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "root", value: "None", state: "muted" },
                { name: "nodes", value: "0" },
              ],
            },
          ],
        },
        {
          title: "val = 8: empty tree → root",
          body:
            "`insert(None, 8)` has nothing to compare against: `node is None` is the base case, so a fresh node 8 is created and returned. It becomes the root.\n\nOne node in the tree, five values left.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found" },
              pointers: [{ name: "val", index: 0 }],
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "root", value: "8", state: "new" },
                { name: "8.left / 8.right", value: "None / None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "val = 5: 5 < 8 → left",
          body:
            "Compute the comparison first: `5 < 8` is True, so 5 belongs somewhere in 8's left subtree. That subtree is empty, so the recursive call creates 5 and 8 receives it as its left child.\n\nPreorder puts 5 right after 8 - exactly where the left subtree begins.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "val", index: 1 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "8",
              result: "True",
              verdictText: "go left · empty → attach",
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "root", value: "8" },
                { name: "8.left", value: "5", state: "new" },
                { name: "8.right", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "val = 1: 1 < 8, then 1 < 5",
          body:
            "Compare 1 with the root: `1 < 8` is True → left. At 5: `1 < 5` is True → left again. The left child of 5 is empty, so 1 lands there.\n\nTwo comparisons, one new leaf - the path is exactly the ancestor chain 8 → 5.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "val", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "8",
              result: "True",
              verdictText: "go left",
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "5",
              result: "True",
              verdictText: "go left · empty → attach",
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "8.left", value: "5" },
                { name: "5.left", value: "1", state: "new" },
                { name: "5.right", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "val = 7: 7 < 8, but 7 > 5",
          body:
            "`7 < 8` is True → left to 5. But `7 < 5` is False, so the else branch goes right. 5's right child is empty → 7 becomes 5.right.\n\nThis is why the replay works: 7 belongs to 8's left subtree (it comes before 10), and inside that subtree it is bigger than 5.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "val", index: 3 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "5",
              result: "False",
              verdictText: "not smaller → go right · empty → attach",
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "5.left", value: "1" },
                { name: "5.right", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "val = 10: 10 > 8 → right",
          body:
            "`10 < 8` is False → else branch → the root's right subtree. It is empty, so 10 becomes 8.right.\n\nAfter the whole left subtree (5, 1, 7), preorder switches to the right subtree - that is why 10 follows 7.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "val", index: 4 }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "8",
              result: "False",
              verdictText: "not smaller → go right · empty → attach",
            },
            {
              kind: "vars",
              label: "tree",
              items: [
                { name: "8.left", value: "5" },
                { name: "8.right", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "val = 12: 12 > 8, 12 > 10",
          body:
            "`12 < 8` is False → right to 10. `12 < 10` is False → right again. 10's right child is empty, so 12 attaches there.\n\nThe last value finishes the tree.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [{ name: "val", index: 5 }],
            },
            {
              kind: "calc",
              left: "12",
              op: "<",
              right: "10",
              result: "False",
              verdictText: "go right · empty → attach",
            },
            {
              kind: "vars",
              label: "tree",
              items: [{ name: "10.right", value: "12", state: "new" }],
            },
          ],
        },
        {
          title: "Return the root 8",
          body:
            "The loop is done and `root` still points at 8 - the whole tree hangs below it. Level order reads `[8, 5, 10, 1, 7, null, 12]`, matching the expected output.\n\nCorrect, but every insertion walks from the root: a degenerate chain costs O(n²).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "10", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "7", parent: 1, side: "R", state: "found" },
                { label: "12", parent: 2, side: "R", state: "found" },
              ],
              caption: "each level is one depth",
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 5, 10, 1, 7, null, 12]",
              sub: "root 8 · O(n²) worst case",
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-split",
      name: "Sort + split by inorder",
      tagline: "A BST's inorder walk is sorted - sort preorder to get it, then build with the classic preorder/inorder split.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "inorder = sorted(preorder)",
        "index = {value: position in inorder}",
        "pos = 0",
        "def build(lo, hi):",
        "    if lo > hi: return None",
        "    root_val = preorder[pos]; pos += 1",
        "    mid = index[root_val]",
        "    root = TreeNode(root_val)",
        "    root.left  = build(lo, mid - 1)",
        "    root.right = build(mid + 1, hi)",
        "    return root",
        "return build(0, n - 1)",
      ],
      code: `def bst_from_preorder(preorder):
    inorder = sorted(preorder)          # a BST's in-order is sorted
    index = {v: i for i, v in enumerate(inorder)}
    pos = [0]                           # next preorder index
    def build(lo, hi):
        if lo > hi:
            return None
        root_val = preorder[pos[0]]
        pos[0] += 1
        mid = index[root_val]
        root = TreeNode(root_val)
        root.left = build(lo, mid - 1)
        root.right = build(mid + 1, hi)
        return root
    return build(0, len(inorder) - 1)`,
      steps: [
        {
          title: "Sort preorder → inorder",
          body:
            "Preorder alone determines a BST, but there is a classic shortcut: the inorder traversal of any BST is its values in **sorted** order. Sort `preorder` and you get `inorder = [1, 5, 7, 8, 10, 12]`.\n\nNow this is the familiar pair (preorder, inorder) → tree problem.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
            },
            {
              kind: "array",
              label: "inorder = sorted(preorder)",
              values: [1, 5, 7, 8, 10, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "ascending - this is the in-order walk of the BST",
            },
          ],
        },
        {
          title: "Index map + first root 8",
          body:
            "Store each value's position in `inorder` so every split is an O(1) lookup. The first preorder value, `8`, is the root: `mid = index[8] = 3` splits inorder into `[1, 5, 7]` (left) and `[10, 12]` (right).\n\n`pos` advances to 1 - 8 is used up.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "index",
              entries: [
                { key: "1", value: "0" },
                { key: "5", value: "1" },
                { key: "7", value: "2" },
                { key: "8", value: "3", state: "found" },
                { key: "10", value: "4" },
                { key: "12", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 3: "active", 0: "muted", 1: "muted", 2: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "mid", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "8", state: "new" },
                { name: "left range", value: "[0..2]" },
                { name: "right range", value: "[4..5]" },
              ],
            },
          ],
        },
        {
          title: "Left range [0..2]: next is 5",
          body:
            "Recurse left: `build(0, 2)`. The next preorder value is 5 and `mid = index[5] = 1` - inside `0..2`. It splits `[1]` (index 0) from `[7]` (index 2).\n\nThe range matters: only indices between `lo` and `hi` belong to this call.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=2 · root 5", state: "active" },
                { name: "build", args: "lo=0 · hi=5 · root 8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 1: "active", 3: "found", 4: "muted", 5: "muted" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "vars", items: [{ name: "root_val", value: "5" }] },
          ],
        },
        {
          title: "5's left: build(0, 0) takes 1",
          body:
            "Inside `[0..0]` the next value is 1 and `mid = index[1] = 0` - the only index of a one-wide range, so both child ranges are empty.\n\n1 becomes a leaf.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=0 · root 1", state: "active" },
                { name: "build", args: "lo=0 · hi=2 · root 5", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · root 8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 0: "active", 1: "found", 3: "found" },
              pointers: [{ name: "mid", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
          ],
        },
        {
          title: "5's right: build(2, 2) takes 7",
          body:
            "Back in the 5 frame, the right range is `[2..2]`: the next value 7 has `mid = index[7] = 2`, so 7 becomes 5's right child.\n\nBoth children of 5 are complete - the whole left subtree of 8 is done.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=2 · hi=2 · root 7", state: "active" },
                { name: "build", args: "lo=0 · hi=2 · root 5", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · root 8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 2: "active", 0: "found", 1: "found", 3: "found" },
              pointers: [{ name: "mid", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
          ],
        },
        {
          title: "Right of 8: build(4, 5) takes 10",
          body:
            "Left subtree finished. Right range `[4..5]`: the next value 10 has `mid = index[10] = 4` → left range `[4..3]` empty, right range `[5..5]` remains.\n\n10 becomes 8.right.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=4 · hi=5 · root 10", state: "active" },
                { name: "build", args: "lo=0 · hi=5 · root 8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 4: "active", 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "mid", index: 4 }],
              window: { from: 4, to: 5 },
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 3: "found", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
          ],
        },
        {
          title: "Last value 12 → build(5, 5)",
          body:
            "`build(5, 5)` gets the last value 12 with `mid = index[12] = 5`. `pos` reaches 6, so every remaining call sees `lo > hi` or an exhausted preorder.\n\nEvery value was placed exactly once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=5 · hi=5 · root 12", state: "active" },
                { name: "build", args: "lo=4 · hi=5 · root 10", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · root 8", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "inorder",
              values: [1, 5, 7, 8, 10, 12],
              states: { 5: "active", 4: "found" },
              pointers: [{ name: "mid", index: 5 }],
              window: { from: 5, to: 5 },
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 4: "found", 5: "active" },
              pointers: [{ name: "pos", index: 5 }],
            },
          ],
        },
        {
          title: "Unwind → the full tree",
          body:
            "Every frame returns its node: 5 gets 1 and 7, 8 gets 5 on the left and 10 on the right, and 10 gets 12.\n\nSorting costs O(n log n); the build itself is O(n) with O(n) for the map and inorder copy.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "10", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "7", parent: 1, side: "R", state: "found" },
                { label: "12", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 5, 10, 1, 7, null, 12]",
              sub: "sort O(n log n) + build O(n)",
            },
          ],
        },
      ],
    },
    {
      id: "bounds-recursion",
      name: "Bounds recursion",
      tagline: "Carry the allowed value range into each call - preorder then builds the tree in one pass, no sorting.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "pos = 0",
        "def build(low, high):",
        "    if pos == n: return None",
        "    val = preorder[pos]",
        "    if val < low or val > high: return None",
        "    pos += 1",
        "    root = TreeNode(val)",
        "    root.left  = build(low, val)",
        "    root.right = build(val, high)",
        "    return root",
        "return build(-inf, +inf)",
      ],
      code: `def bst_from_preorder(preorder):
    pos = [0]
    def build(low, high):
        if pos[0] == len(preorder):
            return None
        val = preorder[pos[0]]
        if val < low or val > high:
            return None
        pos[0] += 1
        root = TreeNode(val)
        root.left = build(low, val)
        root.right = build(val, high)
        return root
    return build(float("-inf"), float("inf"))`,
      steps: [
        {
          title: "Start with no bounds",
          body:
            "No sorting and no lookups are needed if each call carries the range of values it may still accept. The root can hold anything: `build(-∞, +∞)`.\n\n`pos` points at the next unused preorder value, 8.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(-∞, +∞)", args: "next val = 8", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "-∞" },
                { name: "high", value: "+∞" },
              ],
            },
          ],
        },
        {
          title: "8 fits (-∞, +∞) → root",
          body:
            "Check the bounds **before** placing anything: `8 > -∞` and `8 < +∞` are both True, so 8 is legal here. Only then create the node, advance `pos` to 1, and recurse left with the new upper bound 8.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "-∞",
              result: "True",
              verdictText: "above the lower bound",
            },
            {
              kind: "calc",
              left: "8",
              op: "<",
              right: "+∞",
              result: "True",
              verdictText: "below the upper bound → place",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(-∞, 8)", args: "left of 8", state: "active" },
                { name: "build(-∞, +∞)", args: "root 8 · done", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 fits (-∞, 8) → left child",
          body:
            "Next value: 5. Compute both tests: `5 > -∞` True and `5 < 8` True → inside. So 5 is created as 8's left child, `pos` moves to 2, and the left call narrows to `(-∞, 5)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "8",
              result: "True",
              verdictText: "below 8 → still allowed",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(-∞, 5)", args: "left of 5", state: "active" },
                { name: "build(-∞, 8)", args: "node 5", state: "waiting" },
                { name: "build(-∞, +∞)", args: "root 8", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "8.left", value: "5", state: "new" }] },
          ],
        },
        {
          title: "1 fits (-∞, 5) → left child",
          body:
            "`1 > -∞` True and `1 < 5` True → place 1 as 5's left child. The next left call is bounded by `(-∞, 1)`.\n\nEach level tightens one side of the range.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "5",
              result: "True",
              verdictText: "below 5 → still allowed",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 2: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(-∞, 1)", args: "left of 1", state: "active" },
                { name: "build(-∞, 5)", args: "node 1", state: "waiting" },
                { name: "build(-∞, 8)", args: "node 5", state: "waiting" },
                { name: "build(-∞, +∞)", args: "root 8", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "5.left", value: "1", state: "new" }] },
          ],
        },
        {
          title: "7 vs (-∞, 1): 7 > 1 → reject",
          body:
            "The left call of 1 only accepts values below 1. Compute: `7 > 1` is True, so 7 is outside and this call returns None **without consuming it**.\n\n`pos` stays at 3 - 7 is still waiting for its real parent.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "outside (-∞, 1) → return None",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(-∞, 1)", args: "7 rejected · returns None", state: "returning" },
                { name: "build(-∞, 5)", args: "node 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7 vs (1, 5): 7 > 5 → reject",
          body:
            "The right call of 1 is bounded by `(1, 5)`. `7 > 5` is True → rejected again, and 7 is **still** not consumed.\n\nTwo failed calls in a row, yet nothing is lost.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "outside (1, 5) → return None",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(1, 5)", args: "7 rejected · returns None", state: "returning" },
                { name: "build(-∞, 5)", args: "node 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7 fits (5, 8) → right child of 5",
          body:
            "Now 5's right call has bounds `(5, 8)`: `7 > 5` True and `7 < 8` True → inside. Place 7, `pos` → 4, and recurse into `(5, 7)` and `(7, 8)`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "5",
              result: "True",
              verdictText: "above 5",
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "8",
              result: "True",
              verdictText: "below 8 → place",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 3: "found" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "vars", items: [{ name: "5.right", value: "7", state: "new" }] },
          ],
        },
        {
          title: "10 fits (8, +∞) → right child of 8",
          body:
            "Back at the root's right call: 10 is first rejected by `(5, 7)` and `(7, 8)` (`10 > 7`, `10 > 8`). Then `(8, +∞)` computes `10 > 8` True and `10 < +∞` True → place 10 as 8's right child, `pos` → 5.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: ">",
              right: "8",
              result: "True",
              verdictText: "rejected by (5, 7) and (7, 8) before",
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "+∞",
              result: "True",
              verdictText: "inside (8, +∞) → place",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 4: "found" },
              pointers: [{ name: "pos", index: 5 }],
            },
            { kind: "vars", items: [{ name: "8.right", value: "10", state: "new" }] },
          ],
        },
        {
          title: "12 fits (10, +∞) → right child of 10",

          body:
            "`build(8, 10)` rejects 12 (`12 > 10`), then `build(10, +∞)` accepts it: `12 > 10` True, `12 < +∞` True → 12 becomes 10's right child and `pos` reaches 6.\n\nEvery later call now sees `pos == n` and returns None.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "12",
              op: ">",
              right: "10",
              result: "True",
              verdictText: "above 10",
            },
            {
              kind: "calc",
              left: "12",
              op: "<",
              right: "+∞",
              result: "True",
              verdictText: "inside (10, +∞) → place",
            },
            {
              kind: "array",
              label: "preorder",
              values: [8, 5, 1, 7, 10, 12],
              states: { 5: "found" },
              caption: "pos = 6 - every value consumed",
            },
            { kind: "vars", items: [{ name: "10.right", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Unwind → full tree",
          body:
            "All bounds are exhausted and the recursion returns the tree: `[8, 5, 10, 1, 7, null, 12]` in level order.\n\nEach value is examined once and only one root-to-leaf path is on the stack at a time: O(n) time, O(h) space - optimal.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(-∞, +∞)", args: "returns root 8", state: "returning" }],
            },
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "8", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "10", parent: 0, side: "R", state: "found" },
                { label: "1", parent: 1, side: "L", state: "found" },
                { label: "7", parent: 1, side: "R", state: "found" },
                { label: "12", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 5, 10, 1, 7, null, 12]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
