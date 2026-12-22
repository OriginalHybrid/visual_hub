import type { Lesson } from "../../lib/types";

export const findElementsInContaminatedTree: Lesson = {
  question: 1261,
  statement:
    "A binary tree was corrupted: every node value became `-1`. The original tree followed one rule: the root was `0`, a left child is `2·parent + 1` and a right child is `2·parent + 2`. Recover the values, then answer `find(target)` - is `target` present?",
  example: {
    input: "root = [-1,-1,-1,-1,-1], find(1), find(3), find(5)",
    output: "true, true, false",
    explanation: "The recovered values are 0, 1, 2, 3, 4 - so 1 and 3 exist, 5 does not.",
  },
  tags: ["Tree", "DFS", "Design"],
  approaches: [
    {
      id: "dfs-set",
      name: "Recover with DFS + set",
      tagline: "One walk assigns the values and records them; find is an O(1) lookup.",
      time: "O(n) recover · O(1) find",
      space: "O(n)",
      pseudocode: [
        "lookup = set()",
        "dfs(node, v):",
        "    if node is None: return",
        "    node.val = v; lookup.add(v)",
        "    dfs(node.left, 2*v+1)",
        "    dfs(node.right, 2*v+2)",
        "dfs(root, 0)",
        "find(target): return target in lookup",
      ],
      code: `class FindElements:
    def __init__(self, root):
        self.lookup = set()
        self.dfs(root, 0)

    def dfs(self, node, v):
        if not node:
            return
        node.val = v
        self.lookup.add(v)
        self.dfs(node.left, 2 * v + 1)
        self.dfs(node.right, 2 * v + 2)

    def find(self, target):
        return target in self.lookup`,
      steps: [
        {
          title: "Root gets 0",
          body:
            "The rule fixes the root at 0, so the first call is `dfs(root, 0)`. The node is written and `0` goes into the lookup set.\n\nFrom here each child's value is computed from its parent - never guessed.",
          pseudoLine: 7,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=-1 · v=0", state: "active" }] },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓", state: "new" }] },
            { kind: "array", label: "recovered (level order)", values: [0, -1, -1, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "Left child: 2·0 + 1 = 1",
          body:
            "The left child of the root gets `2·0 + 1 = 1`. Computation first - the value is added to the set only after it is known.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2·0", op: "+", right: "1", result: "1", verdictText: "left child" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=-1 · v=1", state: "active" }, { name: "dfs", args: "node=-1 · v=0", state: "waiting" }] },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓", state: "new" }] },
            { kind: "array", label: "recovered (level order)", values: [0, 1, -1, -1, -1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Right child: 2·0 + 2 = 2",
          body: "The right child gets `2·0 + 2 = 2`. The root's two children are now recovered.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2·0", op: "+", right: "2", result: "2", verdictText: "right child" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=-1 · v=2", state: "active" }, { name: "dfs", args: "node=-1 · v=0", state: "waiting" }] },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "2", value: "✓", state: "new" }] },
            { kind: "array", label: "recovered (level order)", values: [0, 1, 2, -1, -1], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Deeper: 2·1 + 1 = 3, 2·1 + 2 = 4",
          body:
            "The remaining two nodes hang under the left child (value 1): their values are `2·1 + 1 = 3` and `2·1 + 2 = 4`.\n\nEvery node ends with a unique value, and the set holds `{0, 1, 2, 3, 4}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2·1", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "2·1", op: "+", right: "2", result: "4" },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "2", value: "✓" }, { key: "3", value: "✓", state: "new" }, { key: "4", value: "✓", state: "new" }] },
            { kind: "array", label: "recovered (level order)", values: [0, 1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "find(1), find(3), find(5)",
          body:
            "Each `find` is a single set lookup: `1 ∈ {0,1,2,3,4}` → true, `3` → true, `5` → false.\n\nRecovery costs one traversal, and every query after it is O(1).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: "1", value: "true", state: "found" }, { key: "3", value: "true", state: "found" }, { key: "5", value: "false", state: "muted" }] },
            { kind: "answer", label: "find results", value: "[true, true, false]" },
          ],
        },
      ],
    },
    {
      id: "bfs-list",
      name: "Recover in BFS order",
      tagline: "Same rule with a queue; values land in level order as a plain list.",
      time: "O(n) recover · O(n) find",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "queue = [(root, 0)]",
        "while queue:",
        "    node, v = pop",
        "    node.val = v; values.append(v)",
        "    push (node.left, 2v+1), (node.right, 2v+2)",
        "find(target): return target in values",
      ],
      code: `class FindElements:
    def __init__(self, root):
        self.values = []
        queue = [(root, 0)]
        while queue:
            node, v = queue.pop(0)
            node.val = v
            self.values.append(v)
            if node.left:
                queue.append((node.left, 2 * v + 1))
            if node.right:
                queue.append((node.right, 2 * v + 2))

    def find(self, target):
        return target in self.values`,
      steps: [
        {
          title: "Queue starts with (root, 0)",
          body: "BFS instead of DFS: the queue holds `(node, value)` pairs, so the level-order shape of the input list lines up with the order values are recorded.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "queue", entries: [{ key: "front", value: "(-1, 0)", state: "active" }] },
            { kind: "array", label: "values", values: [] },
          ],
        },
        {
          title: "Pop and expand the root",
          body: "Pop `(-1, 0)` → record 0 and enqueue its children with values 1 and 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2·0+1", op: "·", right: "2·0+2", result: "1 · 2", verdictText: "children" },
            { kind: "hash", label: "queue", entries: [{ key: "front", value: "(left, 1)", state: "active" }, { key: "", value: "(right, 2)" }] },
            { kind: "array", label: "values", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "Expand the next two nodes",
          body: "Pop `(left, 1)` → record 1, enqueue 3 and 4. Pop `(right, 2)` → record 2. The queue holds `(3)` and `(4)`'s nodes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "queue", entries: [{ key: "front", value: "(3's node, 3)", state: "active" }, { key: "", value: "(4's node, 4)" }] },
            { kind: "array", label: "values", values: [0, 1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
          ],
        },
        {
          title: "find scans the list",
          body:
            "`find(3)` checks membership in `values` → true; `find(5)` → false.\n\nThis version is simpler but the query is O(n) instead of O(1) - the set version wins when there are many queries.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "values", values: [0, 1, 2, 3, 4], states: { 3: "found" } },
            { kind: "answer", label: "find(3), find(5)", value: "[true, false]" },
          ],
        },
      ],
    },
    {
      id: "iterative-set",
      name: "Iterative recovery + set",
      tagline: "A stack instead of recursion - no recursion limit on very deep trees.",
      time: "O(n) recover · O(1) find",
      space: "O(n)",
      pseudocode: [
        "lookup = set()",
        "stack = [(root, 0)]",
        "while stack:",
        "    node, v = pop",
        "    node.val = v; lookup.add(v)",
        "    push children with 2v+1, 2v+2",
        "find(target): return target in lookup",
      ],
      code: `class FindElements:
    def __init__(self, root):
        self.lookup = set()
        stack = [(root, 0)]
        while stack:
            node, v = stack.pop()
            node.val = v
            self.lookup.add(v)
            if node.left:
                stack.append((node.left, 2 * v + 1))
            if node.right:
                stack.append((node.right, 2 * v + 2))

    def find(self, target):
        return target in self.lookup`,
      steps: [
        {
          title: "Stack = [(root, 0)]",
          body: "The recursive DFS becomes an explicit stack of `(node, value)` pairs - the same work, but no call-stack depth limit.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(-1, 0)" }], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [] },
          ],
        },
        {
          title: "Pop, record, push children",
          body: "Pop `(-1, 0)` → record 0 → push `(left, 1)` and `(right, 2)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(left, 1)" }, { value: "(right, 2)" }], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Keep popping",
          body: "Pop `(right, 2)` → record 2. Pop `(left, 1)` → record 1 and push `(3)` and `(4)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3's node, 3)" }, { value: "(4's node, 4)" }], topLabel: "top" },
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓" }, { key: "2", value: "✓" }, { key: "1", value: "✓" }] },
          ],
        },
        {
          title: "All five values recovered",
          body: "Finally `lookup = {0,1,2,3,4}`. `find` is one membership test, exactly like the recursive version.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "✓" }, { key: "1", value: "✓" }, { key: "2", value: "✓" }, { key: "3", value: "✓" }, { key: "4", value: "✓" }] },
            { kind: "answer", label: "find(1), find(3), find(5)", value: "[true, true, false]" },
          ],
        },
      ],
    },
  ],
};
