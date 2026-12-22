import type { Lesson } from "../../lib/types";

export const bstToGst: Lesson = {
  question: 1038,
  statement:
    "Given the `root` of a binary search tree, turn it into a greater sum tree: every node's new value is the sum of all original values that are greater than or equal to it. Return the root.",
  example: {
    input: "root = [4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]",
    output: "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
    explanation: "4 becomes 4+5+6+7+8 = 30, 1 becomes 1+2+...+8 = 36, and the largest node 8 stays 8.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Collect every value, then rescan the list for each node and add the values that are at least as large.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "collect(root)                  # inorder → sorted in a BST",
        "def rewrite(node):",
        "    if node is None: return",
        "    node.val = sum(v for v in values if v >= node.val)",
        "    rewrite(node.left)",
        "    rewrite(node.right)",
        "rewrite(root)",
        "return root",
      ],
      code: `def bst_to_gst(root):
    values = []
    def collect(node):
        if node is None:
            return
        collect(node.left)
        values.append(node.val)
        collect(node.right)
    collect(root)
    def rewrite(node):
        if node is None:
            return
        node.val = sum(v for v in values if v >= node.val)
        rewrite(node.left)
        rewrite(node.right)
    rewrite(root)
    return root`,
      steps: [
        {
          title: "Collect every value",
          body:
            "The most literal solution: first gather all values, then for each node add up the ones that are ≥ it.\n\nAn inorder walk of a BST visits values in ascending order, so `values` comes out as [0, 1, 2, 3, 4, 5, 6, 7, 8] with no sorting needed.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "0", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 4, side: "R", state: "visited" },
                { label: "8", parent: 6, side: "R", state: "visited" },
              ],
              caption: "4 is the root · 6 its right child · 8 below 7",
            },
            {
              kind: "array",
              label: "values (inorder)",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "sorted - that is what inorder means on a BST",
            },
          ],
        },
        {
          title: "Node 4: sum values ≥ 4",
          body:
            "Take node 4 and filter the list: 4, 5, 6, 7 and 8 qualify, so the sum is 4 + 5 + 6 + 7 + 8 = 30.\n\nThe highlighted nodes are exactly the ones that pass the filter.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "1", parent: 0, side: "L", state: "muted" },
                { label: "6", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "muted" },
                { label: "5", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
                { label: "3", parent: 4, side: "R", state: "muted" },
                { label: "8", parent: 6, side: "R", state: "compare" },
              ],
              caption: "contributing nodes: 4, 5, 6, 7, 8",
            },
            {
              kind: "calc",
              label: "node 4",
              left: "sum(v ≥ 4)",
              op: "=",
              right: "4+5+6+7+8",
              result: "30",
            },
          ],
        },
        {
          title: "Write 30 into node 4",
          body:
            "Only now does the tree change: `node.val = 30`. The collected list is untouched, so later nodes still sum the original values.\n\nThat is why the approach is safe but slow: every node rescans the whole list.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R" },
              ],
              caption: "node 4 now holds 30",
            },
            { kind: "vars", items: [{ name: "4 →", value: "30", state: "found" }] },
          ],
        },
        {
          title: "Node 1: sum values ≥ 1",
          body:
            "Only 0 is below 1, so every other value contributes: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36.\n\nNode 0 is the single grey cell - it fails the filter.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "compare" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "6", parent: 0, side: "R", state: "compare" },
                { label: "0", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "5", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
                { label: "3", parent: 4, side: "R", state: "compare" },
                { label: "8", parent: 6, side: "R", state: "compare" },
              ],
              caption: "everything except 0 is ≥ 1",
            },
            {
              kind: "calc",
              label: "node 1",
              left: "sum(v ≥ 1)",
              op: "=",
              right: "1+2+3+4+5+6+7+8",
              result: "36",
            },
          ],
        },
        {
          title: "Write 36 into node 1",
          body:
            "Two nodes are done: 4 → 30 and 1 → 36. The assignment is the same line as before - only the node changes.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "4 →", value: "30" },
                { name: "1 →", value: "36", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Node 6: sum values ≥ 6",
          body:
            "Node 6 sits high in the value range: only 6, 7 and 8 are ≥ 6, so the sum is 6 + 7 + 8 = 21.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "muted" },
                { label: "1", parent: 0, side: "L", state: "muted" },
                { label: "6", parent: 0, side: "R", state: "active" },
                { label: "0", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "muted" },
                { label: "5", parent: 2, side: "L", state: "muted" },
                { label: "7", parent: 2, side: "R", state: "compare" },
                { label: "3", parent: 4, side: "R", state: "muted" },
                { label: "8", parent: 6, side: "R", state: "compare" },
              ],
            },
            {
              kind: "calc",
              label: "node 6",
              left: "sum(v ≥ 6)",
              op: "=",
              right: "6+7+8",
              result: "21",
            },
          ],
        },
        {
          title: "Write 21 into node 6",
          body:
            "Now 4 → 30, 1 → 36 and 6 → 21. The same line keeps running for every remaining node.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "6", parent: 0, side: "R", state: "found" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "4 →", value: "30" },
                { name: "1 →", value: "36" },
                { name: "6 →", value: "21", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The remaining sums",
          body:
            "Each leftover node repeats the filter-and-add. For example node 2: 2 + 3 + 4 + 5 + 6 + 7 + 8 = 35.\n\nThe rest: 5 → 5+6+7+8 = 26, 7 → 7+8 = 15, 3 → 3+4+5+6+7+8 = 33, 8 → 8, and 0 → all nine values = 36.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "node 2",
              left: "sum(v ≥ 2)",
              op: "=",
              right: "2+3+4+5+6+7+8",
              result: "35",
            },
            {
              kind: "hash",
              label: "remaining sums",
              entries: [
                { key: "0", value: "36" },
                { key: "2", value: "35", state: "active" },
                { key: "5", value: "26" },
                { key: "7", value: "15" },
                { key: "3", value: "33" },
                { key: "8", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Return the rewritten tree",
          body:
            "Every node now holds the sum of all values ≥ itself. In level order the tree reads [30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8].\n\nThe cost: n nodes × n filter work = O(n²). The next approach does the same job in one pass.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "30", state: "found" },
                { label: "36", parent: 0, side: "L", state: "found" },
                { label: "21", parent: 0, side: "R", state: "found" },
                { label: "36", parent: 1, side: "L", state: "found" },
                { label: "35", parent: 1, side: "R", state: "found" },
                { label: "26", parent: 2, side: "L", state: "found" },
                { label: "15", parent: 2, side: "R", state: "found" },
                { label: "33", parent: 4, side: "R", state: "found" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-suffix-sums",
      name: "Inorder list + suffix sums",
      tagline: "The inorder list is sorted, so one right-to-left sweep computes every greater sum at once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = inorder(root)         # sorted: it is a BST",
        "suffix, greater = 0, {}",
        "for v in reversed(values):",
        "    suffix += v                # sum of every value ≥ v",
        "    greater[v] = suffix",
        "for each node: node.val = greater[node.val]",
        "return root",
      ],
      code: `def bst_to_gst(root):
    values = []
    def collect(node):
        if node is None:
            return
        collect(node.left)
        values.append(node.val)
        collect(node.right)
    collect(root)
    suffix, greater = 0, {}
    for v in reversed(values):
        suffix += v
        greater[v] = suffix
    def rewrite(node):
        if node is None:
            return
        node.val = greater[node.val]
        rewrite(node.left)
        rewrite(node.right)
    rewrite(root)
    return root`,
      steps: [
        {
          title: "Inorder gives sorted values",
          body:
            "Collecting the values inorder yields [0, 1, ..., 8] - in a BST that list is already sorted.\n\nNow \"sum of values ≥ v\" is simply a suffix sum: everything from v's position to the end of the list.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "0", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "5", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 4, side: "R", state: "visited" },
                { label: "8", parent: 6, side: "R", state: "visited" },
              ],
            },
            {
              kind: "array",
              label: "values (inorder)",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "sorted ascending",
            },
          ],
        },
        {
          title: "Suffix from the right: 0 + 8",
          body:
            "Walk the sorted list backwards with `suffix` starting at 0. The first value is 8: `suffix = 0 + 8 = 8`, and `greater[8] = 8` because nothing is larger than 8.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 8: "active" },
              pointers: [{ name: "v", index: 8 }],
            },
            { kind: "calc", label: "suffix += 8", left: "0", op: "+", right: "8", result: "8" },
            { kind: "hash", label: "greater", entries: [{ key: "8", value: "8", state: "new" }] },
            { kind: "vars", items: [{ name: "suffix", value: "8" }] },
          ],
        },
        {
          title: "Next: 8 + 7 = 15",
          body:
            "Add 7 to the running sum: `suffix = 8 + 7 = 15`. Everything ≥ 7 is exactly 7 and 8, so `greater[7] = 15`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 8: "found", 7: "active" },
              pointers: [{ name: "v", index: 7 }],
            },
            { kind: "calc", label: "suffix += 7", left: "8", op: "+", right: "7", result: "15" },
            {
              kind: "hash",
              label: "greater",
              entries: [
                { key: "8", value: "8" },
                { key: "7", value: "15", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Next: 15 + 6 = 21",
          body:
            "`suffix = 15 + 6 = 21`, so `greater[6] = 21` - the sum of 6, 7 and 8.\n\nThe running sum is recomputed first, stored after.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 8: "found", 7: "found", 6: "active" },
              pointers: [{ name: "v", index: 6 }],
            },
            { kind: "calc", label: "suffix += 6", left: "15", op: "+", right: "6", result: "21" },
            {
              kind: "hash",
              label: "greater",
              entries: [
                { key: "8", value: "8" },
                { key: "7", value: "15" },
                { key: "6", value: "21", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The whole suffix array",
          body:
            "Continuing the sweep: 21 + 5 = 26, 26 + 4 = 30, 30 + 3 = 33, 33 + 2 = 35, 35 + 1 = 36, and 36 + 0 = 36.\n\nEach position now holds the sum of everything at or after it - the answer for that value, computed with n additions instead of n².",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 8: "found", 7: "found", 6: "found", 5: "found", 4: "found", 3: "found", 2: "found", 1: "found", 0: "found" },
            },
            {
              kind: "array",
              label: "suffix sums",
              values: [36, 36, 35, 33, 30, 26, 21, 15, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              caption: "suffix[i] = values[i] + values[i+1] + ... + values[8]",
            },
          ],
        },
        {
          title: "Rewrite the tree with the map",
          body:
            "A second walk visits every node and looks up its replacement: node 4 becomes `greater[4] = 30`, node 0 becomes 36, node 8 stays 8.\n\nEach lookup is O(1), so the rewrite is O(n) as well.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R" },
              ],
              caption: "node 4 is visited first",
            },
            {
              kind: "hash",
              label: "greater",
              entries: [
                { key: "8", value: "8" },
                { key: "7", value: "15" },
                { key: "6", value: "21" },
                { key: "5", value: "26" },
                { key: "4", value: "30", state: "found" },
                { key: "3", value: "33" },
                { key: "2", value: "35" },
                { key: "1", value: "36" },
                { key: "0", value: "36" },
              ],
            },
            { kind: "vars", items: [{ name: "node 4", value: "greater[4] = 30", state: "found" }] },
          ],
        },
        {
          title: "Return the tree",
          body:
            "Final mapping: 0 → 36, 1 → 36, 2 → 35, 3 → 33, 4 → 30, 5 → 26, 6 → 21, 7 → 15, 8 → 8.\n\nTwo linear walks plus an O(n) list: O(n) time, O(n) space. The last approach keeps the same time with less memory.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "30", state: "found" },
                { label: "36", parent: 0, side: "L", state: "found" },
                { label: "21", parent: 0, side: "R", state: "found" },
                { label: "36", parent: 1, side: "L", state: "found" },
                { label: "35", parent: 1, side: "R", state: "found" },
                { label: "26", parent: 2, side: "L", state: "found" },
                { label: "15", parent: 2, side: "R", state: "found" },
                { label: "33", parent: 4, side: "R", state: "found" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-inorder-running-sum",
      name: "Reverse inorder running sum",
      tagline: "Visit right → node → left: by the time a node is reached, the running sum is already every greater value.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = 0                    # running sum of greater values",
        "def visit(node):",
        "    if node is None: return",
        "    visit(node.right)        # largest values first",
        "    total += node.val",
        "    node.val = total",
        "    visit(node.left)",
        "visit(root)",
        "return root",
      ],
      code: `def bst_to_gst(root):
    total = 0
    def visit(node):
        nonlocal total
        if node is None:
            return
        visit(node.right)
        total += node.val
        node.val = total
        visit(node.left)
    visit(root)
    return root`,
      steps: [
        {
          title: "Reverse inorder: largest first",
          body:
            "Instead of collecting values, keep a running `total` and visit the tree in reverse inorder: right subtree, then node, then left subtree.\n\nWhen a node is reached, every larger value has already been added to `total` - so its greater sum is just `total + node.val`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R" },
              ],
              caption: "start at the root 4",
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "next", index: 0 }],
              caption: "descending - the order the nodes will be visited",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit", args: "node=4", state: "active" }],
            },
          ],
        },
        {
          title: "Descend right: 4 → 6 → 7 → 8",
          body:
            "The first call dives right as far as possible, because the rightmost node is the largest. Four frames stack up, with 8 on top.\n\n8 has no right child, so the descent stops there.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "active" },
              ],
              caption: "the right spine ends at 8",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=8", state: "active" },
                { name: "visit", args: "node=7", state: "waiting" },
                { name: "visit", args: "node=6", state: "waiting" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Compute: 0 + 8",
          body:
            "Now the node itself: `total = 0 + 8 = 8`. Nothing has been assigned yet - first the running sum is computed.\n\n8 is the largest value, so its greater sum is just itself.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "visited" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "visited" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "calc", label: "total += node.val", left: "0", op: "+", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "0 → 8" }, { name: "node", value: "8" }] },
          ],
        },
        {
          title: "Assign 8 → 8",
          body:
            "`node.val = total` writes 8 back (unchanged, since 8 is the largest). `total` stays 8 and the next node in reverse inorder is 7.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "active" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "node=8 done", state: "returning" },
                { name: "visit", args: "node=7", state: "active" },
                { name: "visit", args: "node=6", state: "waiting" },
                { name: "visit", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next: 8 + 7 = 15",
          body:
            "7 is visited next, and `total` currently holds 8 - exactly the sum of everything greater than 7. Compute `8 + 7 = 15`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "active" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            { kind: "calc", label: "total += node.val", left: "8", op: "+", right: "7", result: "15" },
            { kind: "vars", items: [{ name: "total", value: "8 → 15" }, { name: "node", value: "7" }] },
          ],
        },
        {
          title: "Assign 7 → 15",
          body:
            "Write 15 into node 7 and update `total = 15`. The descending list has consumed 8 and 7.\n\nNext the recursion enters 7's left subtree - but it is empty, so it unwinds to node 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "found" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "next", index: 2 }],
            },
            { kind: "vars", items: [{ name: "total", value: "15" }] },
          ],
        },
        {
          title: "Next: 15 + 6 = 21",
          body:
            "Node 6 is next: `total = 15 + 6 = 21`. Notice the sum is computed from the original 6, before anything is written.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "active" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            { kind: "calc", label: "total += node.val", left: "15", op: "+", right: "6", result: "21" },
            { kind: "vars", items: [{ name: "total", value: "15 → 21" }, { name: "node", value: "6" }] },
          ],
        },
        {
          title: "Assign 6 → 21",
          body:
            "Write 21 into node 6; `total` becomes 21. Every node's new value equals the sum of all values ≥ it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "4" },
                { label: "1", parent: 0, side: "L" },
                { label: "6", parent: 0, side: "R", state: "found" },
                { label: "0", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "5", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
                { label: "3", parent: 4, side: "R" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "next", index: 3 }],
            },
            { kind: "vars", items: [{ name: "total", value: "21" }] },
          ],
        },
        {
          title: "The remaining chain",
          body:
            "The recursion continues in descending order, each time adding then assigning: 21 + 5 = 26, 26 + 4 = 30, 30 + 3 = 33, 33 + 2 = 35, 35 + 1 = 36, 36 + 0 = 36.\n\nEach addition is the next node's greater sum - no value is ever summed twice.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "total after each node",
              entries: [
                { key: "5", value: "21 + 5 = 26" },
                { key: "4", value: "26 + 4 = 30" },
                { key: "3", value: "30 + 3 = 33" },
                { key: "2", value: "33 + 2 = 35" },
                { key: "1", value: "35 + 1 = 36" },
                { key: "0", value: "36 + 0 = 36" },
              ],
            },
            {
              kind: "array",
              label: "reverse inorder order",
              values: [8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare", 4: "compare", 5: "compare", 6: "compare", 7: "compare", 8: "compare" },
            },
          ],
        },
        {
          title: "Return the tree",
          body:
            "Final tree in level order: [30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8].\n\nEvery node is visited exactly once and the recursion is only as deep as the tree: O(n) time, O(h) space - the same speed as the suffix list with less memory.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "30", state: "found" },
                { label: "36", parent: 0, side: "L", state: "found" },
                { label: "21", parent: 0, side: "R", state: "found" },
                { label: "36", parent: 1, side: "L", state: "found" },
                { label: "35", parent: 1, side: "R", state: "found" },
                { label: "26", parent: 2, side: "L", state: "found" },
                { label: "15", parent: 2, side: "R", state: "found" },
                { label: "33", parent: 4, side: "R", state: "found" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]",
              sub: "O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
