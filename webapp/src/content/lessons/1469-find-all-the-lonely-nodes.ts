import type { Lesson } from "../../lib/types";

export const findAllTheLonelyNodes: Lesson = {
  question: 1469,
  statement:
    "Given the `root` of a binary tree, return the values of all lonely nodes in any order. A lonely node is a node that is the only child of its parent - the root is never lonely.",
  example: {
    input: "root = [1, 2, 3, null, 4]",
    output: "[4]",
    explanation: "4 is the only child of 2. Node 1 has both children and 3 has none, so nothing else qualifies.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-queue",
      name: "BFS with a queue",
      tagline: "Sweep level by level: whenever a node has exactly one child, record that child.",
      time: "O(n)",
      space: "O(width)",
      pseudocode: [
        "q = deque([root])",
        "while q:",
        "    node = q.popleft()",
        "    kids = [child for child in (node.left, node.right) if child]",
        "    if len(kids) == 1: result.append(kids[0].val)",
        "    q.extend(kids)",
        "return result",
      ],
      code: `from collections import deque
def lonely_nodes(root):
    result = []
    q = deque([root])
    while q:
        node = q.popleft()
        kids = [c for c in (node.left, node.right) if c]
        if len(kids) == 1:
            result.append(kids[0].val)
        q.extend(kids)
    return result`,
      steps: [
        {
          title: "Queue starts at the root",
          body:
            "Walk the tree level by level with a FIFO queue. For every node we only ask one question: how many children does it have?\n\nExactly one child means that child is lonely. Start by putting the root in the queue.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "· = missing child",
            },
            { kind: "array", label: "queue", values: [1], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "result", values: [] },
          ],
        },
        {
          title: "Pop the front: 1",
          body: "`popleft` removes the oldest entry: `node = 1` and the queue is empty again.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "· = missing child",
            },
            { kind: "array", label: "queue", values: [], caption: "empty after the pop" },
            { kind: "vars", items: [{ name: "node", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 has two children",
          body:
            "Collect the children that exist: `kids = [2, 3]`. A node is lonely only when it has exactly one child, and `len(kids)` is 2 - so nothing is recorded.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "amber" },
                { from: 0, to: 2, label: "right", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "kids", value: "[2, 3]" },
                { name: "len(kids)", value: "2 → not lonely", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Enqueue 2 and 3",
          body:
            "Both children join the back of the queue: `q = [2, 3]`. 2 is at the front and will be processed next.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "queue", values: [2, 3], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "result", values: [], caption: "still nothing lonely" },
          ],
        },
        {
          title: "Pop 2",
          body: "`node = 2`, leaving `q = [3]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "queue", values: [3], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "node", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 has one child",
          body:
            "Index 3 (2's left child) is missing and index 4 holds 4, so `kids = [4]` - exactly one child. This one will be recorded.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 3: "muted", 4: "compare" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "kids", value: "[4]" },
                { name: "len(kids)", value: "1 → lonely", state: "active" },
              ],
            },
          ],
        },
        {
          title: "4 is lonely → record it",
          body:
            "`len(kids) == 1`, so the only child's value goes into the result: `result = [4]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "only child", tone: "mint" }],
            },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Enqueue 4",
          body: "The queue becomes `[3, 4]` - 3 was already waiting, 4 joins the back.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "queue", values: [3, 4], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 3: a leaf",
          body:
            "`node = 3` has no children, so `kids = []`: nothing is recorded and nothing is enqueued. `q = [4]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 2: "active" },
            },
            { kind: "array", label: "queue", values: [4], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 4: the queue drains",
          body: "Same for 4 - a leaf. The queue is now empty, so the `while q` loop ends.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 4: "active" },
            },
            { kind: "array", label: "queue", values: [], caption: "empty → loop ends" },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [4]",
          body:
            "Only 4 was an only child, so the answer is `[4]`. Any order is accepted; this BFS happened to visit nodes in level order.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[4]", sub: "O(n) time · O(width) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Handle one node, then trust two smaller calls to handle its subtrees.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "dfs(node):",
        "    if node is None: return",
        "    if node.left and not node.right:",
        "        result.append(node.left.val)",
        "    elif node.right and not node.left:",
        "        result.append(node.right.val)",
        "    dfs(node.left)",
        "    dfs(node.right)",
        "dfs(root)",
        "return result",
      ],
      code: `def lonely_nodes(root):
    result = []
    def dfs(node):
        if node is None:
            return
        if node.left and not node.right:
            result.append(node.left.val)
        elif node.right and not node.left:
            result.append(node.right.val)
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return result`,
      steps: [
        {
          title: "Start: dfs(1)",
          body:
            "The recursive version handles one node at a time: record a lonely child, then trust two smaller calls to do the same for the subtrees.\n\nCall `dfs` on the root - the frame stack shows what is running and what is waiting.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "· = missing child",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", state: "active" }] },
          ],
        },
        {
          title: "1 has two children",
          body:
            "At node 1: `left = 2` and `right = 3`. The first `if` needs a left child and no right child - false. The `elif` needs the opposite - false too.\n\nNeither branch appends anything.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "amber" },
                { from: 0, to: 2, label: "right", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "2" },
                { name: "node.right", value: "3" },
                { name: "lonely", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: dfs(2)",
          body:
            "`dfs(1.left)` is called, so a new frame for 2 goes on top and the frame for 1 waits for its result.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 has only a right child",
          body:
            "At node 2: `left` is missing and `right = 4`. The first `if` fails, but the `elif` is true - right exists and left does not.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 3: "muted", 4: "compare" },
              connectors: [{ from: 1, to: 4, label: "right", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "None", state: "muted" },
                { name: "node.right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Record the lonely 4",
          body:
            "The only child is appended: `result = [4]`. Then the two calls at the bottom of `dfs(2)` run.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "only child", tone: "mint" }],
            },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "dfs(2.left) is a None call",
          body:
            "`dfs(2.left)` has `node = None` - the guard at the top returns immediately. The next line will call `dfs(2.right)` = `dfs(4)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(None)", args: "returns", state: "returning" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4) returns a leaf",
          body:
            "4 has no children, so its two calls hit the base case and it returns without appending anything. `dfs(2)` is now fully done.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "returns 4", state: "returning" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 4: "visited" },
            },
          ],
        },
        {
          title: "Back at 1: dfs(3)",
          body:
            "The left subtree finished, so `dfs(1.right)` runs. 3 is a leaf, so its frame is pushed, does nothing, and returns.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 is a leaf too",
          body:
            "Both children of 3 are None, so the two calls hit `if node is None: return` and 3 returns with nothing appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns 3", state: "returning" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return [4]",
          body:
            "`dfs(1)` finishes and `lonely_nodes` returns the collected list. Every node was visited once: O(n) time, O(h) frames on the stack.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[4]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "dfs-stack",
      name: "DFS with a stack",
      tagline: "The same walk without recursion: pop a node, push its children, and dive.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    if node.left and not node.right:",
        "        result.append(node.left.val)",
        "    elif node.right and not node.left:",
        "        result.append(node.right.val)",
        "    for child in (node.right, node.left):",
        "        if child: stack.append(child)",
        "return result",
      ],
      code: `def lonely_nodes(root):
    result = []
    stack = [root]
    while stack:
        node = stack.pop()
        if node.left and not node.right:
            result.append(node.left.val)
        elif node.right and not node.left:
            result.append(node.right.val)
        for child in (node.right, node.left):
            if child:
                stack.append(child)
    return result`,
      steps: [
        {
          title: "Stack starts at the root",
          body:
            "A stack is LIFO: `pop` takes the newest entry, so the walk dives into a subtree instead of finishing a level.\n\nStart with the root on the stack.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
              caption: "· = missing child",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 1",
          body: "`stack.pop()` removes the top: `node = 1` and the stack is empty again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "node", value: "1", state: "active" }] },
          ],
        },
        {
          title: "1 has two children",
          body:
            "`left = 2` and `right = 3` both exist, so neither the `if` nor the `elif` fires - no value is recorded.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "amber" },
                { from: 0, to: 2, label: "right", tone: "amber" },
              ],
            },
            { kind: "array", label: "result", values: [] },
          ],
        },
        {
          title: "Push right child 3",
          body:
            "The loop visits `node.right` first, so 3 is pushed onto the stack.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 2: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push left child 2",
          body:
            "Then `node.left` is pushed on top: `stack = [3, 2]`.\n\nBecause 2 was pushed last, it pops first - the same left-to-right order as the recursive version.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 2",
          body: "The top is 2: `node = 2`, leaving `stack = [3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
          ],
        },
        {
          title: "2's only child is 4",
          body:
            "`left` is missing, `right = 4`, so the `elif` fires and 4 is appended: `result = [4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 1: "active", 3: "muted", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "only child", tone: "mint" }],
            },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Push 4, skip None",
          body:
            "For node 2 the loop runs twice: `right = 4` is pushed, then `left = None` is skipped by the `if child` check. `stack = [3, 4]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "pushed", value: "4" },
                { name: "skipped", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop 4: a leaf",
          body:
            "4 has no children: no value is appended and nothing is pushed. `stack = [3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 4: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 3: stack drains",
          body:
            "3 is a leaf too. After it pops, the stack is empty and the `while stack` loop ends.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 2: "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [4]",
          body:
            "The stack version visits the same nodes in the same order as the recursion, using an explicit list instead of call frames - O(h) space and no recursion limit.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "LL", "LR"],
              states: { 0: "visited", 1: "visited", 2: "visited", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[4]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
