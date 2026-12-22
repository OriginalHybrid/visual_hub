import type { Lesson } from "../../lib/types";

export const completeBinaryTreeInserter: Lesson = {
  question: 919,
  statement:
    "Design a data structure for a complete binary tree. `CBTInserter(root)` receives the root of a complete tree, `insert(v)` adds a node with value `v` in the next free position - keeping the tree complete - and returns the value of its parent, and `get_root()` returns the root.",
  example: {
    input: '["CBTInserter","insert","insert","get_root"], [[[1,2]],[3],[4],[]]',
    output: "[null, 1, 2, [1,2,3,4]]",
    explanation: "The tree starts as 1 with left child 2. Inserting 3 fills 1's right child (parent 1), then inserting 4 fills 2's left child (parent 2).",
  },
  tags: ["Tree", "Breadth-First Search", "Design", "Queue"],
  approaches: [
    {
      id: "bfs-each-insert",
      name: "BFS on every insert",
      tagline: "Walk the tree from the root until you meet a node with a free child slot.",
      time: "O(n) per insert",
      space: "O(n)",
      pseudocode: [
        "class CBTInserter(root):      # keep the root",
        "insert(v):",
        "    queue = [root]",
        "    while queue:",
        "        parent = queue.pop(0)",
        "        if parent.left is None:",
        "            parent.left = Node(v)",
        "            return parent.val",
        "        if parent.right is None:",
        "            parent.right = Node(v)",
        "            return parent.val",
        "        queue += [parent.left, parent.right]",
        "get_root(): return root",
      ],
      code: `class CBTInserter:
    def __init__(self, root):
        self.root = root

    def insert(self, v):
        queue = [self.root]
        while queue:
            parent = queue.pop(0)
            if parent.left is None:
                parent.left = TreeNode(v)
                return parent.val
            if parent.right is None:
                parent.right = TreeNode(v)
                return parent.val
            queue += [parent.left, parent.right]

    def get_root(self):
        return self.root`,
      steps: [
        {
          title: "The next slot is the first gap in BFS order",
          body:
            "A complete tree fills nodes in **level order**: left to right, top to bottom. So the next inserted node always belongs to the first node, in BFS order, that still misses a child.\n\nThe brute-force plan: on every insert, walk from the root until that node appears, attach the new node, and return the parent's value.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active" },
              caption: "index i has children 2i+1 and 2i+2",
            },
            { kind: "vars", items: [{ name: "root", value: "1" }, { name: "next slot", value: "1.right" }] },
          ],
        },
        {
          title: "insert(3): the parent is 1",
          body:
            "BFS starts with `queue = [1]`. Pop the front - `parent = 1` - before doing anything with it. The queue is now empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "vars", items: [{ name: "parent", value: "1" }, { name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Check left first: 2 is already there",
          body:
            "`parent.left` is not `None` - it holds 2. So the left slot is skipped and we fall through to the right check.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "vars", items: [{ name: "parent.left", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Right is free → attach 3",
          body:
            "`parent.right is None`, so we found the gap. Attach the new node 3 as the right child of 1 - the tree stays complete because this was the earliest gap in level order.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "visited", 2: "found" },
              pointers: [{ name: "parent", index: 0 }],
              caption: "3 lands at index 2 = right child of index 0",
            },
            { kind: "vars", items: [{ name: "inserted", value: "3", state: "new" }] },
          ],
        },
        {
          title: "insert returns the parent value: 1",
          body:
            "The insert call returns `parent.val = 1`. That is the first `1` in the expected output `[null, 1, 2, [1,2,3,4]]`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "visited", 2: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "insert(4): 1 is full → move on to 2",
          body:
            "Now 1 has both children, so BFS enqueues them: `queue = [2, 3]`. Pop 2 - the next parent. `2.left` is empty.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "active", 2: "visited" },
              pointers: [{ name: "parent", index: 1 }],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 3]" }, { name: "parent", value: "2" }] },
          ],
        },
        {
          title: "Left is free → attach 4 under 2",
          body:
            "`parent.left is None`, so 4 becomes the left child of 2. Index 3 in level order - exactly the next slot after 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "active", 2: "visited", 3: "found" },
              pointers: [{ name: "parent", index: 1 }],
            },
            { kind: "vars", items: [{ name: "inserted", value: "4", state: "new" }] },
          ],
        },
        {
          title: "insert returns 2",
          body:
            "`parent.val = 2`, so the second call returns 2 - it is the parent of 4.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 2: "visited", 3: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "get_root() returns the root",
          body:
            "The root never moved, so `get_root()` is simply the stored node 1, whose tree is `[1,2,3,4]` in level order.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "get_root()", value: "[1,2,3,4]", sub: "root 1 - but each insert cost a full BFS" },
          ],
        },
      ],
    },
    {
      id: "level-order-array",
      name: "Level-order array",
      tagline: "Keep the nodes in one array - the parent of index n is always (n−1)//2.",
      time: "O(1) per insert",
      space: "O(n)",
      pseudocode: [
        "class CBTInserter(root):",
        "    tree = [root]",
        "    for node in tree:            # the list grows while we iterate",
        "        if node.left: tree.append(node.left)",
        "        if node.right: tree.append(node.right)",
        "insert(v):",
        "    n = len(tree)",
        "    parent = tree[(n - 1) // 2]",
        "    tree.append(Node(v))",
        "    if n % 2: parent.left = tree[n]",
        "    else: parent.right = tree[n]",
        "    return parent.val",
        "get_root(): return tree[0]",
      ],
      code: `class CBTInserter:
    def __init__(self, root):
        self.tree = [root]
        for node in self.tree:          # the list grows while we iterate
            if node.left:
                self.tree.append(node.left)
            if node.right:
                self.tree.append(node.right)

    def insert(self, v):
        n = len(self.tree)
        parent = self.tree[(n - 1) // 2]
        node = TreeNode(v)
        self.tree.append(node)
        if n % 2:
            parent.left = node
        else:
            parent.right = node
        return parent.val

    def get_root(self):
        return self.tree[0]`,
      steps: [
        {
          title: "Flatten the tree into one array",
          body:
            "In level order, index `i` has children `2i+1` and `2i+2` - and the reverse: index `n` has parent `(n−1)//2`. That single formula replaces the whole BFS walk.\n\nBuilding is easy: start with `[root]` and iterate the list **while appending to it** - Python keeps visiting the new entries. Here `[1]` grows to `[1, 2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active" },
              caption: "index i ↔ children 2i+1, 2i+2 · parent of n is (n−1)//2",
            },
            { kind: "vars", items: [{ name: "len(tree)", value: "2" }, { name: "next index", value: "2" }] },
          ],
        },
        {
          title: "insert(3): n = len(tree) = 2",
          body:
            "The new node will live at index `n = 2` - one past the end. First measure the array.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "visited", 1: "visited" },
              caption: "new node would get index 2",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "Parent index: (2 − 1) // 2 = 0",
          body:
            "Compute the parent **before** appending anything: `(n − 1) // 2 = (2 − 1) // 2 = 0`, so `parent = tree[0] = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "calc", label: "parent index", left: "(2 − 1)", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "parent", value: "1", state: "active" }] },
          ],
        },
        {
          title: "n = 2 is even → right child",
          body:
            "The parity tells which side: a new index is a left child when `n` is odd, a right child when `n` is even. `2 % 2 == 0`, so `parent.right = node` - 3 becomes the right child of 1, and the call returns 1.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "visited", 2: "found" },
              caption: "index 2 is even → it is a right child",
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "insert(4): n = 3 → parent (3 − 1) // 2 = 1",
          body:
            "The array is now `[1, 2, 3]`, so `n = 3` and the parent index is `(3 − 1) // 2 = 1`: `tree[1] = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "parent", index: 1 }],
            },
            { kind: "calc", label: "parent index", left: "(3 − 1)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "parent", value: "2", state: "active" }] },
          ],
        },
        {
          title: "n = 3 is odd → left child",
          body:
            "Odd parity means left child: `parent.left = node`. Attach 4 under 2 and return `parent.val = 2`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "found" },
              caption: "index 3 is odd → it is a left child",
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "get_root() returns tree[0]",
          body:
            "The root always sits at index 0 of the array. The full level order is `[1,2,3,4]`.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            { kind: "array", label: "tree", values: [1, 2, 3, 4], indexLabels: [0, 1, 2, 3], states: { 0: "found" } },
            { kind: "answer", label: "get_root()", value: "[1,2,3,4]", sub: "index arithmetic, no tree walks" },
          ],
        },
      ],
    },
    {
      id: "queue-of-parents",
      name: "Queue of parents",
      tagline: "Remember the nodes that still have a free child slot, oldest first - the front is always the next parent.",
      time: "O(1) per insert",
      space: "O(n)",
      pseudocode: [
        "class CBTInserter(root):",
        "    queue = [nodes that still have a free child slot]",
        "insert(v):",
        "    parent = queue[0]",
        "    if parent.left is None:",
        "        parent.left = Node(v)",
        "    else:",
        "        parent.right = Node(v)",
        "        queue.popleft()",
        "    return parent.val",
        "get_root(): return root",
      ],
      code: `from collections import deque

class CBTInserter:
    def __init__(self, root):
        self.root = root
        self.queue = deque()
        q = deque([root])
        while q:
            node = q.popleft()
            if not node.left or not node.right:
                self.queue.append(node)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)

    def insert(self, v):
        parent = self.queue[0]
        node = TreeNode(v)
        if not parent.left:
            parent.left = node
        else:
            parent.right = node
            self.queue.popleft()
        return parent.val

    def get_root(self):
        return self.root`,
      steps: [
        {
          title: "One BFS collects every incomplete node",
          body:
            "Instead of searching on every insert, pay once: BFS the initial tree and enqueue every node that still has a free child slot, in level order.\n\nNode 1 misses its right child, node 2 misses both - so `queue = [1, 2]`. The front is always the oldest gap.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active", 1: "visited" },
              caption: "1 misses right · 2 misses both",
            },
            { kind: "list", label: "queue", nodes: [1, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "insert(3): the parent is queue[0] = 1",
          body:
            "The front of the queue is the next parent - identify it **before** creating or attaching anything. `parent = 1`.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "list", label: "queue", nodes: [1, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "1's left is taken → else branch",
          body:
            "`parent.left` holds 2, so the left slot is not free. The only possibility left for a complete tree is the right slot.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2],
              indexLabels: [0, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "list", label: "queue", nodes: [1, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Attach 3 on the right",
          body:
            "`parent.right = node` - 3 becomes the right child of 1. The tree is now `[1,2,3]`.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "visited", 2: "found" },
              pointers: [{ name: "parent", index: 0 }],
            },
            { kind: "list", label: "queue", nodes: [1, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "1 is full → pop it, return 1",
          body:
            "Both child slots of 1 are used, so it can never be a parent again: `queue.popleft()` leaves `[2]`. The call returns `parent.val = 1`.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "visited", 2: "visited" },
            },
            { kind: "list", label: "queue", nodes: [2], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "insert(4): the parent is queue[0] = 2",
          body:
            "Next call: the front is now 2. `parent = 2`, still before anything is attached.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "active", 2: "visited" },
              pointers: [{ name: "parent", index: 1 }],
            },
            { kind: "list", label: "queue", nodes: [2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Left is free → attach 4 under 2",
          body:
            "`parent.left` is empty, so `parent.left = node`. Node 2 keeps its place in the queue: its right child is still free for the next insert. Return `parent.val = 2`.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "out", 1: "active", 2: "visited", 3: "found" },
              pointers: [{ name: "parent", index: 1 }],
            },
            { kind: "list", label: "queue", nodes: [2], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "get_root() returns the stored root",
          body:
            "The root is kept untouched, so `get_root()` is O(1). Every insert touched only the front of the queue - no tree walk at all.",
          pseudoLine: 11,
          codeLine: 28,
          visual: [
            { kind: "array", label: "tree (level order)", values: [1, 2, 3, 4], indexLabels: [0, 1, 2, 3], states: { 0: "found" } },
            { kind: "answer", label: "get_root()", value: "[1,2,3,4]", sub: "O(1) insert · one queue of incomplete nodes" },
          ],
        },
      ],
    },
  ],
};
