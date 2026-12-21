import type { Lesson } from "../../lib/types";

export const sortedListToBST: Lesson = {
  question: 109,
  statement:
    "Given the `head` of a singly linked list whose values are sorted in ascending order, convert it into a height-balanced binary search tree. A binary tree is height-balanced when the depths of the two subtrees of every node differ by at most one.",
  example: {
    input: "head = [-10, -3, 0, 5, 9]",
    output: "[0, -3, 9, -10, null, 5]",
    explanation: "One valid answer - any height-balanced BST built from these sorted values is accepted.",
  },
  tags: ["Linked List", "Divide and Conquer", "Tree", "Binary Search Tree"],
  approaches: [
    {
      id: "list-to-array",
      name: "Copy into an array",
      tagline: "Walk the list once into a Python list, then reuse the array-to-BST recursion.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "while head:",
        "    values.append(head.val)",
        "    head = head.next",
        "return build(values, 0, len(values) - 1)",
        "def build(values, lo, hi):",
        "    if lo > hi: return None",
        "    mid = (lo + hi) // 2",
        "    root = TreeNode(values[mid])",
        "    root.left  = build(values, lo, mid - 1)",
        "    root.right = build(values, mid + 1, hi)",
        "    return root",
      ],
      code: `def sorted_list_to_bst(head):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    return build(values, 0, len(values) - 1)

def build(values, lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    root = TreeNode(values[mid])
    root.left = build(values, lo, mid - 1)
    root.right = build(values, mid + 1, hi)
    return root`,
      steps: [
        {
          title: "A linked list has no index access",
          body:
            "The simplest route: the list is already sorted, so walk it once and copy the values into a Python list. After that it is exactly problem #108 - build a balanced BST from a sorted array.\n\nStart at the head, `-10`, with an empty `values`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Copy -10, advance head",
          body:
            "Append the current value, then move to the next node: `values = [-10]` and `head` points at `-3`.\n\nThe same two lines repeat until the list runs out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[-10]" },
                { name: "copied", value: "-10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "head is None → the array is ready",
          body:
            "After five copies `head` reaches `None` and the loop ends: `values = [-10, -3, 0, 5, 9]`.\n\nFrom here on the linked list is irrelevant - only the sorted array matters, so the tree builder is #108's index recursion.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[-10, -3, 0, 5, 9]", state: "found" },
                { name: "head", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body:
            "Now the array version runs: the middle index is computed before any node is created - `mid = (0 + 4) // 2 = 2`, pointing at `0`.\n\n`0` will be the root, with `[-10, -3]` on the left and `[5, 9]` on the right.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=4", state: "active" }],
            },
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 4",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "mid = 2 → values[2] = 0",
            },
            {
              kind: "array",
              label: "values",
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
          title: "0 is the root → left [0..1]",
          body:
            "`root = TreeNode(0)`. Recursing left first narrows the range to `[0..1]`.",
          pseudoLine: 10,
          codeLine: 13,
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
              label: "values",
              values: [-10, -3, 0, 5, 9],
              states: { 2: "found" },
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
            "Inside `[0..1]`: `mid = 0`, so `values[0] = -10` becomes this subtree's root.\n\nIts left range `[0..-1]` is empty; the right range is `[1..1]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "mid = 0 → values[0] = -10",
            },
            {
              kind: "array",
              label: "values",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "active", 2: "found" },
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
          title: "Empty left: 0 > -1 → None",
          body:
            "`-10` has no left child. Its right range `[1..1]` creates `-3`, so `build(0, 1)` returns `-10` with `-3` on the right.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">",
              right: "-1",
              result: "True",
              verdictText: "empty range → None",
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
          title: "Right side: mid = (3 + 4) // 2 = 3",
          body:
            "Back at the root, the right range `[3..4]` computes `mid = 3` → `5`. Its right range `[4..4]` then adds `9`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 4",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "mid = 3 → values[3] = 5",
            },
            {
              kind: "array",
              label: "values",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 3 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
          ],
        },
        {
          title: "Return the finished tree",
          body:
            "`[4..4]` adds `9` under `5`, and every call returns. Level order: `[0, -10, 5, null, -3, null, 9]` - LeetCode's sample `[0, -3, 9, -10, null, 5]` is the mirror choice of middle and is equally valid.\n\nO(n) time, but the copied array costs O(n) extra space - which the next approaches avoid.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -10, 5, null, -3, null, 9]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "slow-fast-middle",
      name: "Slow / fast midpoint",
      tagline: "Walk the list with two speeds to find the middle, cut it, recurse on both halves.",
      time: "O(n log n)",
      space: "O(log n)",
      pseudocode: [
        "def build(head):",
        "    if head is None: return None",
        "    if head.next is None: return TreeNode(head.val)",
        "    prev, slow, fast = None, head, head",
        "    while fast and fast.next:",
        "        prev, slow, fast = slow, slow.next, fast.next.next",
        "    prev.next = None            # cut before slow",
        "    root = TreeNode(slow.val)    # slow is the middle",
        "    root.left  = build(head)",
        "    root.right = build(slow.next)",
        "    return root",
      ],
      code: `def sorted_list_to_bst(head):
    if not head:
        return None
    if not head.next:
        return TreeNode(head.val)
    prev, slow, fast = None, head, head
    while fast and fast.next:
        prev, slow, fast = slow, slow.next, fast.next.next
    prev.next = None
    root = TreeNode(slow.val)
    root.left = sorted_list_to_bst(head)
    root.right = sorted_list_to_bst(slow.next)
    return root`,
      steps: [
        {
          title: "Two speeds find the middle",
          body:
            "Without index access the middle has to be walked to. `slow` moves one node per round, `fast` moves two - when `fast` runs out, `slow` is standing on the middle.\n\n`prev` trails `slow` so the list can be cut in half afterwards. All three start at the head.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "head = [-10, -3, 0, 5, 9]", state: "active" }],
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Round 1: fast and fast.next both exist",
          body:
            "Before moving, check the loop condition: `fast` is `-10` and `fast.next` is `-3`, both non-None - so another round happens.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "fast",
              op: "and",
              right: "fast.next",
              result: "truthy",
              verdictText: "keep walking",
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Move: slow 1, fast 2",
          body:
            "One assignment moves all three pointers: `prev` takes `slow`'s old spot, `slow` takes one step, `fast` takes two.\n\n`slow` is on `-3`, `fast` on `0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 2: fast.next exists",
          body:
            "`fast` is now `0` and `fast.next` is `5` - still non-None, so the loop repeats.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "fast",
              op: "and",
              right: "fast.next",
              result: "truthy",
              verdictText: "keep walking",
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Move: slow 2, fast 4",
          body:
            "`slow` steps onto `0`, `fast` jumps to `9`, and `prev` lands on `-3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "visited", 1: "visited", 2: "active", 4: "compare" },
              pointers: [
                { name: "prev", index: 1, tone: "muted" },
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "fast.next is None → stop",
          body:
            "`fast` is `9` and `fast.next` is `None`, so the condition is false. The loop ends with `slow` on `0` - the exact middle of five nodes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "fast.next",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "loop ends - slow is the middle",
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 2: "found", 4: "active" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Cut: prev.next = None",
          body:
            "Severing `-3 → 0` turns one list into two: `[-10, -3]` and `[5, 9]`. `0` becomes the root and each half is solved recursively.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head (now two lists)",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active", 1: "active", 2: "found", 3: "muted", 4: "muted" },
              pointers: [
                { name: "prev", index: 1, tone: "muted" },
                { name: "slow", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "0", state: "found" },
                { name: "left list", value: "[-10, -3]" },
                { name: "right list", value: "[5, 9]" },
              ],
            },
          ],
        },
        {
          title: "Left list: slow lands on -3",
          body:
            "In `[-10, -3]` one round puts `slow` on `-3` and `fast` past the end. Cutting at `prev = -10` leaves `[-10]` and `[]`.\n\nSo `-3` gets `-10` as its left child.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "head = [-10, -3]", state: "active" },
                { name: "build", args: "head = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "left list",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "slow", index: 1 },
              ],
            },
          ],
        },
        {
          title: "Right list: slow lands on 9",
          body:
            "In `[5, 9]` one round puts `slow` on `9`; cutting at `5` leaves `[5]` and `[]`. A single node hits the base case `head.next is None` and returns `TreeNode(5)`.\n\nSo `9` gets `5` as its left child.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "head = [5, 9]", state: "active" },
                { name: "build", args: "head = [-10, -3, 0, 5, 9]", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "right list",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "found" },
              pointers: [
                { name: "prev", index: 3, tone: "muted" },
                { name: "slow", index: 4 },
              ],
            },
          ],
        },
        {
          title: "Return the middle-rooted tree",
          body:
            "Every level scans its whole segment to find the middle: n + 2·(n/2) + 4·(n/4) + ... = O(n log n) work. Only the recursion stack is extra: O(log n).\n\nLevel order: `[0, -3, 9, -10, null, 5]` - exactly LeetCode's sample.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "root", value: "0", state: "found" },
                { name: "left subtree", value: "-3 with child -10" },
                { name: "right subtree", value: "9 with child 5" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -3, 9, -10, null, 5]",
              sub: "O(n log n) time · O(log n) space",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-fill",
      name: "In-order fill",
      tagline: "Count the nodes, build the shape from indices, and consume the list during an in-order walk.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "length = count of nodes",
        "def build(lo, hi):          # hi is exclusive",
        "    if lo >= hi: return None",
        "    mid = (lo + hi) // 2",
        "    left = build(lo, mid)   # left subtree first",
        "    root = TreeNode(head.val)",
        "    head = head.next       # consume one value",
        "    root.left = left",
        "    root.right = build(mid + 1, hi)",
        "    return root",
        "return build(0, length)",
      ],
      code: `def sorted_list_to_bst(head):
    length, node = 0, head
    while node:
        length += 1
        node = node.next

    def build(lo, hi):
        nonlocal head
        if lo >= hi:
            return None
        mid = (lo + hi) // 2
        left = build(lo, mid)
        root = TreeNode(head.val)
        head = head.next
        root.left = left
        root.right = build(mid + 1, hi)
        return root

    return build(0, length)`,
      steps: [
        {
          title: "Count the nodes: 5",
          body:
            "The optimal approach neither copies the list nor rescans segments. First count the nodes - the count defines the index range `[0, 5)`.\n\nA separate `node` does the walking; `head` is left untouched for later.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "5", state: "found" },
                { name: "node", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "build(0, 5): mid = (0 + 5) // 2 = 2",
          body:
            "`hi` is exclusive, so `mid = (0 + 5) // 2 = 2` splits the range into `[0, 2)` - two nodes - and `[3, 5)` - two nodes.\n\nThe middle index is computed first; no value is taken yet.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 5",
              op: "//",
              right: "2",
              result: "2",
              verdictText: "left [0, 2) · right [3, 5)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "lo=0 · hi=5", state: "active" }],
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
          ],
        },
        {
          title: "Left first: build(0, 2) → mid = 1",
          body:
            "In-order visits the left subtree before the node, so recurse into `[0, 2)` first. Its `mid = (0 + 2) // 2 = 1`.\n\nNothing has been consumed from the list yet - the shape is being decided.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 2",
              op: "//",
              right: "2",
              result: "1",
              verdictText: "left [0, 1) · right [2, 2)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=2", state: "active" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left again: build(0, 1) → mid = 0",
          body:
            "Deeper: `[0, 1)` has `mid = 0`, so its left range is `[0, 0)` - empty - and its right range is `[1, 1)`.\n\nThis is the leftmost node of all, so it will take the very first value.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "0 + 1",
              op: "//",
              right: "2",
              result: "0",
              verdictText: "left [0, 0) · right [1, 1)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=1", state: "active" },
                { name: "build", args: "lo=0 · hi=2 · mid=1", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "[0, 0) is empty → None",
          body:
            "`lo >= hi` is `0 >= 0` - True - so the base case returns `None` immediately. This is the left child of the node at mid 0.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "0",
              result: "True",
              verdictText: "empty range → return None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=0 → None", state: "returning" },
                { name: "build", args: "lo=0 · hi=1 · mid=0", state: "waiting" },
                { name: "build", args: "lo=0 · hi=2 · mid=1", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take the first value: -10",
          body:
            "The visit finally reaches the node at mid 0: `root = TreeNode(head.val) = -10`, then `head = head.next` moves to `-3`.\n\nAn in-order walk of a BST is sorted, so handing out the sorted list in this order is exactly right.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=0 · hi=1 · mid=0", state: "active" },
                { name: "build", args: "lo=0 · hi=2 · mid=1", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "vars", items: [{ name: "took", value: "-10", state: "found" }] },
          ],
        },
        {
          title: "Back at mid 1: take -3",
          body:
            "`[1, 1)` is empty, so the visit returns to mid 1 and consumes `-3`; `-10` becomes its left child and `head` moves to `0`.\n\n`build(0, 2)` returns `-3` to the root call.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "took", value: "-3", state: "found" },
                { name: "left child", value: "-10" },
              ],
            },
          ],
        },
        {
          title: "Back at mid 2: take 0",
          body:
            "The root call's turn arrives: `0` is consumed and `head` moves to `5`. The right range `[3, 5)` remains.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
            { kind: "vars", items: [{ name: "took", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Right [3, 5): mid = (3 + 5) // 2 = 4",
          body:
            "The right side splits at `mid = 4`: left range `[3, 4)`, right range `[4, 5)`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 5",
              op: "//",
              right: "2",
              result: "4",
              verdictText: "left [3, 4) · right [4, 5)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=3 · hi=5", state: "active" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left [3, 4): mid = (3 + 4) // 2 = 3",
          body:
            "The range `[3, 4)` splits at `mid = 3`. Its own left range `[3, 3)` is empty, so the visit takes `5` right after.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi) // 2",
              left: "3 + 4",
              op: "//",
              right: "2",
              result: "3",
              verdictText: "left [3, 3) · right [4, 4)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "lo=3 · hi=4", state: "active" },
                { name: "build", args: "lo=3 · hi=5 · mid=4", state: "waiting" },
                { name: "build", args: "lo=0 · hi=5 · mid=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 5; head → 9",
          body:
            "The empty left range returns `None`, so the node at mid 3 comes next: `5` is consumed and `head` moves to `9`.\n\nThe right range `[4, 4)` is empty too, so `build(3, 4)` returns `5`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "head", index: 4 }],
            },
            { kind: "vars", items: [{ name: "took", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Back at mid 4: take 9 → done",
          body:
            "The last node consumes `9`; `head` becomes `None` and the list is fully used. Every node was created in in-order, so the values are placed exactly where a BST needs them.\n\nEach node is visited once: O(n) time, O(log n) stack space.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [-10, -3, 0, 5, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "took", value: "9", state: "found" },
                { name: "head", value: "None", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, -3, 9, -10, null, 5]",
              sub: "O(n) time · O(log n) space",
            },
          ],
        },
      ],
    },
  ],
};
