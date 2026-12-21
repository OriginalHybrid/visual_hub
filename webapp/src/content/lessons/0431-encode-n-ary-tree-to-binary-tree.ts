import type { Lesson } from "../../lib/types";

export const encodeNAryTreeToBinaryTree: Lesson = {
  question: 431,
  statement:
    "Design a codec that encodes an n-ary tree into a binary tree and decodes that binary tree back into the original n-ary tree. `encode(root)` returns a `TreeNode`; `decode(data)` returns a `Node`. Any binary tree is accepted as long as `decode(encode(root))` reproduces `root` exactly.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "[1,null,3,2,4,null,5,6]",
    explanation:
      "The n-ary tree has 1 → [3, 2, 4] and 3 → [5, 6]. The codec may build any binary tree, as long as decoding it gives this tree back.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Design", "Binary Tree"],
  approaches: [
    {
      id: "recursive-left-child-right-sibling",
      name: "Recursive left-child / right-sibling",
      tagline:
        "Binary left = first child, binary right = next sibling. Encode top-down; decode by walking the left chain and each right link.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "encode(node):",
        "    if node is None: return None",
        "    b = TreeNode(node.val)",
        "    b.left = link(node.children, 0)",
        "    return b",
        "link(children, i):",
        "    if i == len(children): return None",
        "    b = encode(children[i])",
        "    b.right = link(children, i + 1)",
        "    return b",
        "decode(data):",
        "    if data is None: return None",
        "    node = Node(data.val)",
        "    c = data.left",
        "    while c:",
        "        node.children.append(decode(c))",
        "        c = c.right",
        "    return node",
      ],
      code: `def encode(root):
    if not root:
        return None
    b = TreeNode(root.val)
    b.left = link(root.children, 0)
    return b

def link(children, i):
    if i == len(children):
        return None
    node = encode(children[i])
    node.right = link(children, i + 1)
    return node

def decode(data):
    if not data:
        return None
    node = Node(data.val)
    child = data.left
    while child:
        node.children.append(decode(child))
        child = child.right
    return node`,
      steps: [
        {
          title: "Left = first child, right = next sibling",
          body:
            "Every n-ary node becomes one binary node with the same value. The binary **left** pointer is reused as *first child* and the binary **right** pointer as *next sibling* - the classic left-child/right-sibling representation.\n\nFor `1 → [3, 2, 4]` and `3 → [5, 6]`: 3 is 1's first child (`1.left = 3`), 2 is 3's next sibling (`3.right = 2`), and 4 follows 2 (`2.right = 4`). No information is lost - the two pointers together describe the whole n-ary shape.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "hash",
              label: "n-ary tree",
              entries: [
                { key: "1", value: "children [3, 2, 4]", state: "active" },
                { key: "3", value: "children [5, 6]" },
                { key: "2, 4, 5, 6", value: "children []", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "binary pointers",
              entries: [
                { key: "b.left", value: "first child", state: "new" },
                { key: "b.right", value: "next sibling", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "n-ary level order",
              values: [1, 3, 2, 4, 5, 6],
              indexLabels: ["root", "1.0", "1.1", "1.2", "3.0", "3.1"],
              caption: "3, 2, 4 are children of 1 · 5, 6 are children of 3",
            },
          ],
        },
        {
          title: "Encode 1: first child is 3",
          body:
            "Read 1's children: `[3, 2, 4]`. The first one, `children[0] = 3`, is what `link` encodes first - and that encoded node becomes `b(1).left`.\n\nSo the binary root is 1, and its left pointer starts the child chain.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "n-ary tree",
              entries: [
                { key: "1", value: "children [3, 2, 4]", state: "active" },
                { key: "3", value: "children [5, 6]" },
                { key: "2, 4, 5, 6", value: "children []", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [{ key: "b(1)", value: "left → 3 · right → ∅", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "children[0]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3's next sibling is 2 → right = 2",
          body:
            "Inside 1's child list, after `children[0] = 3` comes `children[1] = 2`. So the binary right pointer of 3 is set to 2.\n\nWatch the double meaning: `3.right = 2` says *2 is 3's next sibling*, not 3's child. Then 2 continues the same chain.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "children of 1",
              nodes: [3, 2, 4],
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(1)", value: "left → 3 · right → ∅" },
                { key: "b(3)", value: "left → 5 · right → 2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "children[i + 1]", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "5's next sibling is 6",
          body:
            "Now encode 3's own children `[5, 6]`: 5 is first, so `b(3).left = 5`; and `children[1] = 6` follows 5, so `b(5).right = 6`.\n\nThe 6 branch is the same code, one level deeper.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "children of 3",
              nodes: [5, 6],
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(3)", value: "left → 5 · right → 2" },
                { key: "b(5)", value: "left → ∅ · right → 6", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "children[i + 1]", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2's next sibling is 4",
          body:
            "Back in 1's child list: after 2 comes 4, so `b(2).right = 4`. The chain 3 → 2 → 4 is now complete.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "children of 1",
              nodes: [3, 2, 4],
              states: { 0: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i+1", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(1)", value: "left → 3 · right → ∅" },
                { key: "b(3)", value: "left → 5 · right → 2" },
                { key: "b(2)", value: "left → ∅ · right → 4", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "children[i + 1]", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "No more siblings → right = ∅",
          body:
            "For 4, `i = 2` and `len(children) = 3`, so the next index is 3 - out of range. `link` returns `None`, leaving `4.right = ∅`. The same happens for 6.\n\nThis is the base case that ends every sibling chain.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "children of 1",
              nodes: [3, 2, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "next index",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 == len(children) → return None",
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(4)", value: "left → ∅ · right → ∅", state: "active" },
                { key: "b(6)", value: "left → ∅ · right → ∅", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The finished binary tree",
          body:
            "Every n-ary node is now a binary node: left runs down to the first child, right runs across to the next sibling.\n\nThe exact binary shape is not unique - some solutions mirror it (left = sibling, right = child). Any convention is accepted as long as encode and decode agree.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "binary mapping",
              entries: [
                { key: "b(1)", value: "left → 3 · right → ∅", state: "found" },
                { key: "b(3)", value: "left → 5 · right → 2", state: "found" },
                { key: "b(2)", value: "left → ∅ · right → 4", state: "found" },
                { key: "b(5)", value: "left → ∅ · right → 6", state: "found" },
                { key: "b(4)", value: "left → ∅ · right → ∅", state: "found" },
                { key: "b(6)", value: "left → ∅ · right → ∅", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "binary level order",
              values: [1, 3, "∅", 5, 2, "∅", 6, "∅", 4],
              indexLabels: ["root", "1.L", "1.R", "3.L", "3.R", "5.L", "5.R", "2.L", "2.R"],
              caption: "∅ marks an empty pointer",
            },
          ],
        },
        {
          title: "Decode: 1's left chain",
          body:
            "Decoding reverses the trick. Start at the binary root: `child = data.left = 3`. Decode 3 and append it to 1's children, then follow `child = child.right`: 2, then 4.\n\nThe recursive `decode(3)` handles 3's own children - and it never touches `3.right`, so the sibling chain stays intact for the outer loop.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "left chain of 1",
              nodes: [3, 2, 4],
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "hash",
              label: "decoded so far",
              entries: [{ key: "1", value: "children [3]", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "child = data.left", value: "3", state: "active" },
                { name: "child.right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Inside decode(3): 5 → 6",
          body:
            "The recursive call on 3 starts its own walk at `3.left = 5`: append 5, follow `5.right = 6`, append 6, then `6.right = ∅` stops it. So 3 ends with children `[5, 6]`.\n\nEach binary node is consumed exactly once, by exactly one level of the recursion.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "list",
              label: "left chain of 3",
              nodes: [5, 6],
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "hash",
              label: "decoded so far",
              entries: [{ key: "3", value: "children [5, 6]", state: "new" }],
            },
            {
              kind: "vars",
              items: [{ name: "child = 3.left", value: "5", state: "active" }],
            },
          ],
        },
        {
          title: "Back out: 2, 4, then ∅",
          body:
            "Control returns to 1's loop: `child = 3.right = 2` → append, `2.right = 4` → append, `4.right = ∅` → stop. 1 has children `[3, 2, 4]` again.\n\nEvery node was visited once: O(n) time, O(h) recursion space. The round trip returns the original n-ary tree.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "decoded n-ary tree",
              entries: [
                { key: "1", value: "children [3, 2, 4]", state: "found" },
                { key: "3", value: "children [5, 6]", state: "found" },
                { key: "2, 4, 5, 6", value: "children []" },
              ],
            },
            {
              kind: "answer",
              label: "round trip",
              value: "[1,null,3,2,4,null,5,6]",
              sub: "decode(encode(root)) · O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline:
        "Pair every n-ary node with its binary twin in a queue; build each child chain while you pop. No recursion, no depth limit.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "encode(root):",
        "    if root is None: return None",
        "    b_root = TreeNode(root.val)",
        "    q = deque([(root, b_root)])",
        "    while q:",
        "        node, b = q.popleft()",
        "        prev = None",
        "        for child in node.children:",
        "            sib = TreeNode(child.val)",
        "            q.append((child, sib))",
        "            if prev: prev.right = sib",
        "            else: b.left = sib",
        "            prev = sib",
        "    return b_root",
        "decode(data):",
        "    if data is None: return None",
        "    root = Node(data.val)",
        "    q = deque([(data, root)])",
        "    while q:",
        "        b, node = q.popleft()",
        "        child = b.left",
        "        while child:",
        "            node.children.append(Node(child.val))",
        "            q.append((child, node.children[-1]))",
        "            child = child.right",
        "    return root",
      ],
      code: `from collections import deque

def encode(root):
    if not root:
        return None
    b_root = TreeNode(root.val)
    q = deque([(root, b_root)])
    while q:
        node, b = q.popleft()
        prev = None
        for child in node.children:
            sib = TreeNode(child.val)
            q.append((child, sib))
            if prev:
                prev.right = sib
            else:
                b.left = sib
            prev = sib
    return b_root

def decode(data):
    if not data:
        return None
    root = Node(data.val)
    q = deque([(data, root)])
    while q:
        b, node = q.popleft()
        child = b.left
        while child:
            node.children.append(Node(child.val))
            q.append((child, node.children[-1]))
            child = child.right
    return root`,
      steps: [
        {
          title: "Queue of (n-ary, binary) pairs",
          body:
            "Breadth-first instead of recursion. The queue stores pairs: an n-ary node and the binary node that already represents it. When a pair is popped, the n-ary node's children are turned into one binary chain.\n\nStart with the roots paired: `(1, b1)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "queue (front → back)",
              entries: [{ key: "q[0]", value: "(1, b1)", state: "active" }],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [{ key: "b(1)", value: "left → ? · right → ∅" }],
            },
          ],
        },
        {
          title: "Pop 1: first child 3 → left",
          body:
            "Pop `(1, b1)`. The children of 1 are `[3, 2, 4]`, so the first iteration creates binary node 3. `prev` is still `None`, therefore `b(1).left = 3`, and `(3, b3)` joins the queue.\n\nAlways the first child goes on the left pointer.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "n-ary tree",
              entries: [
                { key: "1", value: "children [3, 2, 4]", state: "active" },
                { key: "3", value: "children [5, 6]" },
              ],
            },
            {
              kind: "hash",
              label: "binary so far",
              entries: [{ key: "b(1)", value: "left → 3 · right → ∅", state: "new" }],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [{ key: "q[0]", value: "(3, b3)", state: "new" }],
            },
          ],
        },
        {
          title: "2 and 4 chain on the right",
          body:
            "Second iteration: `prev = b3`, so `b3.right = b2` instead of touching the left pointer. Third iteration: `prev = b2`, so `b2.right = b4`. Both pairs are enqueued.\n\nThe result is the same chain as the recursive version: `b1.left = 3 → 2 → 4`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "b(1).left chain",
              nodes: [3, 2, 4],
              pointers: [
                { name: "prev", index: 1 },
                { name: "sib", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(3, b3)" },
                { key: "q[1]", value: "(2, b2)", state: "new" },
                { key: "q[2]", value: "(4, b4)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 3: chain 5 → 6",
          body:
            "Pop `(3, b3)`. Its children are `[5, 6]`: 5 becomes `b3.left`, then 6 becomes `b5.right` because `prev = b5`.\n\nOnly real children are enqueued - 5 and 6 - never empty pointers.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(1)", value: "left → 3 · right → ∅" },
                { key: "b(3)", value: "left → 5 · right → 2" },
                { key: "b(5)", value: "left → ∅ · right → 6", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(2, b2)" },
                { key: "q[1]", value: "(4, b4)" },
                { key: "q[2]", value: "(5, b5)", state: "new" },
                { key: "q[3]", value: "(6, b6)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 and 4: no children",
          body:
            "Both 2 and 4 are leaves, so their `children` list is empty: the inner `for` loop never runs and their left pointers stay `∅`. The queue drains - every n-ary node was visited once.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "binary so far",
              entries: [
                { key: "b(2)", value: "left → ∅ · right → 4", state: "active" },
                { key: "b(4)", value: "left → ∅ · right → ∅", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [],
              emptyHint: "empty - all pairs processed",
            },
          ],
        },
        {
          title: "The finished binary tree",
          body:
            "Identical shape to the recursive approach - the queue order does not change the pointers, only the order in which nodes are created.\n\nSame tree, same O(n) work, but the queue lives on the heap instead of the call stack.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "binary mapping",
              entries: [
                { key: "b(1)", value: "left → 3 · right → ∅", state: "found" },
                { key: "b(3)", value: "left → 5 · right → 2", state: "found" },
                { key: "b(2)", value: "left → ∅ · right → 4", state: "found" },
                { key: "b(5)", value: "left → ∅ · right → 6", state: "found" },
                { key: "b(4)", value: "left → ∅ · right → ∅", state: "found" },
                { key: "b(6)", value: "left → ∅ · right → ∅", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "binary level order",
              values: [1, 3, "∅", 5, 2, "∅", 6, "∅", 4],
              indexLabels: ["root", "1.L", "1.R", "3.L", "3.R", "5.L", "5.R", "2.L", "2.R"],
              caption: "∅ marks an empty pointer",
            },
          ],
        },
        {
          title: "Decode: pop (b1, n1)",
          body:
            "Decoding uses the same queue. Pop `(b1, n1)` and walk `b1.left`: 3, then `3.right = 2`, then `2.right = 4`, then `∅`. Each value becomes a child of n1, and each binary node is enqueued with its new n-ary node.\n\nSo the whole left chain of a binary node is exactly the child list of its n-ary node.",
          pseudoLine: 21,
          codeLine: 28,
          visual: [
            {
              kind: "list",
              label: "left chain of b1",
              nodes: [3, 2, 4],
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "hash",
              label: "decoded",
              entries: [{ key: "1", value: "children [3, 2, 4]", state: "new" }],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "(b3, n3)", state: "new" },
                { key: "q[1]", value: "(b2, n2)", state: "new" },
                { key: "q[2]", value: "(b4, n4)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Decode 3: 5 → 6",
          body:
            "Next pair is `(b3, n3)`. Its left chain is `5 → 6`, so n3 gets children `[5, 6]` and `(b5, n5)`, `(b6, n6)` are enqueued. Leaves enqueue nothing.",
          pseudoLine: 23,
          codeLine: 30,
          visual: [
            {
              kind: "list",
              label: "left chain of b3",
              nodes: [5, 6],
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "hash",
              label: "decoded",
              entries: [
                { key: "1", value: "children [3, 2, 4]" },
                { key: "3", value: "children [5, 6]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All pairs processed → round trip",
          body:
            "4 and 6 are leaves, so the queue empties and every child list was rebuilt. The decoded n-ary tree is `[1,null,3,2,4,null,5,6]` - the tree we started from.\n\nEncode visits each node once, decode visits each node once: O(n) time, O(n) queue space.",
          pseudoLine: 26,
          codeLine: 33,
          visual: [
            {
              kind: "hash",
              label: "decoded n-ary tree",
              entries: [
                { key: "1", value: "children [3, 2, 4]", state: "found" },
                { key: "3", value: "children [5, 6]", state: "found" },
                { key: "2, 4, 5, 6", value: "children []" },
              ],
            },
            {
              kind: "answer",
              label: "round trip",
              value: "[1,null,3,2,4,null,5,6]",
              sub: "decode(encode(root)) · O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
