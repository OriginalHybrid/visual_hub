import type { Lesson } from "../../lib/types";

export const maximumBinaryTree: Lesson = {
  question: 654,
  statement:
    "Given an integer array `nums` with no duplicates, build a **maximum binary tree**: the root is the maximum of `nums`, the left subtree is the maximum tree of the prefix before it, and the right subtree is the maximum tree of the suffix after it. Return the root.",
  example: {
    input: "nums = [3,2,1,6,0,5]",
    output: "[6,3,5,null,2,0,null,null,1]",
    explanation: "6 is the maximum → root. Left [3,2,1] → 3 with the right chain 2 → 1. Right [0,5] → 5 with left child 0.",
  },
  tags: ["Array", "Tree", "Binary Tree", "Divide and Conquer", "Monotonic Stack"],
  approaches: [
    {
      id: "recursive-max-split",
      name: "Recursive max split",
      tagline: "Find the max of each range, make it a node, and recurse on both sides of it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "def build(lo, hi):",
        "    if lo > hi: return None",
        "    best = lo",
        "    for i in range(lo, hi + 1):",
        "        if nums[i] > nums[best]: best = i",
        "    node = TreeNode(nums[best])",
        "    node.left  = build(lo, best - 1)",
        "    node.right = build(best + 1, hi)",
        "    return node",
        "return build(0, len(nums) - 1)",
      ],
      code: `def construct_maximum_binary_tree(nums):
    def build(lo, hi):
        if lo > hi:
            return None
        best = lo
        for i in range(lo, hi + 1):
            if nums[i] > nums[best]:
                best = i
        node = TreeNode(nums[best])
        node.left = build(lo, best - 1)
        node.right = build(best + 1, hi)
        return node

    return build(0, len(nums) - 1)`,
      steps: [
        {
          title: "Start with the whole array",
          body:
            "`build(lo, hi)` is responsible for one range. The maximum inside the range must be its root: every other value is smaller, so it belongs in the left or right subtree.\n\nFirst call: `build(0, 5)` - the whole array, highlighted below.",
          pseudoLine: 1,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 0, to: 5 },
              caption: "lo = 0 · hi = 5 - the range this call owns",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(0, 5)", args: "lo=0, hi=5", state: "active" }],
            },
          ],
        },
        {
          title: "Scan [0..5] → max 6",
          body:
            "`best` starts at `lo = 0` (value 3). Walking right, the value 6 at index 3 beats everything, so `best` becomes 3.\n\nNothing is created yet - we have only computed where the maximum lives.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 0, to: 5 },
              states: { 0: "visited", 3: "active" },
              pointers: [{ name: "best", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best index", value: "3" },
                { name: "best value", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "6 becomes the root",
          body:
            "Since 6 is the maximum, it cannot sit below anything else in this range - it is the root. The range splits at index 3: `[0..2]` goes left, `[4..5]` goes right.\n\nThe left half is called first, so the right half waits on the stack.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "compare", 5: "compare" },
              caption: "left range [0..2] · right range [4..5]",
            },
            { kind: "vars", items: [{ name: "node", value: "6", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 2)", args: "left", state: "active" },
                { name: "build(0, 5)", args: "root = 6 · right pending", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Scan [0..2] → max 3",
          body:
            "Inside the left range the values are 3, 2, 1. `best` never leaves index 0 - 3 is already the largest.\n\nSo 3 is the local maximum, and it will be the left child of 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "muted", 2: "muted", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "best", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best index", value: "0" },
                { name: "best value", value: "3", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(0, 2)", args: "lo=0, hi=2", state: "active" },
                { name: "build(0, 5)", args: "root = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 → left child; recurse right",
          body:
            "Attach `6.left = 3`. The left range of 3 is `[0..-1]` - empty, so it returns None. Its right range `[1..2]` is the next call.\n\nEvery range splits at its maximum, which is exactly what makes this a Cartesian tree.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 1, to: 2 },
              states: { 0: "found", 1: "compare", 2: "compare", 3: "out", 4: "out", 5: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "6.left", value: "3", state: "new" },
                { name: "3.left", value: "None", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(1, 2)", args: "right of 3", state: "active" },
                { name: "build(0, 5)", args: "root = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Scan [1..2] → max 2",
          body:
            "Range values 2, 1 → `best` is index 1 with value 2.\n\n2 becomes the root of this range, so it will hang off 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "muted", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "best", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best index", value: "1" },
                { name: "best value", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 → right child of 3",
          body:
            "Attach `3.right = 2`, then recurse into `[2..2]` for 2's right side. Its left range `[1..0]` is empty.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "found", 2: "active", 3: "out", 4: "out", 5: "out" },
            },
            { kind: "vars", items: [{ name: "3.right", value: "2", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(2, 2)", args: "right of 2", state: "active" },
                { name: "build(0, 5)", args: "root = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Single value: max is 1",
          body:
            "`[2..2]` has one candidate, so `nums[2] = 1` is trivially the maximum. It becomes `2.right`.\n\nWith that, the entire left side of 6 is finished.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "out", 5: "out" },
            },
            { kind: "vars", items: [{ name: "2.right", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(2, 2)", args: "lo == hi", state: "returning" }],
            },
          ],
        },
        {
          title: "Scan [4..5] → max 5",
          body:
            "Now the right call of 6: values 0, 5 → `best` is index 5 with value 5.\n\n5 becomes the root of `[4..5]`, so it will be the right child of 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 4, to: 5 },
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "muted", 5: "active" },
              pointers: [{ name: "best", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best index", value: "5" },
                { name: "best value", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5 → right child of 6",
          body:
            "Attach `6.right = 5`, then recurse into `[4..4]` for 5's left side. `[6..5]` is empty, so 5 has no right child.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              window: { from: 4, to: 4 },
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "active", 5: "found" },
            },
            { kind: "vars", items: [{ name: "6.right", value: "5", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build(4, 4)", args: "left of 5", state: "active" },
                { name: "build(0, 5)", args: "root = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Single value: 0 → left of 5",
          body:
            "`[4..4]` holds only 0, attached as `5.left`. Every range is now empty, so all waiting calls return their nodes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "5.left", value: "0", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build(4, 4)", args: "lo == hi", state: "returning" }],
            },
          ],
        },
        {
          title: "The finished tree",
          body:
            "Read it level by level: 6; then 3 and 5; then 2 and 0; then 1. Missing children simply have no edge.\n\nThe cost: every level rescans its ranges. A sorted array gives n + (n−1) + ... work, which is O(n²).",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the built tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "3", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 3, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[6,3,5,null,2,0,null,null,1]",
              sub: "the root node 6",
            },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep a decreasing stack of subtree roots; a new value pops everything smaller and adopts the last pop as its left child.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for num in nums:",
        "    node = TreeNode(num)",
        "    while stack and stack[-1].val < num:",
        "        node.left = stack.pop()",
        "    if stack:",
        "        stack[-1].right = node",
        "    stack.append(node)",
        "return stack[0]",
      ],
      code: `def construct_maximum_binary_tree(nums):
    stack = []
    for num in nums:
        node = TreeNode(num)
        while stack and stack[-1].val < num:
            node.left = stack.pop()
        if stack:
            stack[-1].right = node
        stack.append(node)
    return stack[0]`,
      steps: [
        {
          title: "3 arrives: stack empty → push",
          body:
            "The stack keeps a chain of roots whose values **decrease** from bottom to top - each one is the right child of the one below. A new value bigger than the top must become its parent.\n\n3 arrives first: nothing to compare with, so it is simply pushed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "2 and 1 are both smaller",
          body:
            "Next are 2 and 1. Compare each with the stack top: `2 > 3` is false, and after pushing 2, `1 > 2` is false too.\n\nNo pops - both will simply stack on top of the chain.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False" },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "Chain them: 3.right = 2, 2.right = 1",
          body:
            "Since nothing was popped, each new node becomes the **right child** of the previous top: `3.right = 2`, then `2.right = 1`. Each node is pushed in turn.\n\nThe stack is now one right-leaning chain: [3, 2, 1].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "2" }, { value: "1", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "3.right", value: "2", state: "new" },
                { name: "2.right", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "6 is bigger than all of them",
          body:
            "Now 6 arrives. Compare with the top first: `6 > 1` → true, so 1 cannot stay. Then `6 > 2` and `6 > 3` are true as well.\n\nAll comparisons are computed first - one pop per true result comes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3", state: "compare" }, { value: "2", state: "compare" }, { value: "1", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "6", op: ">", right: "1", result: "True" },
            { kind: "calc", left: "6", op: ">", right: "2", result: "True" },
            { kind: "calc", left: "6", op: ">", right: "3", result: "True" },
          ],
        },
        {
          title: "Pop all three → 6.left = 3",
          body:
            "Each pop assigns the popped node to `6.left`, so the assignment is overwritten: first 1, then 2, finally 3. The last popped is the largest and already contains the others (`3.right = 2`, `2.right = 1`) - so `6.left = 3` is the whole left subtree.\n\nThe stack is empty: 6 has no parent, it is the new root. Push it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "6", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "6.left", value: "3", state: "new" },
                { name: "popped", value: "1, 2, 3" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
          ],
        },
        {
          title: "0 vs 6: no pop",
          body:
            "`0 > 6` is false, so the while loop stops immediately - 6 stays on the stack.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "6" }], topLabel: "top" },
            { kind: "calc", left: "0", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "6.right = 0; push 0",
          body:
            "With 6 still on the stack, 0 is attached as its right child and pushed. Stack: [6, 0].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "6" }, { value: "0", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "6.right", value: "0", state: "new" }] },
          ],
        },
        {
          title: "5 vs 0 and 6",
          body:
            "5 arrives. `5 > 0` → true: 0 must be popped. But `5 > 6` → false: 6 stays. The while loop will run exactly once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 6, 0, 5],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "6" }, { value: "0" }], topLabel: "top" },
            { kind: "calc", left: "5", op: ">", right: "0", result: "True" },
            { kind: "calc", left: "5", op: ">", right: "6", result: "False" },
          ],
        },
        {
          title: "Pop 0 → 5.left = 0",
          body: "The single pop makes 0 the left child of 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "6" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "5.left", value: "0", state: "new" }] },
          ],
        },
        {
          title: "6.right = 5; push 5",
          body:
            "6 is still below on the stack, so 5 becomes its new right child - replacing 0, which now lives inside 5. Push 5: stack [6, 5].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "6" }, { value: "5", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "6.right", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Return stack[0] = 6",
          body:
            "The array is fully processed. The bottom of the stack is the root of the finished tree - every other node was attached under it.\n\nEach element is pushed once and popped at most once, so the whole build is O(n).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the built tree",
              nodes: [
                { label: "6", state: "found" },
                { label: "3", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 3, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6 (root)",
              sub: "level order: [6,3,5,null,2,0,null,null,1]",
            },
          ],
        },
      ],
    },
  ],
};
