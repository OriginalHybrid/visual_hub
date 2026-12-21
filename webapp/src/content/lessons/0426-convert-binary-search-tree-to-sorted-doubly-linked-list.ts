import type { Lesson } from "../../lib/types";

export const bstToSortedDoublyLinkedList: Lesson = {
  question: 426,
  statement:
    "Given the `root` of a binary search tree, convert it into a sorted circular doubly linked list in place. Each node's `left` pointer becomes `prev` and `right` becomes `next`, the nodes keep their values, and the list is closed into a circle. Return the head - the node with the smallest value.",
  example: {
    input: "root = [4,2,5,1,3]",
    output: "1 <-> 2 <-> 3 <-> 4 <-> 5 (circular)",
    explanation: "Inorder of a BST is sorted, so relinking the nodes in inorder gives the list. 1.left = 5 and 5.right = 1 close the circle.",
  },
  tags: ["Linked List", "Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "inorder-array",
      name: "Inorder + rebuild",
      tagline: "Collect the nodes in inorder, then set each node's left/right from its neighbours in the array.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = []",
        "def inorder(node):",
        "    if not node: return",
        "    inorder(node.left)",
        "    nodes.append(node)",
        "    inorder(node.right)",
        "inorder(root)",
        "n = len(nodes)",
        "for i, node in enumerate(nodes):",
        "    node.left = nodes[i - 1]",
        "    node.right = nodes[(i + 1) % n]",
        "return nodes[0]",
      ],
      code: `def tree_to_doubly_list(root):
    if not root:
        return None
    nodes = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        nodes.append(node)
        inorder(node.right)
    inorder(root)
    n = len(nodes)
    for i, node in enumerate(nodes):
        node.left = nodes[i - 1]
        node.right = nodes[(i + 1) % n]
    return nodes[0]`,
      steps: [
        {
          title: "Inorder dives to the minimum",
          body:
            "Inorder visits left subtree, then node, then right subtree - which for a BST is ascending order. The first node visited is therefore 1, the smallest.\n\nFrom 4 the call stack goes left to 2, then left to 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "visited", 1: "visited", 3: "active" },
              caption: "index i: children 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "left = None", state: "active" },
                { name: "inorder(2)", args: "", state: "waiting" },
                { name: "inorder(4)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Visit 1: nodes = [1]",
          body:
            "1 has no left child, so it is visited: append it to `nodes`, then recurse right (None). The array is the future linked list in order.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nodes (inorder)",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "visited 1", state: "active" },
                { name: "inorder(2)", args: "", state: "waiting" },
                { name: "inorder(4)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Traversal completes: [1, 2, 3, 4, 5]",
          body:
            "Unwinding visits 2, then 3 (2's right child), then 4, then 5. Inorder of a BST is sorted, so `nodes = [1, 2, 3, 4, 5]` - exactly the order the linked list needs.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "nodes (inorder)",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "i = 0: node 1 links to 5 and 2",
          body:
            "Now walk the array with `i`. For `i = 0`, `node = 1`: `nodes[i - 1] = nodes[-1] = 5` (negative index wraps) and `nodes[(0 + 1) % 5] = nodes[1] = 2`.\n\nCompute both neighbours before writing anything: `1.left = 5`, `1.right = 2`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "nodes[-1] = 5", state: "active" },
                { name: "node.right", value: "nodes[1] = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 links to 1 and 3",
          body:
            "`2.left = nodes[0] = 1` and `2.right = nodes[2] = 3`. Together with the previous step the chain 1 <-> 2 is complete, and 2 already points forward to 3.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "doubly linked so far",
              nodes: [1, 2],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "node.left", value: "1" },
                { name: "node.right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 links to 2 and 4",
          body:
            "`3.left = nodes[1] = 2`, `3.right = nodes[3] = 4`. The chain grows one node per iteration, always towards larger values.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "doubly linked so far",
              nodes: [1, 2, 3],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "node", value: "3" }] },
          ],
        },
        {
          title: "i = 3: 4 links to 3 and 5",
          body:
            "`4.left = 3`, `4.right = nodes[4] = 5`. Only one node is left after this.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "doubly linked so far",
              nodes: [1, 2, 3, 4],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "node", value: "4" }] },
          ],
        },
        {
          title: "i = 4: 5 wraps to the head",
          body:
            "`5.left = 4` and `5.right = nodes[(4 + 1) % 5] = nodes[0] = 1`. The modulo is what makes it circular: the last node points back to the first.\n\n`1.left` was already 5 from step i = 0, so both directions of the circle are closed.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "doubly linked list",
              nodes: [1, 2, 3, 4, 5],
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 4, tone: "mint" },
              ],
              cycleTo: 0,
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "node.right", value: "nodes[0] = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return the head, node 1",
          body:
            "`nodes[0]` is the smallest node and the head of the circle. Every pointer was rewritten in place - no new nodes were created.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "returned list",
              nodes: [1, 2, 3, 4, 5],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            { kind: "answer", label: "return", value: "node 1", sub: "1 <-> 2 <-> 3 <-> 4 <-> 5 · circular · O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "divide-conquer",
      name: "Divide & conquer",
      tagline: "Each subtree returns a circular list; splice the root between the left and right lists on the way up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return None",
        "left_head = left_tail = root",
        "right_head = right_tail = root",
        "if root.left:",
        "    left_head = convert(root.left); left_tail = left_head.left",
        "if root.right:",
        "    right_head = convert(root.right); right_tail = right_head.left",
        "left_tail.right, right_head.left = root, root",
        "root.left, root.right = left_tail, right_head",
        "left_head.left, right_tail.right = right_tail, left_head",
        "return left_head",
      ],
      code: `def tree_to_doubly_list(root):
    if not root:
        return None
    left_head = left_tail = root
    right_head = right_tail = root
    if root.left:
        left_head = tree_to_doubly_list(root.left)
        left_tail = left_head.left
    if root.right:
        right_head = tree_to_doubly_list(root.right)
        right_tail = right_head.left
    left_tail.right, right_head.left = root, root
    root.left, root.right = left_tail, right_head
    left_head.left, right_tail.right = right_tail, left_head
    return left_head`,
      steps: [
        {
          title: "Call convert(4)",
          body:
            "The recursive function returns the **head** of a circular doubly linked list. The trick that makes it self-contained: the tail is always `head.left`, so one return value carries both ends.\n\nStart at 4 with all four ends pointing at 4.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "active" },
              caption: "index i: children 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "convert(4)", args: "left/right ends = 4", state: "active" }],
            },
          ],
        },
        {
          title: "Descend left: convert(2)",
          body:
            "4 has a left child, so the left subtree must be converted first. A new frame starts at 2 with all its ends pointing at 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(2)", args: "left/right ends = 2", state: "active" },
                { name: "convert(4)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend again: convert(1)",
          body:
            "2 also has a left child - 1. The stack is now three frames deep and 1 has no children, so the recursion bottoms out here.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "visited", 1: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(1)", args: "leaf", state: "active" },
                { name: "convert(2)", args: "", state: "waiting" },
                { name: "convert(4)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Leaf 1: link the six lines",
          body:
            "For a leaf all four ends are 1, so each of the three link lines is `1.right = 1` plus `1.left = 1` - a one-node circle.\n\nThat is why a leaf can be returned as a list without any special case.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "convert(1) returns",
              nodes: [1],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            {
              kind: "vars",
              items: [
                { name: "left_tail.right", value: "1 → 1" },
                { name: "right_head.left", value: "1 → 1" },
                { name: "head.left", value: "1" },
                { name: "tail.right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Back in 2: left list is [1]",
          body:
            "`left_head = convert(1) = 1` and `left_tail = left_head.left = 1`. One return value gave us both ends of the left circle.\n\nThen the right child 3 is converted before anything is linked.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "visited", 1: "active", 3: "found" },
            },
            { kind: "vars", items: [{ name: "left_head", value: "1", state: "found" }, { name: "left_tail", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right child 3: a leaf circle",
          body:
            "`convert(3)` bottoms out like 1 did: a single node whose `left` and `right` point to itself, so `right_head = right_tail = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "convert(3) returns",
              nodes: [3],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(3)", args: "leaf, returning", state: "returning" },
                { name: "convert(2)", args: "", state: "waiting" },
                { name: "convert(4)", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Link at 2: [1] + 2 + [3]",
          body:
            "Now the three circles are stitched: `1.right = 2` and `3.left = 2`, then `2.left = 1` and `2.right = 3`, then close the circle with `1.left = 3` and `3.right = 1`.\n\nThe subtree 2 returns a circular list 1 <-> 2 <-> 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "convert(2) returns",
              nodes: [1, 2, 3],
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 2, tone: "mint" },
              ],
              cycleTo: 0,
            },
            {
              kind: "vars",
              items: [
                { name: "1.right", value: "2" },
                { name: "2.left", value: "1" },
                { name: "2.right", value: "3" },
                { name: "3.left", value: "2" },
                { name: "1.left", value: "3", state: "active" },
                { name: "3.right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back in 4: left list is [1,2,3]",
          body:
            "`left_head = convert(2) = 1` and `left_tail = left_head.left = 3`. The whole left subtree is one circle; 4 only sees its head and tail.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "active", 1: "found", 2: "visited", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "left_head", value: "1", state: "found" }, { name: "left_tail", value: "1.left = 3", state: "found" }] },
          ],
        },
        {
          title: "Right child 5: another leaf circle",
          body:
            "`convert(5)` returns the one-node circle 5, so `right_head = right_tail = 5`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "convert(5) returns",
              nodes: [5],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            { kind: "vars", items: [{ name: "right_head", value: "5" }, { name: "right_tail", value: "5" }] },
          ],
        },
        {
          title: "Link at 4: everything joins",
          body:
            "Splice root 4 between the left tail 3 and the right head 5: `3.right = 4`, `5.left = 4`, `4.left = 3`, `4.right = 5`. Then close the outer circle: `1.left = 5` and `5.right = 1`.\n\nThe result is the full sorted circle.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "convert(4) returns",
              nodes: [1, 2, 3, 4, 5],
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 4, tone: "mint" },
              ],
              cycleTo: 0,
            },
            {
              kind: "vars",
              items: [
                { name: "3.right", value: "4" },
                { name: "4.left", value: "3" },
                { name: "4.right", value: "5" },
                { name: "5.left", value: "4" },
                { name: "1.left", value: "5", state: "active" },
                { name: "5.right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return head = 1",
          body:
            "The outermost call returns `left_head`, which is 1. Every node was visited once and no list was ever copied - the links are just rewritten in place.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "returned list",
              nodes: [1, 2, 3, 4, 5],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            { kind: "answer", label: "return", value: "node 1", sub: "1 <-> 2 <-> 3 <-> 4 <-> 5 · circular · O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "inorder-prev",
      name: "Inorder with prev",
      tagline: "One inorder walk, linking each node to the previous one as it is visited - head is the first node.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "head = prev = None",
        "def inorder(node):",
        "    if not node: return",
        "    inorder(node.left)",
        "    if prev:",
        "        prev.right = node; node.left = prev",
        "    else:",
        "        head = node",
        "    prev = node",
        "    inorder(node.right)",
        "inorder(root)",
        "head.left = prev; prev.right = head",
        "return head",
      ],
      code: `def tree_to_doubly_list(root):
    if not root:
        return None
    head = prev = None
    def inorder(node):
        nonlocal head, prev
        if not node:
            return
        inorder(node.left)
        if prev:
            prev.right = node
            node.left = prev
        else:
            head = node
        prev = node
        inorder(node.right)
    inorder(root)
    head.left = prev
    prev.right = head
    return head`,
      steps: [
        {
          title: "Descend to the minimum",
          body:
            "Keep two pointers across the whole walk: `head`, the first node visited, and `prev`, the node visited just before the current one.\n\nThe stack dives left: 4 → 2 → 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "BST (level order)",
              values: [4, 2, 5, 1, 3],
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
              ],
              states: { 0: "visited", 1: "visited", 3: "active" },
              caption: "index i: children 2i+1 (left) and 2i+2 (right)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "left = None", state: "active" },
                { name: "inorder(2)", args: "", state: "waiting" },
                { name: "inorder(4)", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "head", value: "None" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Visit 1: prev is None → head = 1",
          body:
            "The very first visited node has no previous node, so it becomes the head. Then `prev = 1` so the next node can link back to it.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "list so far",
              nodes: [1],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "head", value: "1", state: "found" }, { name: "prev", value: "1" }] },
          ],
        },
        {
          title: "Visit 2: link 1 → 2",
          body:
            "Compute the two assignments before moving on: `prev.right = node` → `1.right = 2`, and `node.left = prev` → `2.left = 1`.\n\nThen `prev` advances to 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list so far",
              nodes: [1, 2],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1.right", value: "2", state: "active" },
                { name: "2.left", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Visit 3: link 2 → 3",
          body:
            "After visiting 2 the walk goes to its right child 3. Same links: `2.right = 3` and `3.left = 2`, then `prev = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list so far",
              nodes: [1, 2, 3],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2.right", value: "3", state: "active" },
                { name: "3.left", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Visit 4: link 3 → 4",
          body:
            "The stack unwinds back to 4, which is visited after its whole left subtree. `3.right = 4` and `4.left = 3`; `prev` becomes 4.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list so far",
              nodes: [1, 2, 3, 4],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3.right", value: "4", state: "active" },
                { name: "4.left", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Visit 5: link 4 → 5",
          body:
            "4's right child 5 is visited last. `4.right = 5`, `5.left = 4`, and `prev` ends at 5 - the tail.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list so far (open chain)",
              nodes: [1, 2, 3, 4, 5],
              pointers: [
                { name: "head", index: 0 },
                { name: "prev", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "5 (tail)" }] },
          ],
        },
        {
          title: "Close the circle",
          body:
            "The walk is done. Two assignments finish the circle: `head.left = prev` → `1.left = 5`, and `prev.right = head` → `5.right = 1`.\n\nEvery other node was already linked during the walk.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "doubly linked list",
              nodes: [1, 2, 3, 4, 5],
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 4, tone: "mint" },
              ],
              cycleTo: 0,
            },
            {
              kind: "vars",
              items: [
                { name: "1.left", value: "5", state: "active" },
                { name: "5.right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return head = 1",
          body:
            "Only two pointers are kept across the recursion (`head`, `prev`) plus the call stack of height h. Each node is visited once.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "returned list",
              nodes: [1, 2, 3, 4, 5],
              pointers: [{ name: "head", index: 0 }],
              cycleTo: 0,
            },
            { kind: "answer", label: "return", value: "node 1", sub: "1 <-> 2 <-> 3 <-> 4 <-> 5 · circular · O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
