import type { Lesson } from "../../lib/types";

export const sortedArrayToBST: Lesson = {
  question: 108,
  statement:
    "Given an integer array `nums` sorted in ascending order, convert it into a height-balanced binary search tree. A binary tree is height-balanced when the depths of the two subtrees of every node differ by at most one.",
  example: {
    input: "nums = [-10, -3, 0, 5, 9]",
    output: "[0, -3, 9, -10, null, 5]",
    explanation:
      "One valid answer. LeetCode also accepts [0, -10, 5, null, -3, null, 9] - any height-balanced BST built from these values is correct.",
  },
  tags: ["Array", "Divide and Conquer", "Tree", "Binary Search Tree"],
  approaches: [
    {
      id: "slice-recursion",
      name: "Recursive slices",
      tagline: "The middle value is the root; each slice is a smaller copy of the same problem.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def build(nums):",
        "    if nums is empty: return None",
        "    mid = len(nums) // 2",
        "    root = TreeNode(nums[mid])",
        "    root.left  = build(nums[:mid])",
        "    root.right = build(nums[mid+1:])",
        "    return root",
      ],
      code: `def sorted_array_to_bst(nums):
    if not nums:
        return None
    mid = len(nums) // 2
    root = TreeNode(nums[mid])
    root.left = sorted_array_to_bst(nums[:mid])
    root.right = sorted_array_to_bst(nums[mid + 1:])
    return root`,
      steps: [
        {
          title: "The whole array is one call",
          body:
            "A sorted array is a gift for BST building: pick a middle value as the root, and everything to its left is smaller while everything to its right is larger - the BST property comes for free.\n\nThe only real question is which middle to pick so the two sides stay equally deep. Start with the full array as one call.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "active" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              window: { from: 0, to: 4 },
              caption: "sorted ascending: 5 values",
            },
          ],
        },
        {
          title: "mid = 5 // 2 = 2",
          body:
            "Compute the middle index **before** touching any node: `len(nums) = 5`, so `mid = 5 // 2 = 2`.\n\n`nums[2] = 0` is about to become the root of this subtree.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "mid = len(nums) // 2",
              left: "5",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "mid = 2 → nums[2] = 0",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "0 becomes the root",
          body:
            "`root = TreeNode(0)`. The remaining values split into a left slice `[-10, -3]` and a right slice `[5, 9]` - each is the same problem, smaller.\n\nRecurse on the left slice first; the window shrinks to indices 0..1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [-10, -3]", state: "active" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "found" },
              window: { from: 0, to: 1 },
              caption: "left slice = indices 0..1",
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [{ label: "0", state: "found" }],
              caption: "root 0 placed",
            },
            { kind: "vars", items: [{ name: "root", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Left slice: mid = 2 // 2 = 1",
          body:
            "Inside `[-10, -3]` the same rule applies: `mid = 2 // 2 = 1`, pointing at `nums[1] = -3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [-10, -3]", state: "active" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "mid = len(nums) // 2",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "mid = 1 → nums[1] = -3",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 1: "active", 2: "found" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "active" },
              ],
              caption: "next: -3 from the left slice",
            },
          ],
        },
        {
          title: "-3 is 0's left child",
          body:
            "Attach `-3` below 0. Its own slices are `[-10]` on the left and `[]` on the right - the empty one returns `None` immediately.\n\n`[-10]` is not empty, so it becomes the next call.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [-10]", state: "active" },
                { name: "build", args: "nums = [-10, -3]", state: "waiting" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 1: "found", 2: "found" },
              window: { from: 0, to: 0 },
              caption: "left slice of -3 is just [-10]",
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
              ],
              caption: "0's left child attached",
            },
            { kind: "vars", items: [{ name: "left child of 0", value: "-3", state: "found" }] },
          ],
        },
        {
          title: "Single value: mid = 1 // 2 = 0",
          body:
            "`[-10]` has length 1, so `mid = 1 // 2 = 0` and `nums[0] = -10` becomes the root of this call.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [-10]", state: "active" },
                { name: "build", args: "nums = [-10, -3]", state: "waiting" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "mid = len(nums) // 2",
              left: "1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "mid = 0 → nums[0] = -10",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "active", 1: "found", 2: "found" },
              pointers: [{ name: "mid", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
                { label: "-10", parent: 1, side: "L", state: "active" },
              ],
              caption: "next: -10 under -3",
            },
          ],
        },
        {
          title: "Empty slice returns None",
          body:
            "Both slices of `[-10]` are empty: `len(nums) = 0`, so the base case returns `None` for the left child and again for the right child.\n\n`-10` is a leaf, and the call hands it back to its parent -3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = []", state: "returning" },
                { name: "build", args: "nums = [-10]", state: "returning" },
                { name: "build", args: "nums = [-10, -3]", state: "waiting" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
                { label: "-10", parent: 1, side: "L", state: "found" },
              ],
              caption: "-10 is a leaf - both slices empty",
            },
            {
              kind: "vars",
              items: [
                { name: "len(nums)", value: "0", state: "muted" },
                { name: "returns", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right side of 0: mid = 2 // 2 = 1",
          body:
            "The left subtree is finished (`-3` with left child `-10`). Back at the root, the right slice is `[5, 9]`: `mid = 2 // 2 = 1`, so `nums[4] = 9` becomes the right child of 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [5, 9]", state: "active" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "mid = len(nums) // 2",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "mid = 1 → nums[4] = 9",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "found", 4: "active" },
              pointers: [{ name: "mid", index: 4 }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
                { label: "9", parent: 0, side: "R", state: "active" },
                { label: "-10", parent: 1, side: "L", state: "found" },
              ],
              caption: "next: 9 on the right of 0",
            },
          ],
        },
        {
          title: "9's left slice: mid = 1 // 2 = 0",
          body:
            "`9` is attached as the right child of 0. Its left slice is `[5]`: `mid = 1 // 2 = 0`, so `nums[3] = 5` becomes the left child of 9.\n\n`5` has two empty slices, so it is a leaf.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "nums = [5]", state: "active" },
                { name: "build", args: "nums = [5, 9]", state: "waiting" },
                { name: "build", args: "nums = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "mid = len(nums) // 2",
              left: "1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "mid = 0 → nums[3] = 5",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "found", 3: "active", 4: "found" },
              pointers: [{ name: "mid", index: 3 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
                { label: "9", parent: 0, side: "R", state: "found" },
                { label: "-10", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 2, side: "L", state: "active" },
              ],
              caption: "next: 5 under 9",
            },
          ],
        },
        {
          title: "Unwind with the finished tree",
          body:
            "Every call returns its node: 0 gets children -3 and 9, -3 gets -10, 9 gets 5.\n\nRead level by level: `[0, -3, 9, -10, null, 5]`. Each level copies its slice once, which is where the O(n log n) time goes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "nums = [-10, -3, 0, 5, 9] → root 0", state: "returning" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-3", parent: 0, side: "L", state: "found" },
                { label: "9", parent: 0, side: "R", state: "found" },
                { label: "-10", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 2, side: "L", state: "found" },
              ],
              caption: "height-balanced BST · root 0 with children -3 and 9",
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -3, 9, -10, null, 5]",
              sub: "height-balanced BST · level-order",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-iterator",
      name: "In-order fill",
      tagline: "Build only the shape from indices, then drop in values in sorted order - an in-order walk of a BST is sorted.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "values = iter(nums)",
        "def build(lo, hi):",
        "    if lo > hi: return None",
        "    mid = (lo + hi) // 2",
        "    left = build(lo, mid - 1)",
        "    node = TreeNode(next(values))   # in-order visits sorted",
        "    node.left = left",
        "    node.right = build(mid + 1, hi)",
        "    return node",
        "return build(0, n - 1)",
      ],
      code: `def sorted_array_to_bst(nums):
    values = iter(nums)
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        left = build(lo, mid - 1)
        node = TreeNode(next(values))
        node.left = left
        node.right = build(mid + 1, hi)
        return node
    return build(0, len(nums) - 1)`,
      steps: [
        {
          title: "Shape first, values later",
          body:
            "An **in-order** walk of any BST visits its values in sorted order. The array is already sorted - so instead of reading `nums[mid]`, build the tree's *shape* from the indices and hand out values one by one as the in-order visits happen.\n\n`values` is a one-way iterator over `[-10, -3, 0, 5, 9]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=4", state: "active" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "vars", items: [{ name: "values", value: "-10, -3, 0, 5, 9" }] },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body:
            "Same split as before: `mid = 2` divides `[0..4]` into `[0..1]` and `[3..4]`.\n\nThe difference is what happens at `mid` - the node is created later, when its in-order turn comes.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 4",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "split [0..1] | [3..4]",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "Go left first: build(0, 1)",
          body:
            "In-order means left subtree, then node, then right subtree. So recurse left before taking any value.\n\nThe active range becomes `[0..1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=1", state: "active" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body:
            "Inside `[0..1]`: `mid = 0`. Left range `[0..-1]` is empty, right range is `[1..1]`.\n\nStill no value consumed - the split comes first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "split [] | [1..1]",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "Empty range: 0 > -1 → None",
          body:
            "The left call is `build(0, -1)`: `lo > hi`, so it returns `None` without consuming a value.\n\nThat `None` will be the left child of the node built at `mid = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">",
              right: "-1",
              result: "True",
              verdictText: "empty range → return None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=-1 → None", state: "returning" },
                { name: "build", args: "lo=0 · hi=1 · mid=0", state: "waiting" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take the first value: -10",
          body:
            "Now the in-order visit reaches the node: `next(values)` yields the smallest remaining value, `-10`.\n\nThe iterator moves on to `-3` - one value consumed, exactly once.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=1 · node -10", state: "active" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found" },
              pointers: [{ name: "used", index: 0, tone: "mint" }],
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [{ label: "-10", state: "found" }],
              caption: "first value consumed - the leftmost node",
            },
            {
              kind: "vars",
              items: [
                { name: "next(values)", value: "-10", state: "found" },
                { name: "iterator now at", value: "-3" },
              ],
            },
          ],
        },
        {
          title: "Right [1..1]: mid = 1 → take -3",
          body:
            "The right range of -10 is `[1..1]`: `mid = (1 + 1) // 2 = 1`. Its two children are empty, so it immediately takes the next value, `-3`.\n\n`-10` attaches it as a right child, and `build(0, 1)` returns `-10`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "1 + 1",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "mid = 1 → take next value",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "-10", state: "found" },
                { label: "-3", parent: 0, side: "R", state: "found" },
              ],
              caption: "-3 becomes -10's right child",
            },
            { kind: "vars", items: [{ name: "iterator now at", value: "0" }] },
          ],
        },
        {
          title: "Back at mid 2: take 0",
          body:
            "The whole left subtree returned to the root call. Its in-order visit takes `0`, the next value.\n\nThe iterator is left pointing at `5`; the right range `[3..4]` comes next.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=4 · mid=2", state: "active" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "used", index: 2, tone: "mint" }],
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
              ],
              caption: "0 collects the finished left subtree",
            },
            { kind: "vars", items: [{ name: "iterator now at", value: "5" }] },
          ],
        },
        {
          title: "Right half: mid = (3 + 4) // 2 = 3",
          body:
            "The right range `[3..4]` splits at `mid = 3`. Its left range `[3..2]` is empty, so `5` is taken right away.\n\nThe remaining range `[4..4]` will take the last value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 4",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "split [] | [4..4]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=3 · hi=4 · mid=3", state: "active" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 3: "found" },
              pointers: [{ name: "used", index: 3, tone: "mint" }],
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
              ],
              caption: "5 becomes 0's right child",
            },
          ],
        },
        {
          title: "Last value: mid = (4 + 4) // 2 = 4",
          body:
            "Finally `[4..4]` takes `9`, the last value. The iterator is exhausted and every node was created in in-order - so the values landed exactly where a BST needs them.\n\nOne pass, O(n) time, only the recursion stack of O(log n).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "4 + 4",
              op: "//",
              right: "2",
              result: "4",
              verdictText: "take the last value",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
                { label: "9", parent: 2, side: "R", state: "found" },
              ],
              caption: "the finished height-balanced BST",
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -10, 5, null, -3, null, 9]",
              sub: "O(n) time · O(log n) space",
            },
          ],
        },
      ],
    },
    {
      id: "index-recursion",
      name: "Index recursion",
      tagline: "Same divide and conquer, but pass lo and hi instead of copying slices - no extra memory per level.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "def build(lo, hi):",
        "    if lo > hi: return None",
        "    mid = (lo + hi) // 2",
        "    root = TreeNode(nums[mid])",
        "    root.left  = build(lo, mid - 1)",
        "    root.right = build(mid + 1, hi)",
        "    return root",
        "return build(0, n - 1)",
      ],
      code: `def sorted_array_to_bst(nums):
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        root = TreeNode(nums[mid])
        root.left = build(lo, mid - 1)
        root.right = build(mid + 1, hi)
        return root
    return build(0, len(nums) - 1)`,
      steps: [
        {
          title: "Entry: build(0, 4)",
          body:
            "The slice version copied `nums[:mid]` and `nums[mid+1:]` at every level. Those copies are pure waste - the values never change - so pass two indices instead.\n\n`lo` and `hi` are inclusive bounds into the original array.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=4", state: "active" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body:
            "Compute the middle of the range first: `mid = (0 + 4) // 2 = 2`, pointing at `nums[2] = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 4",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "mid = 2 → nums[2] = 0",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
          ],
        },
        {
          title: "0 is the root → build(0, 1)",
          body:
            "`root = TreeNode(nums[2]) = 0`. The left range is `[0..1]`, right is `[3..4]`; recurse left first.\n\nNo values were copied - the array stays put and only the bounds moved.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=1", state: "active" },
                { name: "build", args: "lo=0 · hi=4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "found" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [{ label: "0", state: "found" }],
              caption: "root 0 placed",
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body:
            "Inside `[0..1]`: `mid = 0`, so the left range `[0..-1]` is empty and the right range is `[1..1]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "left [] | right [1..1]",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "active", 2: "found" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "active" },
              ],
              caption: "next: -10, the left child of 0",
            },
          ],
        },
        {
          title: "Empty left: 0 > -1 → None",
          body:
            "`build(0, -1)` hits the base case: `lo > hi`, so it returns `None`.\n\nThe frame for `[0..1]` stays waiting until its right side finishes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">",
              right: "-1",
              result: "True",
              verdictText: "empty range → return None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=-1 → None", state: "returning" },
                { name: "build", args: "lo=0 · hi=1 · mid=0", state: "waiting" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right [1..1]: mid = (1 + 1) // 2 = 1",
          body:
            "`-10` was created at `mid = 0`. Its right range is `[1..1]`: `mid = (1 + 1) // 2 = 1`, pointing at `-3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "1 + 1",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "mid = 1 → nums[1] = -3",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "active", 2: "found" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "active" },
              ],
              caption: "next: -3, the right child of -10",
            },
          ],
        },
        {
          title: "-3 returns; -10 gets its right child",
          body:
            "Both children of `-3` are empty ranges, so it returns. `-10` attaches it on the right, then `build(0, 1)` returns `-10`.\n\nThe root's left subtree is complete: `-10 → -3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=1 · hi=1 → -3", state: "returning" },
                { name: "build", args: "lo=0 · hi=1 → -10", state: "returning" },
                { name: "build", args: "lo=0 · hi=4 · mid=2", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
              ],
              caption: "left subtree complete",
            },
            {
              kind: "vars",
              items: [
                { name: "-3", value: "right child of -10", state: "found" },
                { name: "returns", value: "-10" },
              ],
            },
          ],
        },
        {
          title: "Right side: mid = (3 + 4) // 2 = 3",
          body:
            "Back at the root, the right range `[3..4]` computes `mid = 3`, pointing at `5`.\n\nIts left range `[3..2]` is empty, and the right range is `[4..4]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 4",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "mid = 3 → nums[3] = 5",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 3: "active", 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 3 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
                { label: "5", parent: 0, side: "R", state: "active" },
              ],
              caption: "next: 5, the right child of 0",
            },
          ],
        },
        {
          title: "Last node: mid = (4 + 4) // 2 = 4",
          body:
            "`5` is created, then `[4..4]` computes `mid = 4` and creates `9` as the right child of 5.\n\nBoth remaining ranges are empty, so the calls unwind.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "4 + 4",
              op: "//",
              right: "2",
              result: "4",
              verdictText: "mid = 4 → nums[4] = 9",
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "mid", index: 4 }],
              window: { from: 4, to: 4 },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "9", parent: 3, side: "R", state: "found" },
              ],
              caption: "9 completes the tree as 5's right child",
            },
          ],
        },
        {
          title: "Return the root",
          body:
            "Every range is used exactly once and nothing is copied: O(n) time, O(log n) stack space - the optimal bounds.\n\n`0` is returned with left `-10` (right `-3`) and right `5` (right `9`).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=4 → root 0", state: "returning" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "tree",
              label: "BST so far",
              nodes: [
                { label: "0", state: "found" },
                { label: "-10", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "-3", parent: 1, side: "R", state: "found" },
                { label: "9", parent: 2, side: "R", state: "found" },
              ],
              caption: "the finished height-balanced BST",
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -10, 5, null, -3, null, 9]",
              sub: "O(n) time · O(log n) space",
            },
          ],
        },
      ],
    },
  ],
};
