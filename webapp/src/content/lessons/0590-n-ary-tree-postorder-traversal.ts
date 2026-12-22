import type { Lesson } from "../../lib/types";

export const nAryTreePostorderTraversal: Lesson = {
  question: 590,
  statement:
    "Given the `root` of an n-ary tree, return its postorder traversal as a list of node values: for every node, visit each child subtree in order, then the node itself. The tree is given in LeetCode's level-order encoding `[1,null,3,2,4,null,5,6]`, where `null` separates one parent's children from the next level.",
  example: {
    input: "root = [1,null,3,2,4,null,5,6]",
    output: "[5,6,3,2,4,1]",
    explanation:
      "1's children are 3, 2, 4 and 3's children are 5, 6. Postorder finishes 3's subtree first (5, 6, then 3), then the leaves 2 and 4, and the root 1 last.",
  },
  tags: ["Stack", "Tree", "Depth-First Search", "Recursion"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive DFS",
      tagline: "Follow the definition literally: recurse into every child, then record the node.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "result = []",
        "def dfs(node):",
        "    for child in node.children:",
        "        dfs(child)",
        "    result.append(node.val)",
        "if root: dfs(root)",
        "return result",
      ],
      code: `def postorder(root):
    result = []
    def dfs(node):
        for child in node.children:
            dfs(child)
        result.append(node.val)
    if root:
        dfs(root)
    return result`,
      steps: [
        {
          title: "Start: dfs(1)",
          body:
            "Postorder means **children first, node last**. So `dfs(1)` must finish 1's children `[3, 2, 4]` before appending anything - 1 is recorded only when every subtree under it is done.\n\nThe call stack holds one frame and `result` is empty.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active" },
              caption: "index 0 = root 1 · children of 1 at 2-4 (3, 2, 4) · children of 3 at 6-7 (5, 6)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1 · children [3, 2, 4]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "First child 3 → descend",
          body:
            "The loop takes 1's first child, 3. Compute where 3 stands first: it has children `[5, 6]`, so it is **not** a leaf - its subtree must finish before 1 can be appended.\n\nLine 5 recurses: a frame for 3 goes on top and frame 1 pauses at the same line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "visited", 2: "active" },
              caption: "3 is current · 1 waits",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 · children [5, 6]", state: "active" },
                { name: "dfs", args: "node=1 · paused in loop", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "3's first child 5 → descend",
          body:
            "Inside `dfs(3)` the loop picks 3's first child, 5. Compute 5's situation: `5.children` is empty, so `dfs(5)` will skip the loop and run straight into the append line - but it still gets a frame of its own first.\n\nThe stack is now three frames deep.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "visited", 2: "visited", 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=5 · leaf", state: "active" },
                { name: "dfs", args: "node=3 · paused in loop", state: "waiting" },
                { name: "dfs", args: "node=1 · paused in loop", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "5 is a leaf → append 5",
          body:
            "`5.children` is empty, so the `for` body never runs and line 6 executes: `result.append(5)` → `[5]`. Then frame 5 returns.\n\nA leaf is always the first node finished in its subtree - that is why postorder starts with the deepest leaves.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 6: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=5 · returning", state: "returning" },
                { name: "dfs", args: "node=3 · paused in loop", state: "waiting" },
                { name: "dfs", args: "node=1 · paused in loop", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [5], states: { 0: "found" } },
          ],
        },
        {
          title: "Back in 3: next child 6",
          body:
            "Control returns to `dfs(3)` in the middle of its loop. It has another child, 6, so descend again: frame 6 goes on top.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "visited", 6: "visited", 7: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=6 · leaf", state: "active" },
                { name: "dfs", args: "node=3 · paused in loop", state: "waiting" },
                { name: "dfs", args: "node=1 · paused in loop", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [5] },
          ],
        },
        {
          title: "6 is a leaf → append 6",
          body:
            "Like 5, node 6 has no children, so it is appended at once: `result = [5, 6]`. Frame 6 returns.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "visited", 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=6 · returning", state: "returning" },
                { name: "dfs", args: "node=3 · loop done", state: "active" },
                { name: "dfs", args: "node=1 · paused in loop", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [5, 6] },
          ],
        },
        {
          title: "3's children done → append 3",
          body:
            "Back in `dfs(3)`: the loop has no more children, because both 5 and 6 were processed. So line 6 runs for 3 itself: `result = [5, 6, 3]`.\n\nThat is the pattern - a node lands **after** its entire child list.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "found", 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=3 · returning", state: "returning" },
                { name: "dfs", args: "node=1 · resumes loop", state: "active" },
              ],
            },
            { kind: "array", label: "result", values: [5, 6, 3] },
          ],
        },
        {
          title: "1's remaining children: 2 and 4",
          body:
            "Frame 1 resumes: the next children are 2 and 4, both leaves. Each is appended the moment its frame starts: `dfs(2)` gives `[5, 6, 3, 2]`, then `dfs(4)` gives `[5, 6, 3, 2, 4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1 · children [3, 2, 4] all done", state: "active" }],
            },
            { kind: "array", label: "result", values: [5, 6, 3, 2, 4] },
          ],
        },
        {
          title: "Append the root 1",
          body:
            "Every child of 1 is finished, so its loop ends and line 6 appends the root: `result = [5, 6, 3, 2, 4, 1]`. Frame 1 returns and the stack is empty.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1 · returning", state: "returning" }],
            },
            { kind: "array", label: "result", values: [5, 6, 3, 2, 4, 1] },
          ],
        },
        {
          title: "Return the traversal",
          body:
            "The initial call returns the accumulated list. Every node was entered once and appended once - `O(n)` time - and the call stack is as deep as the tree height `h`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [5, 6, 3, 2, 4, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[5,6,3,2,4,1]",
              sub: "postorder: children, then node",
            },
          ],
        },
      ],
    },
    {
      id: "stack-reverse",
      name: "Stack + reverse",
      tagline: "Collect node-then-children preorder, then flip it - the mirror of postorder.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if root is None: return []",
        "stack, out = [root], []",
        "while stack:",
        "    node = stack.pop()",
        "    out.append(node.val)",
        "    stack.extend(node.children)",
        "return out[::-1]",
      ],
      code: `def postorder(root):
    if not root:
        return []
    stack, out = [root], []
    while stack:
        node = stack.pop()
        out.append(node.val)
        stack.extend(node.children)
    return out[::-1]`,
      steps: [
        {
          title: "Mirror the order: node, then children",
          body:
            "Postorder is children-then-node, so its **mirror** is node-then-children - exactly a preorder if children are pushed left to right. Collect that mirror in `out`, then reverse it once at the end.\n\nSeed the stack with the root.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active" },
              caption: "index 0 = root 1 · children of 1 at 2-4 · children of 3 at 6-7",
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1",
          body:
            "`stack.pop()` removes the top and returns it: `node = 1`. The stack is momentarily empty - the children are pushed in the next step.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Append 1, push its children",
          body:
            "Append the popped value → `out = [1]`. Then extend the stack with 1's children in order: 3, 2, 4.\n\nA stack is LIFO, so 4 ends up on top and is processed first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "2" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "out", values: [1] },
          ],
        },
        {
          title: "Pop 4 → out = [1, 4]",
          body:
            "The top is 4. Append it: `out = [1, 4]`. Node 4 has no children, so nothing new is pushed and the stack shrinks.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "3" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "array", label: "out", values: [1, 4] },
          ],
        },
        {
          title: "Pop 2 → out = [1, 4, 2]",
          body:
            "The next top is 2, also a leaf: append it and push nothing.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 3: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "array", label: "out", values: [1, 4, 2] },
          ],
        },
        {
          title: "Pop 3 → push 5 and 6",
          body:
            "Append 3 → `out = [1, 4, 2, 3]`. This time the node has children, so they are pushed in order: 5, then 6 - 6 lands on top.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "6", state: "active" }], topLabel: "top" },
            { kind: "array", label: "out", values: [1, 4, 2, 3] },
          ],
        },
        {
          title: "Pop 6 → out = [..., 6]",
          body:
            "6 is a leaf: append → `out = [1, 4, 2, 3, 6]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 7: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "array", label: "out", values: [1, 4, 2, 3, 6] },
          ],
        },
        {
          title: "Pop 5 → the mirror is complete",
          body:
            "Append the last node: `out = [1, 4, 2, 3, 6, 5]`. The stack is empty, so the mirror pass is done.\n\nCompare with the expected answer `[5, 6, 3, 2, 4, 1]` - it is exactly reversed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 6: "found", 7: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "out (mirror)", values: [1, 4, 2, 3, 6, 5] },
          ],
        },
        {
          title: "Reverse the mirror",
          body:
            "`out[::-1]` flips the list to `[5, 6, 3, 2, 4, 1]`. Each node is pushed and popped once, so it is `O(n)` time - but the stack can hold `O(n)` nodes.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "out (mirror)",
              values: [1, 4, 2, 3, 6, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[5,6,3,2,4,1]",
              sub: "mirror preorder, reversed",
            },
          ],
        },
      ],
    },
    {
      id: "explicit-stack",
      name: "Explicit stack (simulate recursion)",
      tagline: "Track each node's next unvisited child so the real postorder comes out in order.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return []",
        "result, stack = [], [(root, 0)]    # entries: (node, next child index)",
        "while stack:",
        "    node, i = stack[-1]            # peek, do not pop",
        "    if i < len(node.children):     # children left to explore",
        "        stack[-1] = (node, i + 1)  # advance the cursor",
        "        stack.append((node.children[i], 0))",
        "    else:                         # all children done",
        "        result.append(node.val)",
        "        stack.pop()",
        "return result",
      ],
      code: `def postorder(root):
    if not root:
        return []
    result, stack = [], [(root, 0)]
    while stack:
        node, i = stack[-1]
        if i < len(node.children):
            stack[-1] = (node, i + 1)
            stack.append((node.children[i], 0))
        else:
            result.append(node.val)
            stack.pop()
    return result`,
      steps: [
        {
          title: "One stack entry per node",
          body:
            "This version simulates the recursion exactly. Each stack entry is `(node, i)` where `i` counts how many of that node's children are already handled, and the top entry is the node the recursion would currently be inside.\n\nStart with `stack = [(1, 0)]`: no child of 1 has been explored yet.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active" },
              caption: "entries look like (node, next child index)",
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 0)", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Top (1, 0): 0 < 3 → push child 3",
          body:
            "Peek the top: `node = 1`, `i = 0`. Compute `len(1.children) = 3` and compare: `0 < 3`, so children remain.\n\nAdvance the cursor to `(1, 1)` and push `(3, 0)` - exactly what recursion did by calling `dfs(3)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 1)" }, { value: "(3, 0)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Top (3, 0): 0 < 2 → push child 5",
          body:
            "Now the top is 3 with `i = 0`, and `len(3.children) = 2`. Since `0 < 2` there is still work below 3: set its cursor to `(3, 1)` and push `(5, 0)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "visited", 2: "active", 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 1)" }, { value: "(3, 1)" }, { value: "(5, 0)", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Top (5, 0): 0 = 0 → append 5",
          body:
            "For 5, `i = 0` and `len(5.children) = 0`. Compute the comparison: `0 < 0` is False, so the else branch runs - every child is done - and 5 itself is appended: `result = [5]`.\n\nThen pop the entry.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 6: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 1)" }, { value: "(3, 1)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5], states: { 0: "found" } },
          ],
        },
        {
          title: "Top (3, 1): 1 < 2 → push child 6",
          body:
            "Back to 3: `i = 1`, still less than 2. Advance to `(3, 2)` and push `(6, 0)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "active", 7: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 1)" }, { value: "(3, 2)" }, { value: "(6, 0)", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "result", values: [5] },
          ],
        },
        {
          title: "Top (6, 0): no children → append 6",
          body:
            "`0 < 0` is False again, so 6 is appended and popped: `result = [5, 6]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 6: "found", 7: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 1)" }, { value: "(3, 2)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5, 6] },
          ],
        },
        {
          title: "Top (3, 2): 2 = 2 → append 3",
          body:
            "For 3 the cursor finally reached `i = 2 = len(children)`. Both children were fully processed, so 3 is appended now: `result = [5, 6, 3]`.\n\nPop it - exactly when the recursive call would have returned.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 2: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 1)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5, 6, 3] },
          ],
        },
        {
          title: "Top (1, 1): push child 2",
          body:
            "Back at the root's frame: `i = 1 < 3`. Advance to `(1, 2)` and push `(2, 0)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "active", 3: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 2)" }, { value: "(2, 0)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5, 6, 3] },
          ],
        },
        {
          title: "2 is a leaf → append 2",
          body:
            "`0 < 0` is False, so 2 is appended and popped: `result = [5, 6, 3, 2]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 3: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 2)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5, 6, 3, 2] },
          ],
        },
        {
          title: "Child 4: push, then append",
          body:
            "`i = 2 < 3` → push `(4, 0)` and move the root cursor to `(1, 3)`. 4 is a leaf, so the next peek appends it immediately: `result = [5, 6, 3, 2, 4]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 3)", state: "active" }], topLabel: "top" },
            { kind: "array", label: "result", values: [5, 6, 3, 2, 4] },
          ],
        },
        {
          title: "Top (1, 3): append the root",
          body:
            "`3 < 3` is False - all children of 1 are done. Append 1: `result = [5, 6, 3, 2, 4, 1]`, and pop the last entry.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, 2, 4, "null", 5, 6],
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 6: "found", 7: "found" },
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "result", values: [5, 6, 3, 2, 4, 1] },
          ],
        },
        {
          title: "Return the traversal",
          body:
            "The stack is empty, so the loop ends and `result` is returned. Each node is pushed once and popped once - `O(n)` time - and the stack never holds more than one entry per level, so `O(h)` space.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [5, 6, 3, 2, 4, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[5,6,3,2,4,1]",
              sub: "O(n) time · O(h) space · no reversal",
            },
          ],
        },
      ],
    },
  ],
};
