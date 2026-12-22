import type { Lesson } from "../../lib/types";

export const cloneNaryTree: Lesson = {
  question: 1490,
  statement:
    "Given the `root` of an n-ary tree, return a deep copy (clone) of it. Every node in the clone is a new object with the same value and the same children, in the same order. A `Node` has an integer `val` and a list `children`.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "[1,null,3,2,4,null,5,6]",
    explanation:
      "Level-order with null as a level separator: 1 has children 3, 2, 4 and 3 has children 5, 6. The output reads the same because the shape is the same - but every node is a brand-new object.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Hash Table"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Copy the node, then let the same function copy each child and attach it.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def clone(node):",
        "    if node is None:",
        "        return None",
        "    copy = Node(node.val)",
        "    for child in node.children:",
        "        copy.children.append(clone(child))",
        "    return copy",
      ],
      code: `def clone_tree(root):
    if root is None:
        return None
    copy = Node(root.val)
    for child in root.children:
        copy.children.append(clone_tree(child))
    return copy`,
      steps: [
        {
          title: "One new node per node",
          body:
            "A deep copy never reuses a node: every original node gets a brand-new `Node` with the same value, and its children list is filled by cloning each child recursively.\n\nStart with `clone_tree(1)`. The `Node` class (`val`, `children`) is assumed to exist already.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "clone_tree(1)", args: "children 3, 2, 4", state: "active" }],
            },
            { kind: "hash", label: "copies so far", entries: [], emptyHint: "nothing copied yet" },
          ],
        },
        {
          title: "1 is not None: create 1'",
          body:
            "The base case only fires for `None`, and 1 is a real node. So build a fresh copy with the same value - call it `1'` - whose children list starts empty.\n\n`1'` is a different object from `1`; that is what “deep” means.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "clone_tree(1)", args: "copy = 1' · children pending", state: "active" }],
            },
            { kind: "hash", label: "copies so far", entries: [{ key: "1", value: "1'", state: "new" }] },
          ],
        },
        {
          title: "First child: clone_tree(3)",
          body:
            "The loop takes the first child, 3, and recurses. The parent frame pauses with `1'` half-built: no children are attached yet.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(3)", args: "children 5, 6", state: "active" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "children of 1",
              values: [3, 2, 4],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "next", index: 0 }],
            },
          ],
        },
        {
          title: "Inside 3: create 3'",
          body:
            "Same ritual one level down: 3 is not `None`, so create `3'` with value 3. Then clone its children, starting with 5.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(3)", args: "copy = 3' · children pending", state: "active" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies so far",
              entries: [
                { key: "1", value: "1'" },
                { key: "3", value: "3'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Descend to 5: clone_tree(5)",
          body:
            "The first child of 3 is 5. The call stack grows again - three frames deep, each waiting for the one above it to return a copy.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(5)", args: "no children", state: "active" },
                { name: "clone_tree(3)", args: "3' waiting for children", state: "waiting" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "children of 3",
              values: [5, 6],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "next", index: 0 }],
            },
          ],
        },
        {
          title: "5 is a leaf: return 5'",
          body:
            "5 has no children, so the loop body never runs and the frame returns its copy `5'`. The parent 3 receives it and appends it to `3'.children`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(5)", args: "returns 5'", state: "returning" },
                { name: "clone_tree(3)", args: "3' waiting for children", state: "waiting" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies so far",
              entries: [
                { key: "1", value: "1'" },
                { key: "3", value: "3'" },
                { key: "5", value: "5'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back in 3: clone_tree(6)",
          body:
            "`5'` is attached; now the second child of 3 is cloned. `6` is a leaf as well, so its call will return a copy immediately.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(6)", args: "no children", state: "active" },
                { name: "clone_tree(3)", args: "3' has [5'] · waiting for 6", state: "waiting" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "children of 3",
              values: [5, 6],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
          ],
        },
        {
          title: "6 is a leaf: return 6'",
          body:
            "6 has no children, so it returns `6'` and 3 appends it too. Both children of 3 are now copied, in their original order.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(6)", args: "returns 6'", state: "returning" },
                { name: "clone_tree(3)", args: "3' has [5', 6'] · returning", state: "waiting" },
                { name: "clone_tree(1)", args: "1' waiting for children", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies so far",
              entries: [
                { key: "1", value: "1'" },
                { key: "3", value: "3'" },
                { key: "5", value: "5'" },
                { key: "6", value: "6'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 returns 3' with [5', 6']",
          body:
            "The frame for 3 hands `3'` back to 1, which appends it to `1'.children`. The subtree under 3 is fully cloned.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(3)", args: "returns 3'", state: "returning" },
                { name: "clone_tree(1)", args: "1' has [3'] · next child 2", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies so far",
              entries: [
                { key: "1", value: "1'" },
                { key: "3", value: "3' → [5', 6']", state: "found" },
                { key: "5", value: "5'" },
                { key: "6", value: "6'" },
              ],
            },
          ],
        },
        {
          title: "Siblings 2 and 4 are leaves too",
          body:
            "The remaining children of 1, cities 2 and 4, have no children. `clone_tree(2)` returns `2'` at once, then `clone_tree(4)` returns `4'`.\n\n`1'.children` is now `[3', 2', 4']` - the same order as the original.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "clone_tree(2)", args: "returns 2' immediately", state: "active" },
                { name: "clone_tree(1)", args: "1' has [3'] · next child 4", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "copies so far",
              entries: [
                { key: "1", value: "1' → [3', 2', 4']", state: "found" },
                { key: "2", value: "2'", state: "new" },
                { key: "3", value: "3' → [5', 6']" },
                { key: "4", value: "4'", state: "new" },
                { key: "5", value: "5'" },
                { key: "6", value: "6'" },
              ],
            },
          ],
        },
        {
          title: "1 returns 1' - the whole clone",
          body:
            "Every frame has returned, and the root's copy has all three children attached. The clone has the same values and shape as the original, but no node is shared.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "clone_tree(1)", args: "returns 1'", state: "returning" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "1'",
              sub: "serialized: [1,null,3,2,4,null,5,6] · O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Keep a queue of (original, copy) pairs and clone each node's children as it is popped.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "if root is None: return None",
        "copy = Node(root.val)",
        "queue = deque([(root, copy)])",
        "while queue:",
        "    node, dup = queue.popleft()",
        "    for child in node.children:",
        "        child_copy = Node(child.val)",
        "        dup.children.append(child_copy)",
        "        queue.append((child, child_copy))",
        "return copy",
      ],
      code: `from collections import deque
def clone_tree(root):
    if not root:
        return None
    copy = Node(root.val)
    q = deque([(root, copy)])
    while q:
        node, dup = q.popleft()
        for child in node.children:
            child_copy = Node(child.val)
            dup.children.append(child_copy)
            q.append((child, child_copy))
    return copy`,
      steps: [
        {
          title: "Queue holds (original, copy) pairs",
          body:
            "Breadth-first version: create the root's copy, then keep a queue of pairs - the node still to be expanded and the copy that must receive its children.\n\nEach pair is popped once, and every child is cloned exactly then.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(1, 1')"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "copies so far", entries: [{ key: "1", value: "1'", state: "new" }] },
          ],
        },
        {
          title: "Pop (1, 1'): expand its children",
          body:
            "Take the pair at the front. `node = 1` is the original to read, `dup = 1'` is the copy to fill.\n\nThe queue is empty for now, but the children of 1 are about to be enqueued.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: [],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "dup", value: "1'" },
              ],
            },
          ],
        },
        {
          title: "Child 3 → create 3', attach, enqueue",
          body:
            "For each child: make a new node with the same value, append it to `dup.children`, and enqueue the pair so `3'`'s own children get cloned later.\n\nAfter child 3: `1'.children = [3']` and the queue holds `(3, 3')`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(3, 3')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "children of 1'",
              values: ["3'"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "copies so far", entries: [{ key: "1", value: "1'" }, { key: "3", value: "3'", state: "new" }] },
          ],
        },
        {
          title: "Child 2 → 2'",
          body:
            "Next child of 1: create `2'`, append it to `1'`, and enqueue `(2, 2')`.\n\n`1'.children = [3', 2']`, queue `[(3, 3'), (2, 2')]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(3, 3')", "(2, 2')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "children of 1'",
              values: ["3'", "2'"],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Child 4 → 4'",
          body:
            "Last child of 1: `4'` is created, attached and enqueued. The copy of 1 now has exactly the original's children in order: `[3', 2', 4']`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(3, 3')", "(2, 2')", "(4, 4')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "children of 1'",
              values: ["3'", "2'", "4'"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Pop (3, 3')",
          body:
            "The front pair is now `(3, 3')`. `3` has children 5 and 6, so both will be cloned and attached to `3'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(2, 2')", "(4, 4')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "dup", value: "3'" },
                { name: "children", value: "5, 6" },
              ],
            },
          ],
        },
        {
          title: "Child 5 → 5'",
          body:
            "Create `5'`, append it to `3'.children`, enqueue `(5, 5')`.\n\nQueue `[(2, 2'), (4, 4'), (5, 5')]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(2, 2')", "(4, 4')", "(5, 5')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "children of 3'",
              values: ["5'"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Child 6 → 6'",
          body:
            "Same for 6: `3'.children = [5', 6']`, and `(6, 6')` joins the back of the queue.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "queue (front → back)",
              nodes: ["(2, 2')", "(4, 4')", "(5, 5')", "(6, 6')"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "array",
              label: "children of 3'",
              values: ["5'", "6'"],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Pop the leaf pairs",
          body:
            "`(2, 2')`, `(4, 4')`, `(5, 5')` and `(6, 6')` all have no children - each is popped, clones nothing, and the queue shrinks to empty.\n\nEvery original node entered the queue exactly once.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "list", label: "queue (front → back)", nodes: [] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(2, 2'), (4, 4'), (5, 5'), (6, 6')" },
                { name: "queue", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return copy 1'",
          body:
            "The loop ends when the queue is empty. `copy` is the root of a fully independent tree with the same values and shape.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1'",
              sub: "serialized: [1,null,3,2,4,null,5,6] · O(n) time · O(w) space",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-dfs",
      name: "Iterative DFS",
      tagline: "The same pair loop with a stack instead of a queue - no recursion depth limit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return None",
        "copy = Node(root.val)",
        "stack = [(root, copy)]",
        "while stack:",
        "    node, dup = stack.pop()",
        "    for child in node.children:",
        "        child_copy = Node(child.val)",
        "        dup.children.append(child_copy)",
        "        stack.append((child, child_copy))",
        "return copy",
      ],
      code: `def clone_tree(root):
    if not root:
        return None
    copy = Node(root.val)
    stack = [(root, copy)]
    while stack:
        node, dup = stack.pop()
        for child in node.children:
            child_copy = Node(child.val)
            dup.children.append(child_copy)
            stack.append((child, child_copy))
    return copy`,
      steps: [
        {
          title: "Same loop, stack instead of queue",
          body:
            "The pairing idea does not depend on the container: keep `(original, copy)` pairs, pop one, clone its children into the copy, push the new pairs.\n\nWith a stack the most recently pushed pair is handled first (LIFO), so the walk goes deep instead of wide - and it uses O(h) memory, not O(w).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 1')" }],
              topLabel: "top",
            },
            { kind: "hash", label: "copies so far", entries: [{ key: "1", value: "1'", state: "new" }] },
          ],
        },
        {
          title: "Pop (1, 1')",
          body:
            "Take the top pair. `node = 1` is read, `dup = 1'` is filled. Its children 3, 2 and 4 are cloned next, in that order.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "dup", value: "1'" },
              ],
            },
          ],
        },
        {
          title: "Child 3 → 3', push it",
          body:
            "`3'` is created, attached to `1'`, and the pair `(3, 3')` is pushed so its children can be cloned later.\n\nStack: `[(3, 3')]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3')" }],
              topLabel: "top",
            },
            { kind: "array", label: "children of 1'", values: ["3'"], states: { 0: "active" } },
          ],
        },
        {
          title: "Child 2 → 2', push it",
          body:
            "Same for the second child: `1'.children = [3', 2']` and the stack is `[(3, 3'), (2, 2')]` - 2 is on top now.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3')" }, { value: "(2, 2')" }],
              topLabel: "top",
            },
            { kind: "array", label: "children of 1'", values: ["3'", "2'"], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "Child 4 → 4', push it",
          body:
            "After the third child, `1'.children = [3', 2', 4']` - original order - while the stack holds `[(3, 3'), (2, 2'), (4, 4')]` with 4 on top.\n\nThe order of processing is reversed, but the attached children are not: each parent fills its list while iterating `node.children` in order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3')" }, { value: "(2, 2')" }, { value: "(4, 4')" }],
              topLabel: "top",
            },
            { kind: "array", label: "children of 1'", values: ["3'", "2'", "4'"], states: { 0: "found", 1: "found", 2: "active" } },
          ],
        },
        {
          title: "Pop (4, 4'): a leaf",
          body:
            "4 has no children, so nothing is created or pushed. The stack shrinks back to `[(3, 3'), (2, 2')]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3')" }, { value: "(2, 2')" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [{ name: "popped", value: "(4, 4') · no children", state: "muted" }],
            },
          ],
        },
        {
          title: "Pop (2, 2'): a leaf",
          body:
            "2 is a leaf as well. Only `(3, 3')` is left on the stack.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3')" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [{ name: "popped", value: "(2, 2') · no children", state: "muted" }],
            },
          ],
        },
        {
          title: "Pop (3, 3'): clone 5 and 6",
          body:
            "Now 3 is expanded: `5'` and `6'` are created and attached to `3'`, and both pairs are pushed. `(6, 6')` is on top because it was pushed last.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(5, 5')" }, { value: "(6, 6')" }],
              topLabel: "top",
            },
            { kind: "array", label: "children of 3'", values: ["5'", "6'"], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Pop 6' and 5': stack empty",
          body:
            "Both are leaves, so the last two pairs are popped without pushing anything. Every original node was paired with exactly one copy.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "popped", value: "(6, 6'), (5, 5')" }],
            },
          ],
        },
        {
          title: "Return copy 1'",
          body:
            "The stack is empty and `copy` is the root of the cloned tree. One pass over all nodes: O(n) time, O(h) extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1'",
              sub: "serialized: [1,null,3,2,4,null,5,6] · O(n) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
