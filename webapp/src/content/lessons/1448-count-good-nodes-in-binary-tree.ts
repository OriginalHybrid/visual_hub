import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

/** The example tree as tree-widget nodes, from level order [3,1,4,3,null,1,5] (null placeholders skipped). */
const treeNodes: TreeNodeSpec[] = [
  { label: "3" },
  { label: "1", parent: 0, side: "L" },
  { label: "4", parent: 0, side: "R" },
  { label: "3", parent: 1, side: "L" },
  { label: "1", parent: 2, side: "L" },
  { label: "5", parent: 2, side: "R" },
];

/** The same tree with per-node states, keyed by node index (level order with nulls skipped). */
const treeAt = (states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  treeNodes.map((node, i) => ({ ...node, state: states[i] }));

export const countGoodNodesInBinaryTree: Lesson = {
  question: 1448,
  statement:
    "Given the `root` of a binary tree, a node is **good** if every node on the path from the root down to it has a value no greater than its own. Return the number of good nodes in the tree.",
  example: {
    input: "root = [3,1,4,3,null,1,5]",
    output: "4",
    explanation: "The good nodes are the root 3, the 4, the 3 under the 1, and the 5.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-path",
      name: "Collect every path",
      tagline: "For each node, keep the root-to-node path and compare the node with its maximum.",
      time: "O(n · h)",
      space: "O(h)",
      pseudocode: [
        "count = 0",
        "def walk(node, path):          # path = values from root to parent",
        "    if node is None: return",
        "    path.append(node.val)",
        "    if node.val == max(path): count += 1",
        "    walk(node.left, path)",
        "    walk(node.right, path)",
        "    path.pop()",
        "walk(root, [])",
        "return count",
      ],
      code: `def good_nodes(root):
    count = 0
    def walk(node, path):
        nonlocal count
        if node is None:
            return
        path.append(node.val)
        if node.val == max(path):
            count += 1
        walk(node.left, path)
        walk(node.right, path)
        path.pop()
    walk(root, [])
    return count`,
      steps: [
        {
          title: "Walk every node with its path",
          body:
            "The most literal reading of the definition: for each node, keep the values from the root down to it, then check whether the node is the maximum of that list.\n\n`walk` carries the shared `path` list down the recursion and pops it on the way back; `count` collects the good nodes.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
              caption: "root 3 · left child 1 · right child 4",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "walk(3)", args: "path = []", state: "active" }] },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Root 3: max([3]) = 3 → good",
          body:
            "Append the root value: `path = [3]`. The maximum of the path is 3 and `3 == 3`, so the root is good: `count = 1`.\n\nFrom here on every node is compared with the maximum of its own path - ancestors included.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "walk(3)", args: "root · path = [3]", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3]" },
                { name: "max(path)", value: "3" },
                { name: "count", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 1",
            },
          ],
        },
        {
          title: "Node 1: max([3, 1]) = 3 → not good",
          body:
            "Descend left: `path` becomes `[3, 1]`. Its maximum is still 3, and `1 != 3`.\n\nThe 1 is not good - the ancestor 3 is bigger - so `count` stays 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "active" }),
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(1)", args: "L · path = [3, 1]", state: "active" },
                { name: "walk(3)", args: "root · path = [3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 1]" },
                { name: "max(path)", value: "3" },
                { name: "count", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "1",
              op: "=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "not good → count stays 1",
            },
          ],
        },
        {
          title: "Node 3 under 1: max = 3 → good",
          body:
            "Left child of 1: `path = [3, 1, 3]`, maximum 3. `3 == 3`, so this 3 is good and `count = 2`.\n\nNotice it does not matter that its parent is 1 - only the path maximum counts.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "active" }),
              pointers: [{ name: "node", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(3)", args: "LL · path = [3, 1, 3]", state: "active" },
                { name: "walk(1)", args: "L · path = [3, 1]", state: "waiting" },
                { name: "walk(3)", args: "root · path = [3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 1, 3]" },
                { name: "max(path)", value: "3" },
                { name: "count", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 2",
            },
          ],
        },
        {
          title: "Node 4: max([3, 4]) = 4 → good",
          body:
            "The left subtree is finished and `path` popped back to `[3]`. Moving right: `path = [3, 4]`, maximum 4, and `4 == 4` → good, `count = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "active" }),
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(4)", args: "R · path = [3, 4]", state: "active" },
                { name: "walk(3)", args: "root · path = [3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 4]" },
                { name: "max(path)", value: "4" },
                { name: "count", value: "3", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "4",
              op: "=",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 3",
            },
          ],
        },
        {
          title: "Node 1 under 4: max = 4 → not good",
          body:
            "Left child of 4: `path = [3, 4, 1]`. The maximum is 4 and `1 != 4`, so this node is skipped.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 2: "visited", 4: "active" }),
              pointers: [{ name: "node", node: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(1)", args: "RL · path = [3, 4, 1]", state: "active" },
                { name: "walk(4)", args: "R · path = [3, 4]", state: "waiting" },
                { name: "walk(3)", args: "root · path = [3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 4, 1]" },
                { name: "max(path)", value: "4" },
                { name: "count", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "1",
              op: "=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not good → count stays 3",
            },
          ],
        },
        {
          title: "Node 5: max([3, 4, 5]) = 5 → good",
          body:
            "Right child of 4: `path = [3, 4, 5]`, maximum 5. `5 == 5` → good, `count = 4`.\n\nThe whole tree has now been visited.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 2: "visited", 4: "visited", 5: "active" }),
              pointers: [{ name: "node", node: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(5)", args: "RR · path = [3, 4, 5]", state: "active" },
                { name: "walk(4)", args: "R · path = [3, 4]", state: "waiting" },
                { name: "walk(3)", args: "root · path = [3]", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "[3, 4, 5]" },
                { name: "max(path)", value: "5" },
                { name: "count", value: "4", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "node.val = max(path)?",
              left: "5",
              op: "=",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 4",
            },
          ],
        },
        {
          title: "All nodes visited → return 4",
          body:
            "`walk(root, [])` has returned, so the answer is `count = 4`.\n\nThe cost: each of the n nodes pays O(h) for `max(path)`, so O(n·h) overall - O(n²) for a skewed tree.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" }),
            },
            { kind: "answer", label: "return", value: "4", sub: "good nodes: 3, 4, 3, 5" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Replace the recursion with a stack of (node, best-so-far) pairs.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "count = 0",
        "stack = [(root, root.val)]",
        "while stack:",
        "    node, best = stack.pop()",
        "    if node is None: continue",
        "    if node.val >= best: count += 1",
        "    best = max(best, node.val)",
        "    stack.append((node.right, best))",
        "    stack.append((node.left, best))",
        "return count",
      ],
      code: `def good_nodes(root):
    count = 0
    stack = [(root, root.val)]
    while stack:
        node, best = stack.pop()
        if node is None:
            continue
        if node.val >= best:
            count += 1
        best = max(best, node.val)
        stack.append((node.right, best))
        stack.append((node.left, best))
    return count`,
      steps: [
        {
          title: "Seed the stack with the root",
          body:
            "An explicit stack replaces the recursion: every entry carries a node and the maximum seen above it.\n\nStart with `(3, 3)` - the root's own value is its initial best.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "(3, best 3)" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Pop (3, 3): 3 ≥ 3 → good",
          body:
            "Pop the only entry. `3 ≥ 3` is true, so the root is good: `count = 1`.\n\n`best` will stay 3 because `max(3, 3) = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "best", value: "3" },
                { name: "count", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 1",
            },
          ],
        },
        {
          title: "Push both children with best = 3",
          body:
            "The children are pushed with the maximum *including* the current node: `max(3, 3) = 3`.\n\nRight is pushed first, then left, so the left child `(1, 3)` sits on top and is popped next.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(4, best 3)" }, { value: "(1, best 3)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Pop (1, 3): 1 ≥ 3 → false",
          body:
            "Next entry: node 1 with best 3. `1 ≥ 3` is false, so this node is not good and `count` stays 1.\n\nA node is good only when nothing above it is larger.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "active" }),
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "stack", label: "stack (bottom → top)", items: [{ value: "(4, best 3)" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "best", value: "3" },
                { name: "count", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "not good → count stays 1",
            },
          ],
        },
        {
          title: "Push (None, 3) and (3, 3)",
          body:
            "Node 1's right child is missing and its left child is 3. Both are pushed with `best = max(3, 1) = 3`.\n\nThe `None` entry is not a problem - the loop just skips it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(4, best 3)" }, { value: "(None, best 3)" }, { value: "(3, best 3)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Pop (3, 3): 3 ≥ 3 → good, count 2",
          body:
            "Pop `(3, 3)`: `3 ≥ 3` → good, `count = 2`. Its children are both `None`, so two more `(None, 3)` entries join the stack.\n\nThree `None` entries now sit above `(4, 3)`; each is skipped by `continue`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "active" }),
              pointers: [{ name: "node", node: 3 }],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(4, best 3)" },
                { value: "(None, best 3)" },
                { value: "(None, best 3)" },
                { value: "(None, best 3)" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 2",
            },
          ],
        },
        {
          title: "Skip the Nones, pop (4, 3)",
          body:
            "Each `None` hits `if node is None: continue`, changing nothing. The next real entry is `(4, 3)`: `4 ≥ 3` → good, `count = 3`.\n\nIts children are pushed with `best = max(3, 4) = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "visited", 2: "active" }),
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(5, best 4)" }, { value: "(1, best 4)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "best", value: "4" },
                { name: "count", value: "3", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 3",
            },
          ],
        },
        {
          title: "Pop (1, 4): 1 ≥ 4 → false",
          body:
            "`(1, 4)` means the node 1 under 4, with 4 already seen on its path. `1 ≥ 4` is false, so it is not good.\n\nIts two children are `None`; they are pushed and skipped in turn.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 4: "active" }),
              pointers: [{ name: "node", node: 4 }],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(5, best 4)" }, { value: "(None, best 4)" }, { value: "(None, best 4)" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "best", value: "4" },
                { name: "count", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not good → count stays 3",
            },
          ],
        },
        {
          title: "Pop (5, 4): 5 ≥ 4 → good, count 4",
          body:
            "The last real node: `5 ≥ 4` → good, `count = 4`. Its children are `None`, and once they are skipped the stack is empty, so the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" }),
              pointers: [{ name: "node", node: 5 }],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(None, best 5)" }, { value: "(None, best 5)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
            {
              kind: "calc",
              left: "5",
              op: "≥",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "good → count = 4",
            },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "Every node is pushed once and popped once, so the work is O(n); the stack holds at most O(h) entries.\n\nAnswer: 4 good nodes.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" }),
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "running-max-dfs",
      name: "Running max DFS",
      tagline: "One pass: carry the maximum down the recursion and add 1 whenever the node matches it.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def dfs(node, best):",
        "    if node is None: return 0",
        "    good = 1 if node.val >= best else 0",
        "    best = max(best, node.val)",
        "    return good + dfs(node.left, best) + dfs(node.right, best)",
        "return dfs(root, root.val)",
      ],
      code: `def good_nodes(root):
    def dfs(node, best):
        if node is None:
            return 0
        good = 1 if node.val >= best else 0
        best = max(best, node.val)
        return good + dfs(node.left, best) + dfs(node.right, best)
    return dfs(root, root.val)`,
      steps: [
        {
          title: "Start: dfs(3, 3)",
          body:
            "The optimal idea: the only thing a child needs from its ancestors is their maximum. Pass it down as `best` and the whole tree is one pass.\n\nAt the root `best = root.val = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "best = 3", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(3): 3 ≥ 3 → good = 1",
          body:
            "`3 ≥ best` is true, so this node counts: `good = 1`.\n\nThen `best` is refreshed to `max(3, 3) = 3` for the children.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "active" }),
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "best = 3", state: "active" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good = 1",
            },
          ],
        },
        {
          title: "best = 3, recurse left: dfs(1, 3)",
          body:
            "`best` becomes 3 and the call descends to the left child with that maximum.\n\nWhile the child runs, the parent frame waits.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "active" }),
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "best = 3", state: "active" },
                { name: "dfs(3)", args: "best = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): 1 ≥ 3 → good = 0",
          body:
            "The 1 is smaller than the 3 above it, so it is not good: `good = 0`.\n\n`best` stays 3 - the maximum seen on this path does not shrink.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "active" }),
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "best = 3", state: "active" },
                { name: "dfs(3)", args: "best = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "good = 0",
            },
          ],
        },
        {
          title: "Left child dfs(3, 3): 3 ≥ 3 → 1",
          body:
            "The 3 under the 1 gets `best = 3`. `3 ≥ 3` is true, so it contributes 1, and both of its children are `None` (worth 0).\n\nSo this call returns `1 + 0 + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 3: "active" }),
              pointers: [{ name: "node", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "LL · best = 3", state: "active" },
                { name: "dfs(1)", args: "L · best = 3", state: "waiting" },
                { name: "dfs(3)", args: "root · best = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good = 1",
            },
          ],
        },
        {
          title: "dfs(1) returns 0 + 1 + 0 = 1",
          body:
            "Back in `dfs(1)`: left gave 1, right (a missing child) gives 0, and its own `good` was 0.\n\nReturn `0 + 1 + 0 = 1` to the root.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "returning 1", state: "returning" },
                { name: "dfs(3)", args: "root · waiting for right", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0 + 1", op: "+", right: "0", result: "1", verdictText: "left subtree total" },
          ],
        },
        {
          title: "Right subtree: dfs(4, 3)",
          body:
            "The left subtree is done, so the root now recurses right. The 4 receives the same `best = 3` - the root's maximum, not the left subtree's.\n\nEach branch only sees its own ancestors.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "active" }),
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "best = 3", state: "active" },
                { name: "dfs(3)", args: "root · best = 3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): 4 ≥ 3 → good = 1, best = 4",
          body:
            "The 4 beats the maximum above it, so it counts, and `best` becomes `max(3, 4) = 4` for its children.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "active" }),
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "best = 3", state: "active" },
                { name: "dfs(3)", args: "root · best = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "good = 1 · best becomes 4",
            },
          ],
        },
        {
          title: "dfs(1, 4): 1 ≥ 4 → 0",
          body:
            "Left child of 4: the path maximum is now 4, and `1 ≥ 4` is false.\n\nIt returns 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 4: "active" }),
              pointers: [{ name: "node", node: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "RL · best = 4", state: "active" },
                { name: "dfs(4)", args: "R · best = 4", state: "waiting" },
                { name: "dfs(3)", args: "root · best = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "good = 0",
            },
          ],
        },
        {
          title: "dfs(5, 4): 5 ≥ 4 → 1",
          body:
            "Right child of 4: `5 ≥ 4` is true, so the 5 is good too.\n\n`dfs(4)` now returns `1 + 0 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: treeAt({ 0: "visited", 1: "visited", 2: "visited", 4: "visited", 5: "active" }),
              pointers: [{ name: "node", node: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "RR · best = 4", state: "active" },
                { name: "dfs(4)", args: "R · best = 4", state: "waiting" },
                { name: "dfs(3)", args: "root · best = 3", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "≥",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "good = 1",
            },
          ],
        },
        {
          title: "Root total: 1 + 1 + 2 = 4",
          body:
            "The root combines its own 1 with the left subtree's 1 and the right subtree's 2: `1 + 1 + 2 = 4`.\n\nEach node is visited exactly once - O(n) time and O(h) stack, the optimal solution.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(3)", args: "returning 4", state: "returning" }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "total good nodes",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
