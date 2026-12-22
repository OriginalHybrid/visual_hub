import type { Lesson } from "../../lib/types";

export const flattenBinaryTree: Lesson = {
  question: 114,
  statement:
    "Given the `root` of a binary tree, flatten it into a linked list in place: after flattening, every `left` child is `null` and every `right` child points to the next node of the tree's preorder traversal.",
  example: {
    input: "root = [1, 2, 5, 3, 4, null, 6]",
    output: "[1, null, 2, null, 3, null, 4, null, 5, null, 6]",
    explanation: "Preorder reads 1, 2, 3, 4, 5, 6, so the flattened tree is a right-only chain in exactly that order.",
  },
  tags: ["Linked List", "Stack", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-then-relink",
      name: "Collect preorder, then relink",
      tagline: "The order never changes - gather the nodes in preorder, then wire each one to the next.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = []",
        "visit(node):",
        "    if node:",
        "        nodes.append(node)",
        "        visit(node.left)",
        "        visit(node.right)",
        "visit(root)",
        "for i in 0..len(nodes)-2:",
        "    nodes[i].right = nodes[i+1]",
        "    nodes[i].left = None",
      ],
      code: `def flatten(root):
    nodes = []
    def visit(node):
        if node:
            nodes.append(node)
            visit(node.left)
            visit(node.right)
    visit(root)
    for i in range(len(nodes) - 1):
        nodes[i].right = nodes[i + 1]
        nodes[i].left = None`,
      steps: [
        {
          title: "visit(1) appends the root",
          body:
            "Flattening only rearranges pointers - the preorder order of the nodes never changes. So collect the nodes in preorder first: `visit` appends a node, then descends left, then right.\n\n`visit(1)` appends 1 and dives into the left subtree.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              caption: "the LeetCode level-order list [1, 2, 5, 3, 4, null, 6] · preorder is 1, 2, 3, 4, 5, 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit(1)", args: "appending 1", state: "active" }],
            },
            { kind: "array", label: "nodes · preorder so far", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "visit(2) → visit(3)",
          body:
            "Next in preorder is the left child: `visit(2)` appends 2 and immediately descends left again, so `visit(3)` appends 3.\n\nThe call stack now holds three unfinished calls.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              caption: "collected so far: 1, 2 - now descending into 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(3)", args: "appending 3", state: "active" },
                { name: "visit(2)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "nodes · preorder so far", values: [1, 2, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "3 is a leaf → try 2's right",
          body:
            "Both children of 3 are `None`, so `visit(3)` returns. Back inside `visit(2)` the next line is `visit(node.right)` - node 4 gets appended.\n\nPreorder always finishes a node's whole left subtree before touching its right one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
              ],
              caption: "3 is a leaf · next in preorder is 2's right child 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(4)", args: "appending 4", state: "active" },
                { name: "visit(2)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "nodes · preorder so far", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "1's right side: 5 then 6",
          body:
            "Node 4 is a leaf too, so the whole left subtree of 1 unwinds. `visit(1)` then calls `visit(node.right)`: 5 is appended, and 5's right child 6 after it.\n\nCollection complete - preorder is `[1, 2, 3, 4, 5, 6]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "active" },
              ],
              caption: "1's left subtree is done · now 5, then 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(6)", args: "appending 6", state: "active" },
                { name: "visit(5)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nodes · preorder so far",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Relink i = 0: 1 → 2",
          body:
            "Now the second loop walks the collected array. `nodes[0].right = nodes[1]` turns 1's right pointer into 2, then `nodes[0].left = None` deletes the old left edge.\n\nThe array already holds the final order, so relinking is a single pass over it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "chain being built",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "nodes[i].right", value: "2" }, { name: "nodes[i].left", value: "None" }] },
          ],
        },
        {
          title: "The loop finishes: 5 → 6",
          body:
            "Every iteration repeats the same two writes. At `i = 4`, 5 points to 6 - and 6 is a leaf, so its left pointer is already `None`.\n\nThe chain is complete after one pass, but the `nodes` array is still holding all n nodes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "chain being built",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "answer",
              label: "result",
              value: "1 → 2 → 3 → 4 → 5 → 6",
              sub: "in place · O(n) time but O(n) extra space for nodes",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-postorder",
      name: "Reverse postorder with prev",
      tagline: "Process right, then left, then the node itself - each finished node points at the head built so far.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "prev = None",
        "visit(node):",
        "    if node:",
        "        visit(node.right)",
        "        visit(node.left)",
        "        node.right = prev",
        "        node.left = None",
        "        prev = node",
        "visit(root)",
      ],
      code: `def flatten(root):
    prev = None
    def visit(node):
        nonlocal prev
        if node:
            visit(node.right)
            visit(node.left)
            node.right = prev
            node.left = None
            prev = node
    visit(root)`,
      steps: [
        {
          title: "Link nodes on the way back up",
          body:
            "The key observation: if both subtrees are already flattened, a node only has to point its right at the finished suffix and become the new head.\n\n`prev` is that head. Recursing right first, then left, visits nodes in reverse preorder (6, 5, 4, 3, 2, 1), so each node finds a finished chain waiting on its right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              caption: "preorder: 1 → 2 → 3 → 4 → 5 → 6 · reverse preorder processes it backwards",
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "visit(1)", args: "descend right first", state: "active" }],
            },
          ],
        },
        {
          title: "Deepest right: visit(6)",
          body:
            "`visit(1)` asks its right child first: `visit(5)`, which asks `visit(6)`. Node 6 has no children, so it is the first node to finish.\n\nReverse preorder starts exactly where preorder ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R", state: "active" },
              ],
              caption: "the right spine is visited first: 1, 5, 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(6)", args: "no children", state: "active" },
                { name: "visit(5)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 links to prev = None",
          body:
            "Time to link. `node.right = prev` sets 6's right to `None` (nothing comes after it), `node.left = None` drops its left pointer, and `prev = node` makes 6 the head of the finished suffix.\n\nNo arithmetic - just watch `prev` change from `None` to `6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev before", value: "None" },
                { name: "6.right ← prev", value: "None" },
                { name: "prev after", value: "6", state: "new" },
              ],
            },
            { kind: "list", label: "flattened suffix", nodes: [6], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(6)", args: "returns 6", state: "returning" },
                { name: "visit(5)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 links to 6",
          body:
            "`visit(5)` resumes: its left child is `None`, so it goes straight to the linking lines. `5.right = prev` (which is 6), `5.left = None`, and `prev` becomes 5.\n\nThe chain grows from the back: 5 → 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev before", value: "6" },
                { name: "5.right ← prev", value: "6" },
                { name: "prev after", value: "5", state: "new" },
              ],
            },
            { kind: "list", label: "flattened suffix", nodes: [5, 6], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(5)", args: "returns 5", state: "returning" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 links to 5",
          body:
            "Back in `visit(1)`, the left subtree begins: `visit(2)` → `visit(4)` first, because right comes before left. Node 4 points to the head `prev = 5` and becomes the new head.\n\nChain: 4 → 5 → 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev before", value: "5" },
                { name: "4.right ← prev", value: "5" },
                { name: "prev after", value: "4", state: "new" },
              ],
            },
            { kind: "list", label: "flattened suffix", nodes: [4, 5, 6], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(4)", args: "returns 4", state: "returning" },
                { name: "visit(2)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 links to 4",
          body:
            "`visit(4)` returned, and `visit(2)` now explores its left child 3. The same three writes: `3.right = prev` (4), drop the left pointer, `prev = 3`.\n\nChain: 3 → 4 → 5 → 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev before", value: "4" },
                { name: "3.right ← prev", value: "4" },
                { name: "prev after", value: "3", state: "new" },
              ],
            },
            { kind: "list", label: "flattened suffix", nodes: [3, 4, 5, 6], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(3)", args: "returns 3", state: "returning" },
                { name: "visit(2)", args: "waiting", state: "waiting" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 links to 3",
          body:
            "Both children of 2 are done, so 2 itself links: `2.right = 3`, `2.left = None`, `prev = 2`.\n\nChain: 2 → 3 → 4 → 5 → 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev before", value: "3" },
                { name: "2.right ← prev", value: "3" },
                { name: "prev after", value: "2", state: "new" },
              ],
            },
            { kind: "list", label: "flattened suffix", nodes: [2, 3, 4, 5, 6], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(2)", args: "returns 2", state: "returning" },
                { name: "visit(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 links to 2 - done",
          body:
            "The root finishes last: `1.right = 2`, `1.left = None`, `prev = 1`. The recursion unwinds completely.\n\nEach node was visited once and relinked once - O(n) time and only O(h) stack space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "final chain",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "answer",
              label: "result",
              value: "1 → 2 → 3 → 4 → 5 → 6",
              sub: "O(n) time · O(h) stack space",
            },
          ],
        },
      ],
    },
    {
      id: "morris-constant-space",
      name: "Morris-style O(1) space",
      tagline: "For each node, splice its right subtree under the rightmost node of its left subtree - no stack at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cur = root",
        "while cur:",
        "    if cur.left:",
        "        tail = cur.left",
        "        while tail.right:",
        "            tail = tail.right",
        "        tail.right = cur.right",
        "        cur.right = cur.left",
        "        cur.left = None",
        "    cur = cur.right",
      ],
      code: `def flatten(root):
    cur = root
    while cur:
        if cur.left:
            tail = cur.left
            while tail.right:
                tail = tail.right
            tail.right = cur.right
            cur.right = cur.left
            cur.left = None
        cur = cur.right`,
      steps: [
        {
          title: "cur = 1 has a left child",
          body:
            "Morris-style flattening uses no stack. The plan for a node: take its left subtree, find that subtree's rightmost node, hang the old right subtree under it, then move the left subtree to the right.\n\nAt `cur = 1`, `cur.left = 2` exists, so the plan starts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 0 }],
              caption: "cur starts at the root 1",
            },
            { kind: "vars", items: [{ name: "cur", value: "1" }, { name: "cur.left", value: "2" }] },
          ],
        },
        {
          title: "Walk to the rightmost of 2's subtree",
          body:
            "Start `tail = 2` and follow right pointers: `2.right = 4`, then `4.right = None` - the walk stops at 4.\n\nNode 4 is the end of the left subtree, and the old right subtree (5 → 6) will be attached below it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 0 }, { name: "tail", node: 4 }],
              caption: "walk right from 2: 2.right = 4, and 4.right is None - so tail = 4",
            },
            { kind: "vars", items: [{ name: "tail walk", value: "2 → 4" }, { name: "4.right", value: "None" }] },
          ],
        },
        {
          title: "Attach: 4.right = 5",
          body:
            "`tail.right = cur.right` splices the old right subtree under 4. Node 5 (and 6 below it) now hang off 4.\n\nNothing is lost: the whole tree is still reachable from 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 0 }, { name: "tail", node: 4 }],
              caption: "4.right = 5 splices the old right subtree under the tail 4",
            },
            { kind: "vars", items: [{ name: "cur.right", value: "5" }, { name: "tail.right", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Move left to right: 1.right = 2",
          body:
            "Now the actual rotation: `cur.right = cur.left` puts 2 on the right, and `cur.left = None` clears the left pointer.\n\nAfter this, 1 has no left child - it is already final.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 0 }],
              caption: "1.right = 2 and 1.left = None - node 1 is already final",
            },
            { kind: "vars", items: [{ name: "1.right", value: "2" }, { name: "1.left", value: "None" }] },
          ],
        },
        {
          title: "cur moves to 2",
          body:
            "`cur = cur.right` follows the newly linked chain. Node 1 is finished; the next node to process is 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 1 }],
              caption: "cur slides right to 2",
            },
            { kind: "vars", items: [{ name: "cur", value: "2" }] },
          ],
        },
        {
          title: "At 2: the tail of 3 is 3",
          body:
            "`2.left = 3` exists, so repeat. Start `tail = 3`; `3.right` is `None`, so the while loop never runs.\n\nThe rightmost node of 3's subtree is 3 itself.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 1 }, { name: "tail", node: 3 }],
              caption: "2.left = 3 · 3.right is None, so the tail of 3's subtree is 3 itself",
            },
            { kind: "vars", items: [{ name: "tail", value: "3" }, { name: "3.right", value: "None" }] },
          ],
        },
        {
          title: "Attach: 3.right = 4",
          body:
            "`tail.right = cur.right` - node 3 now points to 4, the old right child of 2. The subtree 4 → 5 → 6 moved one level down.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 1 }, { name: "tail", node: 3 }],
              caption: "3.right = 4 - the subtree 4 → 5 → 6 moves one level down",
            },
            { kind: "vars", items: [{ name: "cur.right", value: "4" }, { name: "tail.right", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Move: 2.right = 3, 2.left = None",
          body:
            "The same rotation one level down: 3 becomes 2's right child and 2's left pointer is cleared.\n\nThe chain 1 → 2 → 3 → 4 → 5 → 6 is taking shape.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "6", parent: 2, side: "R" },
              ],
              pointers: [{ name: "cur", node: 1 }],
              caption: "2.right = 3 and 2.left = None",
            },
            { kind: "vars", items: [{ name: "2.right", value: "3" }, { name: "2.left", value: "None" }] },
          ],
        },
        {
          title: "No left children left → slide right",
          body:
            "`cur` becomes 3, then 4, 5, 6 - none of them has a left child anymore, so the `if` never fires again. The loop just follows right pointers until `cur = None`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "6", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "cur", node: 5 }],
              caption: "no left children remain - cur just slides right: 3, 4, 5, 6",
            },
            { kind: "vars", items: [{ name: "cur", value: "6 → None" }] },
          ],
        },
        {
          title: "Done: O(1) extra space",
          body:
            "Every node ended in one right-only chain in preorder: 1 → 2 → 3 → 4 → 5 → 6. Each left edge is walked a constant number of times overall, so the work is O(n) with O(1) extra space.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "final chain",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "result",
              value: "1 → 2 → 3 → 4 → 5 → 6",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
