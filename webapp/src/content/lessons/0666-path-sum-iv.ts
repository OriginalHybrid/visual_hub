import type { Lesson } from "../../lib/types";

export const pathSumIV: Lesson = {
  question: 666,
  statement:
    "Each integer in `nums` is a 3-digit code describing one node of a binary tree: the hundreds digit is the depth `d` (1-based), the tens digit is the 1-based position `p` on that depth, and the ones digit is the node's value `v`. Return the sum of all root-to-leaf path sums.",
  example: {
    input: "nums = [113, 215, 221]",
    output: "12",
    explanation:
      "The tree is 3 with children 5 and 1: paths 3+5 = 8 and 3+1 = 4 → 12. With only [113, 221] the tree is 3 → 1 and the answer would be 4.",
  },
  tags: ["Array", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "build-tree-dfs",
      name: "Build the tree, then DFS",
      tagline: "Decode every code into a node, link children to parents, then walk down adding values.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = {}                    # (depth, pos) → [value, left, right]",
        "for num in nums:",
        "    d, p, v = decode num",
        "    nodes[(d, p)] = [v, None, None]",
        "for (d, p), node in nodes:",
        "    if d > 1:",
        "        parent = nodes[(d-1, (p+1)//2)]",
        "        attach node as parent's left (p odd) or right (p even)",
        "total, stack = 0, [(root, 0)]",
        "while stack:",
        "    node, path = stack.pop()",
        "    path += node.value",
        "    if node is a leaf: total += path",
        "    push children with path",
        "return total",
      ],
      code: `def path_sum(nums):
    nodes = {}
    for num in nums:
        d, p, v = num // 100, num // 10 % 10, num % 10
        nodes[(d, p)] = [v, None, None]        # value, left, right
    for (d, p), node in nodes.items():
        if d > 1:
            parent = nodes[(d - 1, (p + 1) // 2)]
            parent[1 if p % 2 else 2] = node
    total, stack = 0, [(nodes[(1, 1)], 0)]
    while stack:
        node, path = stack.pop()
        path += node[0]
        if not node[1] and not node[2]:
            total += path
        for kid in node[1:]:
            if kid:
                stack.append((kid, path))
    return total`,
      steps: [
        {
          title: "Decode the three codes",
          body:
            "Each code packs three facts. `113` → depth 1, position 1, value 3. `215` → depth 2, position 1, value 5. `221` → depth 2, position 2, value 1.\n\nStore every node under its address `(depth, position)`; the slot list holds `[value, left, right]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [113, 215, 221],
              states: { 0: "active", 1: "visited", 2: "visited" },
              caption: "hundreds = depth · tens = position · ones = value",
            },
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "(1, 1)", value: "[3, ·, ·]" },
                { key: "(2, 1)", value: "[5, ·, ·]" },
                { key: "(2, 2)", value: "[1, ·, ·]" },
              ],
            },
          ],
        },
        {
          title: "Link 215 under (1,1)",
          body:
            "For `(d, p) = (2, 1)` the parent address is `(d-1, (p+1)//2) = (1, 1)`. Position 1 is odd, so 5 becomes the **left** child.\n\nThe only arithmetic: `(1 + 1) // 2 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [3, "", ""],
                [5, "", ""],
              ],
              states: { "0,0": "visited", "1,0": "found" },
              caption: "row = depth · column = position",
            },
            {
              kind: "calc",
              label: "parent position",
              left: "(1 + 1)",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "p = 1 is odd → left child",
            },
          ],
        },
        {
          title: "Link 221 under (1,1)",
          body:
            "For `(2, 2)`: parent = `(1, (2+1)//2)` = `(1, 1)` again - note `3 // 2 = 1` with integer division. Position 2 is even, so 1 becomes the **right** child of the same root.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [3, "", ""],
                [5, 1, ""],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "found" },
              caption: "row = depth · column = position",
            },
            {
              kind: "calc",
              label: "parent position",
              left: "(2 + 1)",
              op: "//",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "p = 2 is even → right child",
            },
          ],
        },
        {
          title: "Start the DFS",
          body:
            "`stack = [(root, 0)]`: each entry is a node plus the path sum of its ancestors. It is last-in-first-out, so the most recently pushed child is explored first.\n\nPop the root next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "node 3 · path 0" }],
              topLabel: "top",
            },
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [3, "", ""],
                [5, 1, ""],
              ],
              states: { "0,0": "active", "1,0": "visited", "1,1": "visited" },
            },
          ],
        },
        {
          title: "Pop 3: path = 0 + 3",
          body:
            "Add the node's value to the inherited path: `0 + 3 = 3`.\n\nThen the leaf test: both children 5 and 1 are linked, so 3 is not a leaf - `total` stays 0 for now.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "path", value: "3" },
                { name: "total", value: "0" },
                { name: "leaf?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [3, "", ""],
                [5, 1, ""],
              ],
              states: { "0,0": "active", "1,0": "visited", "1,1": "visited" },
            },
          ],
        },
        {
          title: "Push both children with path 3",
          body:
            "Push `(5, 3)` and then `(1, 3)`. Because the stack is LIFO, 1 sits on top and will be popped first.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "node 5 · path 3" }, { value: "node 1 · path 3" }],
              topLabel: "top · next pop",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "0" }],
            },
          ],
        },
        {
          title: "Pop 1: path = 3 + 1",
          body:
            "`3 + 1 = 4`. Node 1 has no children at depth 3, so it is a leaf → `total += 4`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "node 5 · path 3" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "new" },
                { name: "leaf?", value: "yes → add path", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 5: path = 3 + 5",
          body:
            "`3 + 5 = 8`. Node 5 is a leaf too → `total = 4 + 8 = 12`, and the stack is empty.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            { kind: "calc", left: "4", op: "+", right: "8", result: "12" },
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "total", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "The stack is empty and every leaf contributed exactly one root-to-leaf path sum: 8 + 4 = 12.\n\nWith `nums = [113, 221]` the same method gives the single path `3 + 1 = 4`.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "12", sub: "8 + 4 · O(n)" }],
        },
      ],
    },
    {
      id: "dict-recursion",
      name: "Dict + recursion",
      tagline: "Skip the linking pass: children are just codes you can compute, so recurse on addresses.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "tree = {}                    # (depth, pos) → value",
        "for num in nums:",
        "    tree[(depth, pos)] = value",
        "def walk(d, p, path):",
        "    if (d, p) not in tree: return 0",
        "    path += tree[(d, p)]",
        "    left, right = (d+1, 2p-1), (d+1, 2p)",
        "    if neither child in tree:",
        "        return path",
        "    return walk(left) + walk(right)",
        "return walk(1, 1, 0)",
      ],
      code: `def path_sum(nums):
    tree = {}
    for num in nums:
        tree[(num // 100, num // 10 % 10)] = num % 10

    def walk(d, p, path):
        if (d, p) not in tree:
            return 0
        path += tree[(d, p)]
        left, right = (d + 1, 2 * p - 1), (d + 1, 2 * p)
        if left not in tree and right not in tree:
            return path
        return walk(*left, path) + walk(*right, path)

    return walk(1, 1, 0)`,
      steps: [
        {
          title: "Flatten the codes into a dict",
          body:
            "No nodes, no links: just map each address to its value. `113` → `(1,1): 3`, `215` → `(2,1): 5`, `221` → `(2,2): 1`.\n\nFrom an address `(d, p)` the children are always `(d+1, 2p-1)` and `(d+1, 2p)` - so the shape is implied by the keys.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [113, 215, 221],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "(1, 1)", value: "3" },
                { key: "(2, 1)", value: "5" },
                { key: "(2, 2)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "walk(1, 1, 0): path = 0 + 3",
          body:
            "`walk` carries the path sum of the ancestors. At the root: `path = 0 + 3 = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1, 1)", args: "path 0 → 3", state: "active" }],
            },
          ],
        },
        {
          title: "Both children exist → recurse",
          body:
            "Compute the children: left `(2, 1)`, right `(2, 2)`. Both are keys in `tree`, so the root is not a leaf - descend instead of returning.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tree",
              rows: [
                [3, "", ""],
                [5, 1, ""],
              ],
              states: { "0,0": "active", "1,0": "found", "1,1": "found" },
              caption: "(2,1) and (2,2) are both present",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(1, 1)", args: "path = 3", state: "waiting" }],
            },
          ],
        },
        {
          title: "Left: walk(2, 1, 3) → path = 3 + 5",
          body:
            "The left call inherits path 3 and adds its value: `3 + 5 = 8`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 1)", args: "path 3 → 8", state: "active" },
                { name: "walk(1, 1)", args: "waiting for left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left is a leaf → return 8",
          body:
            "Its children would be `(3,1)` and `(3,2)` - neither is in `tree` - so return the path sum `8` to the caller.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 1)", args: "returns 8", state: "returning" },
                { name: "walk(1, 1)", args: "8 + …", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "children of (2,1) looked up",
              entries: [
                { key: "(3, 1)", value: "missing", state: "muted" },
                { key: "(3, 2)", value: "missing", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right: walk(2, 2, 3) → path = 3 + 1",
          body:
            "Now the right call: path `3 + 1 = 4`. Its children `(3,3)` and `(3,4)` are missing too.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 2)", args: "path 3 → 4", state: "active" },
                { name: "walk(1, 1)", args: "8 + …", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right is a leaf → return 4",
          body:
            "No children → return `4`. Both recursive calls have now produced their values.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(2, 2)", args: "returns 4", state: "returning" },
                { name: "walk(1, 1)", args: "8 + 4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Add the returns: 8 + 4",
          body:
            "The root line `walk(left) + walk(right)` adds the two subtree sums: `8 + 4 = 12`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "8", op: "+", right: "4", result: "12", verdict: "match", verdictText: "both subtrees summed" },
          ],
        },
        {
          title: "Return 12",
          body:
            "`walk(1, 1, 0)` returns 12. Every node is visited once, and only leaves return a value - internal nodes just add their children's results.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "12", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums in a dict",
      tagline: "A parent's path sum is all a child needs - compute every prefix in one pass, then add up the leaves.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix = {}                  # (depth, pos) → root-to-node sum",
        "for num in nums:",
        "    d, p, v = decode num",
        "    parent = (d-1, (p+1)//2)",
        "    prefix[(d, p)] = prefix.get(parent, 0) + v",
        "total = 0",
        "for (d, p), path in prefix:",
        "    if no child of (d, p) is in prefix:",
        "        total += path",
        "return total",
      ],
      code: `def path_sum(nums):
    prefix = {}
    for num in nums:
        d, p, v = num // 100, num // 10 % 10, num % 10
        parent = (d - 1, (p + 1) // 2)
        prefix[(d, p)] = prefix.get(parent, 0) + v
    total = 0
    for (d, p), path in prefix.items():
        if (d + 1, 2 * p - 1) not in prefix and (d + 1, 2 * p) not in prefix:
            total += path
    return total`,
      steps: [
        {
          title: "113: no parent yet → 0 + 3",
          body:
            "Process codes from the root down, storing each node's full path sum. For `113`: parent address `(0, 1)` does not exist, so the inherited sum is 0.\n\n`prefix[(1,1)] = 0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d, p, v", value: "1, 1, 3" },
                { name: "parent", value: "(0, 1) · missing" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "hash", label: "prefix", entries: [{ key: "(1, 1)", value: "3", state: "new" }] },
          ],
        },
        {
          title: "215: parent (1,1) holds 3 → 3 + 5",
          body:
            "For `215` the parent is `(1, (1+1)//2) = (1, 1)`, already computed: 3.\n\n`prefix[(2,1)] = 3 + 5 = 8` - the whole path 3 → 5 in one number.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d, p, v", value: "2, 1, 5" },
                { name: "parent", value: "(1, 1) · 3" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "(1, 1)", value: "3" },
                { key: "(2, 1)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "221: parent (1,1) holds 3 → 3 + 1",
          body:
            "For `221` the parent is `(1, (2+1)//2) = (1, 1)` again.\n\n`prefix[(2,2)] = 3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d, p, v", value: "2, 2, 1" },
                { name: "parent", value: "(1, 1) · 3" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "(1, 1)", value: "3" },
                { key: "(2, 1)", value: "8" },
                { key: "(2, 2)", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Is (1,1) a leaf? Check its children",
          body:
            "A node contributes to the total only if it has no children in `prefix`. For `(1,1)` the children are `(2,1)` and `(2,2)`.\n\nLook both up: both exist → not a leaf → add nothing.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "(1, 1)", value: "3", state: "active" },
                { key: "(2, 1)", value: "8", state: "found" },
                { key: "(2, 2)", value: "4", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "(2, 1) in prefix?", value: "yes" },
                { name: "(2, 2) in prefix?", value: "yes" },
                { name: "leaf?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(2,1): children missing → add 8",
          body:
            "For `(2,1)` the children are `(3,1)` and `(3,2)`: neither is in `prefix`, so it is a leaf.\n\n`total = 0 + 8 = 8`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(3, 1) in prefix?", value: "no", state: "muted" },
                { name: "(3, 2) in prefix?", value: "no", state: "muted" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            { kind: "hash", label: "prefix", entries: [{ key: "(2, 1)", value: "8", state: "found" }] },
          ],
        },
        {
          title: "(2,2): children missing → add 4",
          body:
            "For `(2,2)` the children are `(3,3)` and `(3,4)` - both missing, so it is a leaf too.\n\n`total = 8 + 4 = 12`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(3, 3) in prefix?", value: "no", state: "muted" },
                { name: "(3, 4) in prefix?", value: "no", state: "muted" },
              ],
            },
            { kind: "calc", left: "8", op: "+", right: "4", result: "12" },
          ],
        },
        {
          title: "Return 12",
          body:
            "Every leaf's full path sum has been added: 8 + 4 = 12. One pass builds the prefixes, one pass sums the leaves - O(n) time and space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "12", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
