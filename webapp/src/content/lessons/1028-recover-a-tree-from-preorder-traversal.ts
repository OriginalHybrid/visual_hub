import type { Lesson } from "../../lib/types";

export const recoverTreeFromPreorder: Lesson = {
  question: 1028,
  statement:
    "A binary tree is serialized in preorder: every node is written as its value followed by a run of dashes equal to its depth (the root has no dashes). Given that string `traversal`, rebuild and return the original tree.",
  example: {
    input: 'traversal = "1-2--3--4-5--6--7"',
    output: "[1,2,5,3,4,6,7] (level order)",
    explanation:
      "1 is the root. Depth 1 gives its children 2 and 5; depth 2 gives 3, 4 under 2 and 6, 7 under 5.",
  },
  tags: ["String", "Stack", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "Read a node at level L, then ask for its left and right children at level L+1 - preorder says exactly that.",
      time: "O(n)",
      space: "O(h) recursion",
      pseudocode: [
        "def build(level):        # i = cursor, starts at 0",
        "    start = i; skip the '-' run",
        "    dashes = i - start",
        "    if dashes != level: i = start; return None",
        "    read digits; node = TreeNode(value)",
        "    node.left = build(level + 1)",
        "    node.right = build(level + 1)",
        "    return node",
        "return build(0)",
      ],
      code: `def recover_from_preorder(traversal):
    i = 0

    def build(level):
        nonlocal i
        start = i
        while i < len(traversal) and traversal[i] == '-':
            i += 1
        if level != i - start:
            i = start
            return None
        start = i
        while i < len(traversal) and traversal[i] != '-':
            i += 1
        node = TreeNode(int(traversal[start:i]))
        node.left = build(level + 1)
        node.right = build(level + 1)
        return node

    return build(0)`,
      steps: [
        {
          title: "build(0): 0 dashes = level 0",
          body:
            "The traversal starts with `'1'`, so there are no dashes in front of it: `start = 0`, the skip loop does nothing and `dashes = 0`.\n\n`0 == level 0`, so this call owns the token. It reads `'1'` and builds the root node - the only node at depth 0.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "active" },
              caption: "the small label under each token is its depth = number of dashes before it",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "build", args: "level=0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "start", value: "0" },
                { name: "dashes", value: "0" },
                { name: "level", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: build(1)",
          body:
            "A node is not enough - preorder immediately continues with its **left** subtree, so the next line is `node.left = build(level + 1)`.\n\nA new frame pushes on top and waits for its left child; the cursor `i` now points at the `'-'` before 2.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=1", state: "active" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned from 1", value: "none yet" }] },
          ],
        },
        {
          title: "build(1): 1 dash = level 1",
          body:
            "`start = i` sits on the single dash before 2. The skip loop consumes it, so `i` moves forward by 1 and `dashes = 1`.\n\n`1 == level 1` → this call owns token 2, reads it and creates node 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=1", state: "active" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "dashes", value: "1" },
                { name: "level", value: "1" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: build(2)",
          body:
            "Node 2 is created and the same pattern repeats: its left child must be at level 2, so `build(2)` is pushed and waits on the next token - 3, which has two dashes.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=2", state: "active" },
                { name: "build", args: "level=1", state: "waiting" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
              ],
            },
          ],
        },
        {
          title: "build(2): 2 dashes = level 2",
          body:
            "Two dashes precede 3 and `level = 2`, so the check passes again: node 3 is read and the recursion dives to `build(3)` for its left child.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=2", state: "active" },
                { name: "build", args: "level=1", state: "waiting" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3" },
                { name: "dashes", value: "2" },
                { name: "level", value: "2" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "build(3) on 4: 2 dashes ≠ 3",
          body:
            "`build(3)` expects three dashes, but the next token is 4 with only two. The skip loop reads `dashes = 2`, and `2 != 3`.\n\nThe call rewinds `i` to where it started and returns `None` - token 4 must stay untouched for the caller's other child slot.",
          pseudoLine: 4,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why rewind",
            text: "A failed call consumed nothing. The next call (the right child at the same level) must see the exact same input.",
          },
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=3", state: "returning" },
                { name: "build", args: "level=2", state: "waiting" },
                { name: "build", args: "level=1", state: "waiting" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "3" },
                { name: "dashes", value: "2" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Right child fails too → 3 returns",
          body:
            "`3.left` is `None`, so the next line tries the right child - `build(3)` again - and sees the same `--4`, failing identically.\n\nBoth children are `None`, so `build(2)` returns node 3 to its caller.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 2: "found", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=2 → returns 3", state: "returning" },
                { name: "build", args: "level=1", state: "waiting" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
              caption: "3 is 2's left child; both of its child slots are empty",
            },
          ],
        },
        {
          title: "build(2) again: read 4",
          body:
            "Back in `build(1)`, the pending line was `node.right = build(level + 1)`. This time the next token is 4, still at depth 2, so `2 dashes = level 2` matches.\n\nNode 4 is created - it will become `2.right` when this call returns.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=2", state: "active" },
                { name: "build", args: "level=1", state: "waiting" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
              ],
              caption: "4 is created; the edge 2 → 4 is set on return",
            },
          ],
        },
        {
          title: "4 is a leaf; 2 returns",
          body:
            "After 4 only `'-5'` remains - one dash. Both `build(3)` calls for 4's children see `1 != 3` and return `None`, so 4 is a leaf.\n\n`build(2)` returns 4, then `build(1)` has both children and returns 2.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=1 → returns 2", state: "returning" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Right subtree: build(1) reads 5",
          body:
            "The root call had `node.left = build(1)` pending; it got 2. Now the next line asks for the right child with the same `level + 1 = 1`.\n\nOne dash precedes 5 - a match - so node 5 is created as the root's right subtree.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 4: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=1", state: "active" },
                { name: "build", args: "level=0", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
              ],
            },
          ],
        },
        {
          title: "6 and 7 complete 5's subtree",
          body:
            "`build(2)` for 5's left child matches 6, and `build(2)` for its right child matches 7 - both are leaves, so they return at once.\n\nEvery remaining frame unwinds: 5 returns to the root call, 1 returns to `build(0)`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "preorder tokens",
              values: [1, 2, 3, 4, 5, 6, 7],
              indexLabels: [0, 1, 2, 2, 1, 2, 2],
              states: { 4: "found", 5: "found", 6: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "build", args: "level=1 → returns 5", state: "returning" },
                { name: "build", args: "level=0", state: "returning" },
              ],
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root returns the finished tree",
          body:
            "`build(0)` returns node 1: left 2 (with 3 and 4), right 5 (with 6 and 7).\n\nEach token is consumed once and each failed call only re-reads a dash run, so the total work is `O(n)` with `O(h)` stack frames.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "recovered tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "every node's left and right children hang below it",
            },
            { kind: "answer", label: "return", value: "[1,2,5,3,4,6,7]", sub: "level order · O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "ancestor-stack",
      name: "Ancestor stack",
      tagline: "Hold the path from the root to the last node; the next token's depth says exactly how much to pop.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack, i = [], 0",
        "while i < len(traversal):",
        "    depth = 0; skip the '-' run (counting it)",
        "    read digits → value; i moves past them",
        "    node = TreeNode(value)",
        "    while len(stack) > depth: stack.pop()",
        "    if stack:",
        "        if stack[-1].left is None: stack[-1].left = node",
        "        else: stack[-1].right = node",
        "    stack.append(node)",
        "return stack[0]",
      ],
      code: `def recover_from_preorder(traversal):
    stack, i = [], 0
    while i < len(traversal):
        depth = 0
        while traversal[i] == '-':
            depth += 1
            i += 1
        start = i
        while i < len(traversal) and traversal[i] != '-':
            i += 1
        node = TreeNode(int(traversal[start:i]))
        while len(stack) > depth:
            stack.pop()
        if stack:
            if stack[-1].left is None:
                stack[-1].left = node
            else:
                stack[-1].right = node
        stack.append(node)
    return stack[0]`,
      steps: [
        {
          title: "First token: depth 0, value 1",
          body:
            "The stack holds the ancestors of the node being built - index 0 is the root, the top is the most recent node.\n\nStart at `i = 0`: no dashes, then the digits `'1'`. With `depth = 0` and an empty stack there is no parent, so 1 is simply pushed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "traversal",
              chars: true,
              values: ["1", "-", "2", "-", "-", "3", "-", "-", "4", "-", "5", "-", "-", "6", "-", "-", "7"],
              window: { from: 0, to: 0 },
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
              caption: "dashes before a value = its depth",
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "value", value: "1" }] },
          ],
        },
        {
          title: "Token 2: one dash → depth 1",
          body:
            "After 1 the cursor sits on `'-2'`. The skip loop eats one dash: `depth = 1`, and the digits give `value = 2`.\n\nThe token is parsed - now the stack decides where 2 goes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "traversal",
              chars: true,
              values: ["1", "-", "2", "-", "-", "3", "-", "-", "4", "-", "5", "-", "-", "6", "-", "-", "7"],
              window: { from: 1, to: 2 },
              pointers: [{ name: "i", index: 2 }],
              states: { 1: "active", 2: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "depth", value: "1" }, { name: "value", value: "2" }] },
          ],
        },
        {
          title: "1.left is empty → 1.left = 2",
          body:
            "The pop loop removes ancestors until the stack size equals the depth: `len(stack) − depth = 1 − 1 = 0` pops.\n\nNode 1 on top is the parent. Its left child is empty, so 2 attaches as `1.left` and is pushed.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack after pop check",
              items: [{ value: "1", state: "active" }],
              topLabel: "parent",
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
              ],
              caption: "1.left was empty → 2 became 1.left",
            },
          ],
        },
        {
          title: "Token 3: two dashes → depth 2",
          body:
            "Next up is `'--3'`: `depth = 2`, `value = 3`. The stack currently holds `[1, 2]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "traversal",
              chars: true,
              values: ["1", "-", "2", "-", "-", "3", "-", "-", "4", "-", "5", "-", "-", "6", "-", "-", "7"],
              window: { from: 3, to: 5 },
              pointers: [{ name: "i", index: 5 }],
              states: { 3: "active", 4: "active", 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "depth", value: "2" }, { name: "value", value: "3" }] },
          ],
        },
        {
          title: "2.left is empty → 2.left = 3",
          body:
            "`len(stack) − depth = 2 − 2 = 0`, so nothing is popped and 2 stays the parent.\n\n`2.left` is empty → 3 becomes `2.left`, then 3 is pushed on top.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack after pop check",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "parent",
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 1, side: "L", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Token 4: depth 2 → pop 3",
          body:
            "Parse `'--4'`: `depth = 2`. The stack is `[1, 2, 3]` - three ancestors for a node that only needs two.\n\nThis is the step the whole approach is built on: `len(stack) − depth = 3 − 2 = 1`, so exactly one ancestor must go. 3 is popped - it is **not** an ancestor of a depth-2 node. The tree keeps 3 as `2.left`; only the working path shrinks.",
          pseudoLine: 6,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Depth is the path length",
            text: "A node at depth d has exactly d ancestors, so the stack must hold exactly d nodes before attaching it.",
          },
          visual: [
            {
              kind: "array",
              label: "traversal",
              chars: true,
              values: ["1", "-", "2", "-", "-", "3", "-", "-", "4", "-", "5", "-", "-", "6", "-", "-", "7"],
              window: { from: 6, to: 8 },
              pointers: [{ name: "i", index: 8 }],
              states: { 6: "active", 7: "active", 8: "active" },
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            {
              kind: "stack",
              label: "stack after popping 3",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "parent",
            },
          ],
        },
        {
          title: "2.left is taken → 2.right = 4",
          body:
            "The parent is 2. Its left child is already 3, so the only free slot is the right one: `2.right = 4`, then 4 is pushed.\n\nA node is always attached as left if possible, otherwise right - preorder guarantees that order.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Token 5: one dash → depth 1 → pop 2",
          body:
            "Parse `'-5'`: `depth = 1`. The stack is `[1, 2, 4]`, so `3 − 1 = 2` nodes must be popped: 4 first, then 2.\n\nAfter the pops only the root remains - exactly one ancestor for a depth-1 node.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack after popping 4 and 2",
              items: [{ value: "1", state: "active" }],
              topLabel: "parent",
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "popped", value: "4, then 2", state: "muted" }, { name: "value", value: "5" }] },
          ],
        },
        {
          title: "1.left is taken → 1.right = 5",
          body:
            "The parent is 1, whose left child is 2, so 5 becomes `1.right` and is pushed.\n\nThe stack is again the path to the newest node: `[1, 5]`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
              ],
            },
          ],
        },
        {
          title: "5.left is empty → 5.left = 6",
          body:
            "Parse `'--6'`: `depth = 2`. `len(stack) − depth = 2 − 2 = 0` pops, the parent is 5 and its left slot is free → `5.left = 6`, push 6.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "5" }, { value: "6", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Token 7: pop 6, then 5.right = 7",
          body:
            "Parse `'--7'`: `depth = 2` and the stack is `[1, 5, 6]` → `3 − 2 = 1` pop, so 6 goes.\n\nNow `5.left` is taken, hence `5.right = 7`. The traversal is fully consumed.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stack after popping 6",
              items: [{ value: "1" }, { value: "5" }, { value: "7", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "pops = len(stack) − depth",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            {
              kind: "tree",
              label: "tree so far",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return stack[0]",
          body:
            "The loop ends and the bottom of the stack is the root - the whole tree hangs from it.\n\nEvery character is read once and every node is pushed and popped at most once: `O(n)` time, `O(h)` space.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "recovered tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "every node's left and right children hang below it",
            },
            { kind: "answer", label: "return", value: "[1,2,5,3,4,6,7]", sub: "level order · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
