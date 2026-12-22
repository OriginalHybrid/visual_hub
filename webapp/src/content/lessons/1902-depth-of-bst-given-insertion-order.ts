import type { Lesson } from "../../lib/types";

export const depthOfBSTGivenInsertionOrder: Lesson = {
  question: 1902,
  statement:
    "You are given `order`, a permutation of the values `1..n`. Insert them one at a time, in that order, into an initially empty binary search tree (smaller values go left, larger go right). Return the depth of the deepest node once all insertions are done - the root sits at depth 1.",
  example: {
    input: "order = [2,1,4,3]",
    output: "3",
    explanation:
      "2 is the root (depth 1); 1 becomes its left child (2); 4 its right child (2); 3 goes right of 2, then left of 4 (depth 3).",
  },
  tags: ["Tree", "Binary Search Tree", "Ordered Set", "Binary Tree", "Array"],
  approaches: [
    {
      id: "grow-the-tree",
      name: "Grow the tree",
      tagline: "Do exactly what the statement says: insert each value by walking down from the root, and keep the depths.",
      time: "O(n log n) average · O(n²) worst",
      space: "O(n)",
      pseudocode: [
        "root = order[0]; depth[root] = 1",
        "for x in order[1:]:",
        "    node = root",
        "    while True:",
        "        if x < node: go left, else go right",
        "        if that child slot is empty:",
        "            attach x; depth[x] = depth[node] + 1; stop",
        "        node = the child",
        "return max(depth)",
      ],
      code: `def max_depth_bst(order):
    left, right, depth = {}, {}, {}
    root = order[0]
    depth[root] = 1
    for x in order[1:]:
        node = root
        while True:
            if x < node:
                if node not in left:
                    left[node], depth[x] = x, depth[node] + 1
                    break
                node = left[node]
            else:
                if node not in right:
                    right[node], depth[x] = x, depth[node] + 1
                    break
                node = right[node]
    return max(depth.values())`,
      steps: [
        {
          title: "2 becomes the root",
          body:
            "The first value always becomes the root - there is nothing to compare it with - and its depth is 1.\n\nEvery later value walks down from the root, turning left when it is smaller and right when it is larger. The deepest depth seen so far is tracked as `best`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "tree", entries: [{ key: "2", value: "root · d1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "depth[2]", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Insert 1: compare 1 < 2",
          body:
            "Start at the root and compare: 1 is smaller, so the walk turns left.\n\nWhether `left[2]` holds a child is checked only after the turn - first just follow the comparison.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "tree", entries: [{ key: "2", value: "root · d1" }] },
            { kind: "stack", label: "path", items: [{ value: "2", state: "active" }], topLabel: "node" },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "go left" },
          ],
        },
        {
          title: "Left slot empty → attach 1",
          body:
            "2 has no left child yet, so 1 is placed there. Its depth is one more than its parent: `depth[1] = depth[2] + 1 = 2`.\n\nThe tree now has two nodes and `best` rises to 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "depth[1] = depth[2] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Insert 4: compare 4 < 2",
          body:
            "Next value 4. At the root the comparison is False - 4 is larger - so the walk goes right.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "2", state: "active" }], topLabel: "node" },
            { kind: "calc", left: "4", op: "<", right: "2", result: "False", verdictText: "go right" },
          ],
        },
        {
          title: "Right slot empty → attach 4",
          body:
            "2 has no right child yet: 4 lands there at `depth[4] = depth[2] + 1 = 2`.\n\n`best` stays 2 - no new maximum.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2" },
                { key: "4", value: "right of 2 · d2", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "depth[4] = depth[2] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Insert 3: 3 > 2 → go right",
          body:
            "3 is larger than the root, so the walk moves to 4. The path now holds both nodes visited.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2" },
                { key: "4", value: "right of 2 · d2" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "2", state: "active" }], topLabel: "node" },
            { kind: "calc", left: "3", op: "<", right: "2", result: "False", verdictText: "go right" },
          ],
        },
        {
          title: "3 < 4 → go left",
          body: "At node 4 the comparison flips: 3 is smaller. Turn left - that slot is empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2" },
                { key: "4", value: "right of 2 · d2", state: "active" },
              ],
            },
            {
              kind: "stack",
              label: "path",
              items: [{ value: "2", state: "muted" }, { value: "4", state: "active" }],
              topLabel: "node",
            },
            { kind: "calc", left: "3", op: "<", right: "4", result: "True", verdictText: "go left" },
          ],
        },
        {
          title: "Attach 3 at depth 3",
          body:
            "Place 3 as the left child of 4: `depth[3] = depth[4] + 1 = 3`. `best` becomes 3 - the deepest node so far.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "2", value: "root · d1" },
                { key: "1", value: "left of 2 · d2" },
                { key: "4", value: "right of 2 · d2" },
                { key: "3", value: "left of 4 · d3", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "depth[3] = depth[4] + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Return the deepest depth",
          body:
            "All values are inserted; the deepest node is 3 at depth 3.\n\nEach insertion walks the current height, so this is O(n log n) on average and O(n²) when the order is already sorted.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "deepest node: 3" }],
        },
      ],
    },
    {
      id: "split-around-the-root",
      name: "Split around the root",
      tagline: "The first value is the root - partition the rest into left and right, and recurse. No node objects needed.",
      time: "O(n²) worst · O(n log n) average",
      space: "O(n) recursion · O(n²) worst slicing",
      pseudocode: [
        "if order is empty: return 0",
        "root = order[0]",
        "left = values after root that are smaller",
        "right = values after root that are larger",
        "return 1 + max(depth(left), depth(right))",
      ],
      code: `def max_depth_bst(order):
    if not order:
        return 0
    root = order[0]
    left = [x for x in order[1:] if x < root]
    right = [x for x in order[1:] if x > root]
    return 1 + max(max_depth_bst(left), max_depth_bst(right))`,
      steps: [
        {
          title: "The first value is the root",
          body:
            "In a BST built by insertion, the first value is the root - everything inserted later obeys it.\n\nSo the depth can be computed without building any node objects: 1 + the deeper of the two subtrees.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "calls", frames: [{ name: "max_depth_bst", args: "[2,1,4,3]", state: "active" }] },
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "active" },
              caption: "root = 2",
            },
          ],
        },
        {
          title: "Smaller values go left: [1]",
          body:
            "Keep the values after the root that are smaller, preserving their order: only `1`.\n\nThat is exactly the sequence that will be inserted into the left subtree.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "frames", label: "calls", frames: [{ name: "max_depth_bst", args: "[2,1,4,3]", state: "active" }] },
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "active", 1: "found", 2: "compare", 3: "compare" },
              caption: "left = [1]",
            },
            { kind: "vars", items: [{ name: "left", value: "[1]" }] },
          ],
        },
        {
          title: "Larger values go right: [4,3]",
          body:
            "The remaining values are larger than 2 and keep their relative order: `[4,3]`.\n\nNotice 3 comes after 4 - inside the right subtree, 4 will be the root and 3 its left child.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "calls", frames: [{ name: "max_depth_bst", args: "[2,1,4,3]", state: "active" }] },
            {
              kind: "array",
              label: "order",
              values: [2, 1, 4, 3],
              states: { 0: "active", 1: "found", 2: "compare", 3: "compare" },
              caption: "right = [4,3]",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[1]" },
                { name: "right", value: "[4,3]" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: f([1]) returns 1",
          body:
            "The left call gets `[1]`: root 1 with empty subtrees, so it returns `1 + max(0, 0) = 1`.\n\nThat 1 is the depth of the left subtree.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[1]", state: "returning" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: [1], states: { 0: "found" }, caption: "root = 1, no children" },
            { kind: "calc", label: "1 + max(0, 0)", left: "1", op: "+", right: "max(0, 0)", result: "1" },
          ],
        },
        {
          title: "Recurse right: f([4,3])",
          body: "Now the right subtree - the deeper one is what the root will wait for.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[4,3]", state: "active" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: [4, 3], states: { 0: "active" }, caption: "right subtree sequence" },
          ],
        },
        {
          title: "Inside [4,3]: root = 4",
          body: "The first value of the sub-sequence is the root of this subtree - 4.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[4,3]", state: "active" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: [4, 3], states: { 0: "active", 1: "compare" }, caption: "root = 4" },
          ],
        },
        {
          title: "Smaller values go left: [3]",
          body: "3 is smaller than 4, so it becomes the left subtree sequence. Nothing is larger.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[4,3]", state: "active" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: [4, 3], states: { 0: "active", 1: "found" }, caption: "left = [3]" },
            { kind: "vars", items: [{ name: "left", value: "[3]" }] },
          ],
        },
        {
          title: "Larger values go right: []",
          body:
            "No value after 4 is larger, so the right subtree is empty and its depth is 0.\n\nAn empty sequence is the base case: `if not order: return 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[4,3]", state: "active" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[3]" },
                { name: "right", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: f([3]) returns 1",
          body: "The single value 3 has no children, so its call returns `1 + max(0, 0) = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[3]", state: "returning" },
                { name: "max_depth_bst", args: "[4,3]", state: "waiting" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "calc", label: "1 + max(0, 0)", left: "1", op: "+", right: "max(0, 0)", result: "1" },
          ],
        },
        {
          title: "f([4,3]) = 1 + max(1, 0) = 2",
          body:
            "The [4,3] call now has both subtree depths: 1 on the left, 0 on the right. So it returns 2.\n\nThat whole subtree is two levels deep.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [
                { name: "max_depth_bst", args: "[4,3]", state: "returning" },
                { name: "max_depth_bst", args: "[2,1,4,3]", state: "waiting" },
              ],
            },
            { kind: "calc", label: "1 + max(left, right)", left: "1", op: "+", right: "max(1, 0)", result: "2" },
          ],
        },
        {
          title: "f([2,1,4,3]) = 1 + max(1, 2) = 3",
          body:
            "Back at the root: left depth 1, right depth 2, so the tree is `1 + 2 = 3` deep.\n\nEach call partitions its own slice once - O(n) work per level of the tree.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "max_depth_bst", args: "[2,1,4,3]", state: "returning" }],
            },
            { kind: "calc", label: "1 + max(left, right)", left: "1", op: "+", right: "max(1, 2)", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "tree depth of [2,1,4,3]" },
          ],
        },
      ],
    },
    {
      id: "neighbour-depths",
      name: "Neighbour depths",
      tagline: "Keep the inserted values sorted with their depths: a new value hangs below the deeper of its two neighbours.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "depths = {-inf: 0, +inf: 0}, kept sorted",
        "best = 0",
        "for x in order:",
        "    i = index where x fits (bisect)",
        "    d = max(depth of the neighbours around i) + 1",
        "    depths[x] = d",
        "    best = max(best, d)",
        "return best",
      ],
      code: `from sortedcontainers import SortedDict

def max_depth_bst(order):
    depths = SortedDict({float("-inf"): 0, float("inf"): 0})
    values = depths.values()
    best = 0
    for x in order:
        i = depths.bisect_right(x)
        d = max(values[i-1], values[i]) + 1
        depths[x] = d
        best = max(best, d)
    return best`,
      steps: [
        {
          title: "Keep the inserted values sorted",
          body:
            "A `SortedDict` stores the values inserted so far in sorted order, each mapped to its depth. Two sentinels - -∞ and +∞ with depth 0 - stand in for the missing left and right walls.\n\nWhen x is inserted, its neighbours in this sorted map are exactly its closest inserted ancestors.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "+∞", value: "0" },
              ],
            },
            { kind: "array", label: "sorted values", values: ["-∞", "+∞"] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "x = 2: find its slot",
          body:
            "`bisect_right` returns the index where 2 belongs: between -∞ and +∞, so `i = 1`. Its neighbours are `values[0] = -∞` and `values[1] = +∞`.\n\nBoth have depth 0.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0", state: "active" },
                { key: "+∞", value: "0", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "sorted values",
              values: ["-∞", "+∞"],
              pointers: [
                { name: "pred", index: 0 },
                { name: "succ", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "depth[2] = max(0, 0) + 1 = 1",
          body:
            "A new node hangs below the deeper of its two neighbours - both sentinels are at 0, so 2 gets depth 1. Insert it and update `best`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "d = max(depth[-∞], depth[+∞]) + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "2", value: "1", state: "new" },
                { key: "+∞", value: "0" },
              ],
            },
            { kind: "array", label: "sorted values", values: ["-∞", "2", "+∞"], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "best", value: "1", state: "active" }] },
          ],
        },
        {
          title: "x = 1: between -∞ and 2",
          body:
            "`bisect_right` on `[-∞, 2, +∞]` gives `i = 1`: the predecessor is -∞ (depth 0), the successor is 2 (depth 1).\n\nThe parent of 1 must be one of them - the deeper one.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0", state: "active" },
                { key: "2", value: "1", state: "active" },
                { key: "+∞", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "sorted values",
              values: ["-∞", "2", "+∞"],
              pointers: [
                { name: "pred", index: 0 },
                { name: "succ", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "depth[1] = max(0, 1) + 1 = 2",
          body: "The deeper neighbour is 2 at depth 1, so 1 lands at depth 2. Insert 1 and `best` becomes 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "d = max(depth[-∞], depth[2]) + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "1" },
                { key: "+∞", value: "0" },
              ],
            },
            { kind: "array", label: "sorted values", values: ["-∞", "1", "2", "+∞"], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "best", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 4: between 2 and +∞",
          body: "Now `i = 3`: predecessor 2 (depth 1), successor +∞ (depth 0).",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "active" },
                { key: "+∞", value: "0", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "sorted values",
              values: ["-∞", "1", "2", "+∞"],
              pointers: [
                { name: "pred", index: 2 },
                { name: "succ", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "depth[4] = max(1, 0) + 1 = 2",
          body: "4 hangs below 2 at depth 2. `best` stays 2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "d = max(depth[2], depth[+∞]) + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "4", value: "2", state: "new" },
                { key: "+∞", value: "0" },
              ],
            },
            { kind: "array", label: "sorted values", values: ["-∞", "1", "2", "4", "+∞"], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "x = 3: between 2 and 4",
          body:
            "This is the interesting case: the predecessor 2 has depth 1 and the successor 4 has depth 2. Both are already in the tree, so 3 must become a child of one of them.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "1", value: "2" },
                { key: "2", value: "1", state: "active" },
                { key: "4", value: "2", state: "active" },
                { key: "+∞", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "sorted values",
              values: ["-∞", "1", "2", "4", "+∞"],
              pointers: [
                { name: "pred", index: 2 },
                { name: "succ", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "depth[3] = max(1, 2) + 1 = 3",
          body: "The deeper neighbour is 4, so 3 becomes its left child at depth 3 - the new deepest node.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "d = max(depth[2], depth[4]) + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "hash",
              label: "depths",
              entries: [
                { key: "-∞", value: "0" },
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "3", value: "3", state: "new" },
                { key: "4", value: "2" },
                { key: "+∞", value: "0" },
              ],
            },
            { kind: "array", label: "sorted values", values: ["-∞", "1", "2", "3", "4", "+∞"], states: { 3: "found" } },
            { kind: "vars", items: [{ name: "best", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Return the deepest depth",
          body:
            "Every value was inserted once, each in O(log n) thanks to the balanced `SortedDict` - the whole scan is O(n log n).\n\nThe deepest node is 3 at depth 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) · O(n) space" }],
        },
      ],
    },
  ],
};
