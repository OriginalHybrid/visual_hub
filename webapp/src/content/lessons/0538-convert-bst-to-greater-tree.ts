import type { Lesson } from "../../lib/types";

export const convertBSTToGreaterTree: Lesson = {
  question: 538,
  statement:
    "Given the `root` of a binary search tree, convert it into a Greater Tree: every node's value becomes its original value plus the sum of all values greater than it in the original BST. Return the modified root.",
  example: {
    input: "root = [4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8]",
    output: "[30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]",
    explanation:
      "Sorted values are 0, 1, 2, 3, 4, 5, 6, 7, 8. Node 4 becomes 4 + 5 + 6 + 7 + 8 = 30, while 8 - the largest - stays 8.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "sum-greater-brute",
      name: "For each node, add all bigger values",
      tagline: "Snapshot every value, then for each node add the sum of the ones larger than it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "values = every node value (any order)",
        "def apply(node):",
        "    if node is None: return",
        "    bigger = sum of values > node.val",
        "    node.val = node.val + bigger",
        "    apply(node.left); apply(node.right)",
        "apply(root)",
        "return root",
      ],
      code: `def convert_bst(root):
    values = []
    def collect(node):
        if node:
            values.append(node.val)
            collect(node.left)
            collect(node.right)
    collect(root)
    def apply(node):
        if node:
            bigger = sum(v for v in values if v > node.val)
            node.val += bigger
            apply(node.left)
            apply(node.right)
    apply(root)
    return root`,
      steps: [
        {
          title: "Collect every value first",
          body:
            "The tree is given level-order: root 4, children 1 and 6, and so on down to 8 at index 14.\n\nFirst pass: copy every value into a list. Order does not matter yet - this list is the original snapshot we will query.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 10: "visited", 14: "visited" },
              caption: "index 2 = 6 · index 6 = 7 · index 14 = 8",
            },
            {
              kind: "array",
              label: "values",
              values: [4, 1, 0, 2, 3, 6, 5, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
              caption: "preorder copy - the originals, never mutated",
            },
          ],
        },
        {
          title: "Node 4: which values are bigger?",
          body:
            "For each node the new value is `node.val + sum of all values greater than it`. For 4, the bigger values are 6, 5, 7 and 8.\n\nSum them: 6 + 5 + 7 + 8 = 26. Nothing is assigned yet.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 1, 0, 2, 3, 6, 5, 7, 8],
              states: { 0: "active", 5: "compare", 6: "compare", 7: "compare", 8: "compare" },
              caption: "4 is the node · the compare cells are every value > 4",
            },
            {
              kind: "hash",
              label: "values > 4",
              entries: [
                { key: "6", value: "+6" },
                { key: "5", value: "+5" },
                { key: "7", value: "+7" },
                { key: "8", value: "+8" },
              ],
            },
            { kind: "vars", items: [{ name: "bigger", value: "26", state: "found" }] },
          ],
        },
        {
          title: "Assign 4: 4 + 26 = 30",
          body:
            "Now use the computed sum: `node.val += bigger` → `4 + 26 = 30`. The root cell is overwritten in place.\n\nThe `values` list still holds the original 4 - it is a snapshot, so later nodes sum the right numbers.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the snapshot matters",
            text: "If apply read from the tree instead of the list, the 30 we just wrote would leak into every later sum. The copy keeps every query using original values.",
          },
          visual: [
            { kind: "calc", left: "4", op: "+", right: "26", result: "30" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found" },
              caption: "root updated in place",
            },
          ],
        },
        {
          title: "Node 1: bigger values sum to 35",
          body:
            "Preorder moves to 1. Values greater than 1: 4, 2, 3, 6, 5, 7, 8.\n\n4 + 2 + 3 + 6 + 5 + 7 + 8 = 35 - the original 4, not the 30 in the tree.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [4, 1, 0, 2, 3, 6, 5, 7, 8],
              states: { 0: "compare", 1: "active", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "compare", 8: "compare" },
              caption: "1 is the node · every other value except 0 is bigger",
            },
            { kind: "vars", items: [{ name: "bigger", value: "35", state: "found" }] },
          ],
        },
        {
          title: "Assign 1: 1 + 35 = 36",
          body:
            "`1 + 35 = 36`. Node 1 is the second-smallest, so almost every value counts toward it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "35", result: "36" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 36, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Assign 0: 0 + 36 = 36",
          body:
            "Next is 0, the smallest node - every other value is greater and they sum to 36.\n\n`0 + 36 = 36`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "36", result: "36" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 36, 6, 36, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found", 1: "found", 3: "found" },
            },
          ],
        },
        {
          title: "The rest repeats - return",
          body:
            "The same double loop finishes the remaining nodes: 2 → 35, 3 → 33, 6 → 21, 5 → 26, 7 → 15 - and 8, with nothing greater, stays 8.\n\nEach of the n nodes scans the n values: O(n²) time.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "greater tree",
              values: [30, 36, 21, 36, 35, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 10: "found", 14: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-inorder",
      name: "Reverse inorder + running sum",
      tagline: "Visit right → node → left while carrying a total: when a node is reached, the total is already the sum of everything bigger.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "def convert(node, total):",
        "    if node is None: return total",
        "    total = convert(node.right, total)",
        "    total = total + node.val",
        "    node.val = total",
        "    total = convert(node.left, total)",
        "    return total",
        "convert(root, 0)",
        "return root",
      ],
      code: `def convert_bst(root):
    def convert(node, total):
        if not node:
            return total
        total = convert(node.right, total)
        total += node.val
        node.val = total
        total = convert(node.left, total)
        return total
    convert(root, 0)
    return root`,
      steps: [
        {
          title: "Dive right: 4 → 6 → 7 → 8",
          body:
            "Key BST fact: inorder gives sorted order, so **reverse** inorder gives values from largest to smallest. Walk right → node → left while carrying a running `total`: when a node is reached, `total` already holds the sum of everything greater.\n\nStart at 4: it has a right child 6, 6 has 7, 7 has 8 - so four frames stack up before anything is added. The total grows only on the way back up.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "active", 6: "active", 14: "active" },
              caption: "index 0 = 4 · index 2 = 6 · index 6 = 7 · index 14 = 8",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert", args: "node=8 · total=0", state: "active" },
                { name: "convert", args: "node=7 · total=0", state: "waiting" },
                { name: "convert", args: "node=6 · total=0", state: "waiting" },
                { name: "convert", args: "node=4 · total=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "8 has no right child: total = 0 + 8",
          body:
            "8 is the largest value, so its right child is None: `convert(None, 0)` returns 0 unchanged.\n\nNow compute the running sum: `0 + 8 = 8`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "active", 6: "active", 14: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "8.val = 8, then left is None",
          body:
            "Assign `node.val = total` → 8 keeps its value (the maximum's Greater value is itself). Then recurse left, which is None and returns 8.\n\nFrame 8 pops with `total = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "active", 6: "active", 14: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert", args: "node=7 · total=8", state: "active" },
                { name: "convert", args: "node=6 · waits for 7", state: "waiting" },
                { name: "convert", args: "node=4 · waits for 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7: total = 8 + 7 = 15",
          body:
            "The returned 8 becomes 7's starting total. Add the node itself: `8 + 7 = 15`, assign 15, then 7's left child is None.\n\nOne value, one addition, one assignment - that is the whole visit.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "8", op: "+", right: "7", result: "15" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "active", 6: "found", 14: "found" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "convert", args: "node=6 · total=15", state: "active" }, { name: "convert", args: "node=4 · waits", state: "waiting" }] },
          ],
        },
        {
          title: "6: total = 15 + 6 = 21",
          body:
            "Back in 6 with `total = 15`: `15 + 6 = 21`, so 6 becomes 21.\n\nAfter this, 6's left child 5 is converted with total 21.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "15", op: "+", right: "6", result: "21" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 21, 0, 2, 5, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "found", 6: "found", 14: "found" },
            },
          ],
        },
        {
          title: "5: total = 21 + 5 = 26",
          body:
            "5 has no right child, so it is visited immediately: `21 + 5 = 26`.\n\nIts left child is None, so 26 is returned to 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "21", op: "+", right: "5", result: "26" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 21, 0, 2, 26, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "found", 5: "found", 6: "found", 14: "found" },
            },
          ],
        },
        {
          title: "4: total = 26 + 4 = 30",
          body:
            "6's subtree returns 26, and now the original 4 gets its turn: `26 + 4 = 30`.\n\nEverything bigger than 4 was already counted - that is exactly the Greater value.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "26", op: "+", right: "4", result: "30" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 2, 26, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found", 2: "found", 5: "found", 6: "found", 14: "found" },
            },
          ],
        },
        {
          title: "Left subtree: dive to 3",
          body:
            "4's left child 1 is converted with `total = 30`. Same rule again - go right first: 1 → 2 → 3, so 3 is visited before 2 and 1.\n\nEvery frame below already knows the sum of everything greater than its subtree.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 2, 26, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found", 1: "visited", 4: "visited", 10: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert", args: "node=3 · total=30", state: "active" },
                { name: "convert", args: "node=2 · waits", state: "waiting" },
                { name: "convert", args: "node=1 · waits", state: "waiting" },
                { name: "convert", args: "node=4 · waits", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3: total = 30 + 3 = 33",
          body:
            "3 has no right child: `30 + 3 = 33`, assign 33, left is None → return 33.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "30", op: "+", right: "3", result: "33" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 2, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 0: "found", 10: "found" },
            },
          ],
        },
        {
          title: "2: total = 33 + 2 = 35",
          body:
            "33 flows back to 2: `33 + 2 = 35`.\n\nNotice the order: each node is added only after its whole right subtree has been folded into the total.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "33", op: "+", right: "2", result: "35" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 35, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 0: "found", 4: "found", 10: "found" },
            },
          ],
        },
        {
          title: "1: 35 + 1 = 36, then 0: 36 + 0 = 36",
          body:
            "1 receives 35: `35 + 1 = 36`. Then its left child 0 is the last node - everything else is already summed, so `36 + 0 = 36`.\n\nThe total 36 returns all the way up. Every node was visited exactly once: O(n) time, O(h) stack.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "35", op: "+", right: "1", result: "36" },
            { kind: "calc", left: "36", op: "+", right: "0", result: "36" },
            {
              kind: "array",
              label: "greater tree",
              values: [30, 36, 21, 36, 35, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 10: "found", 14: "found" },
            },
          ],
        },
        {
          title: "Return the tree",
          body:
            "`convert(root, 0)` has finished and `root` is returned - the tree now reads like the expected output.\n\nTime O(n): one visit per node. Space O(h): the recursion depth, which is the tree height.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-inorder-stack",
      name: "Iterative reverse inorder",
      tagline: "The same running sum with an explicit stack - no recursion limit on a deep tree.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total, stack, node = 0, [], root",
        "while node or stack:",
        "    while node:",
        "        stack.append(node)",
        "        node = node.right",
        "    node = stack.pop()",
        "    total = total + node.val",
        "    node.val = total",
        "    node = node.left",
        "return root",
      ],
      code: `def convert_bst(root):
    total, stack = 0, []
    node = root
    while node or stack:
        while node:
            stack.append(node)
            node = node.right
        node = stack.pop()
        total += node.val
        node.val = total
        node = node.left
    return root`,
      steps: [
        {
          title: "Dive right: push 4, 6, 7, 8",
          body:
            "The recursion's call stack becomes an explicit list. Inner loop: while `node` exists, push it and move right - so the first node popped is the largest.\n\nFrom 4: push 4 → 6 → 7 → 8, then `8.right` is None and the dive stops.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "active", 2: "active", 6: "active", 14: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "6" }, { value: "7" }, { value: "8", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 8 - the largest",
          body:
            "The dive is over, so pop the top: 8. It is the biggest unvisited node, exactly the one reverse inorder should handle first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "6" }, { value: "7" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "popped", value: "8", state: "active" }] },
          ],
        },
        {
          title: "total = 0 + 8 = 8",
          body:
            "Add the popped value to the running total: `0 + 8 = 8`.\n\nThis total is the sum of everything already visited - all of it greater than any node still to come.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
          ],
        },
        {
          title: "8.val = 8, then move left",
          body:
            "Assign the total, then continue with `node = 8.left = None`. The stack still holds 4, 6, 7 - the outer loop keeps going.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 7, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 14: "found" },
            },
            { kind: "vars", items: [{ name: "8.val", value: "8" }, { name: "node", value: "None" }] },
          ],
        },
        {
          title: "Pop 7: total = 8 + 7 = 15",
          body:
            "Pop 7, then add: `8 + 7 = 15`, and assign `7.val = 15`. Its left child is None, so the next pop follows immediately.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "+", right: "7", result: "15" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 6, 0, 2, 5, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 6: "found", 14: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "6" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 6: 15 + 6 = 21",
          body:
            "`15 + 6 = 21`, so 6 becomes 21. Then `node = 6.left = 5`, and the inner dive pushes 5 onto the stack.\n\nThe two loops together reproduce the recursion exactly.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "15", op: "+", right: "6", result: "21" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 21, 0, 2, 5, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 2: "found", 6: "found", 14: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 5: 21 + 5 = 26",
          body: "`21 + 5 = 26` → `5.val = 26`. Its left child is None.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "21", op: "+", right: "5", result: "26" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 1, 21, 0, 2, 26, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 2: "found", 5: "found", 6: "found", 14: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 4: 26 + 4 = 30, dive left",
          body:
            "`26 + 4 = 30` → `4.val = 30`. Then `node = 4.left = 1` and the dive pushes 1, 2, 3.\n\nSame sum the recursive version produced, without a single nested Python call.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "26", op: "+", right: "4", result: "30" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 2, 26, 15, "null", "null", "null", 3, "null", "null", "null", 8],
              states: { 0: "found", 2: "found", 5: "found", 6: "found", 14: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 3 → 33, then 2 → 35",
          body:
            "Pop 3: `30 + 3 = 33`. Pop 2: `33 + 2 = 35`.\n\nEach pop pairs the current total with the node's value - the same two lines, again and again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "3", left: "30", op: "+", right: "3", result: "33" },
            { kind: "calc", label: "2", left: "33", op: "+", right: "2", result: "35" },
            {
              kind: "array",
              label: "tree (level order)",
              values: [30, 1, 21, 0, 35, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 4: "found", 10: "found" },
            },
          ],
        },
        {
          title: "Pop 1 → 36, push 0, pop 0 → 36",
          body:
            "Pop 1: `35 + 1 = 36`. Its left child 0 is pushed and popped at once: `36 + 0 = 36`.\n\nStack empty, node None - the loop ends.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "1", left: "35", op: "+", right: "1", result: "36" },
            { kind: "calc", label: "0", left: "36", op: "+", right: "0", result: "36" },
            {
              kind: "array",
              label: "greater tree",
              values: [30, 36, 21, 36, 35, 26, 15, "null", "null", "null", 33, "null", "null", "null", 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 10: "found", 14: "found" },
            },
          ],
        },
        {
          title: "Return the tree",
          body:
            "Every node is pushed once and popped once, so the loop is O(n). The stack holds at most one root-to-leaf path: O(h) space - and unlike recursion, it survives a 10,000-node skewed tree.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]",
              sub: "O(n) time · O(h) space · iterative",
            },
          ],
        },
      ],
    },
  ],
};
