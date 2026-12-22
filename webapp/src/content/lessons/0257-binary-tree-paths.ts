import type { CellState, Lesson, Widget } from "../../lib/types";

/**
 * The example tree [1, 2, 3, null, 5] drawn as a tree, with the given nodes
 * highlighted. States stay keyed by the level-order array index
 * (0 = 1, 1 = 2, 2 = 3, 4 = 5) and are mapped onto the four real nodes.
 */
const tree = (states: Record<number, CellState>): Widget => ({
  kind: "tree",
  label: "the tree",
  nodes: [
    { label: "1", state: states[0] },
    { label: "2", parent: 0, side: "L", state: states[1] },
    { label: "3", parent: 0, side: "R", state: states[2] },
    { label: "5", parent: 1, side: "R", state: states[4] },
  ],
});

export const binaryTreePaths: Lesson = {
  question: 257,
  statement:
    "Given the `root` of a binary tree, return all root-to-leaf paths as strings. Each path lists the node values from root to leaf separated by `->`, and a leaf is a node with no children. Paths may be returned in any order.",
  example: {
    input: "root = [1, 2, 3, null, 5]",
    output: '["1->2->5", "1->3"]',
    explanation: "The only leaves are 5 (path 1 -> 2 -> 5) and 3 (path 1 -> 3).",
  },
  tags: ["Tree", "Depth-First Search", "Backtracking"],
  approaches: [
    {
      id: "dfs-strings",
      name: "DFS with path strings",
      tagline: "Carry the path as a string while recursing - a leaf simply appends what it holds.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "result = []",
        "dfs(node, path):",
        "    path = path + str(node.val)",
        "    if node is a leaf:",
        "        result.append(path)",
        "        return",
        '    if node.left:  dfs(node.left,  path + "->")',
        '    if node.right: dfs(node.right, path + "->")',
        'dfs(root, "")',
        "return result",
      ],
      code: `def binary_tree_paths(root):
    result = []

    def dfs(node, path):
        path += str(node.val)
        if not node.left and not node.right:
            result.append(path)
            return
        if node.left:
            dfs(node.left, path + "->")
        if node.right:
            dfs(node.right, path + "->")

    dfs(root, "")
    return result`,
      steps: [
        {
          title: 'Start: dfs(1, "")',
          body:
            "The plan: walk down from the root carrying the path built so far. When a node has no children, that path is complete - copy it into `result`.\n\nWe call the helper on the root with an empty string.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            tree({ 0: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: 'node=1, path=""', state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: '""' },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Append the root: "" + "1"',
          body:
            "Line 5 glues the node's value onto the path string. Nothing is decided yet - we only build.\n\nThe path is now `'1'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            tree({ 0: "active" }),
            {
              kind: "calc",
              label: "path += str(node.val)",
              left: '""',
              op: "+",
              right: '"1"',
              result: '"1"',
            },
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Not a leaf → recurse left",
          body:
            "1 has a left child and a right child, so it cannot end a path. The left call is made with `path + '->'`, so it starts from `'1->'`.\n\nPre-order: handle the node, then its children.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'node=2, path="1->"', state: "active" },
                { name: "dfs", args: 'node=1, path="1"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "2" },
                { name: "node.right", value: "3" },
                { name: "leaf?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'At 2: "1->" + "2"',
          body:
            "The call `dfs(2, '1->')` starts by appending 2: `'1->' + '2'` = `'1->2'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            tree({ 0: "visited", 1: "active" }),
            {
              kind: "calc",
              label: "path += str(node.val)",
              left: '"1->"',
              op: "+",
              right: '"2"',
              result: '"1->2"',
            },
            { kind: "array", label: "path", values: [1, 2], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: '2 has no left → recurse right with "1->2->"',
          body:
            "`node.left` is None, so line 9 is skipped - but `node.right` is 5. The right call starts from `'1->2' + '->'` = `'1->2->'`.\n\nEvery waiting frame keeps its own string; nothing is shared.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'node=5, path="1->2->"', state: "active" },
                { name: "dfs", args: 'node=2, path="1->2"', state: "waiting" },
                { name: "dfs", args: 'node=1, path="1"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node.left", value: "None" },
                { name: "node.right", value: "5" },
                { name: "leaf?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'At 5: "1->2->" + "5"',
          body:
            "Append the leaf value: `'1->2->' + '5'` = `'1->2->5'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active" }),
            {
              kind: "calc",
              label: "path += str(node.val)",
              left: '"1->2->"',
              op: "+",
              right: '"5"',
              result: '"1->2->5"',
            },
            {
              kind: "array",
              label: "path",
              values: [1, 2, 5],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "5 is a leaf → store the path",
          body:
            "5 has no children, so the leaf branch fires: `result.append('1->2->5')` and the call returns.\n\nThis string was built one node at a time on the way down - no list to undo.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "found" }),
            {
              kind: "array",
              label: "path",
              values: [1, 2, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "array", label: "result", values: ["1->2->5"], states: { 0: "found" } },
          ],
        },
        {
          title: 'Right branch: dfs(3, "1->")',
          body:
            "After both left calls return, the root makes its right call, again with `'1->'`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            tree({ 0: "visited", 2: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: 'node=3, path="1->"', state: "active" },
                { name: "dfs", args: 'node=1, path="1"', state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: ["1->2->5"], states: { 0: "found" } },
          ],
        },
        {
          title: '3 is a leaf → append "1->3"',
          body:
            "Append 3: `'1->' + '3'` = `'1->3'`. 3 has no children, so this complete path is appended to `result` too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree({ 0: "visited", 2: "found" }),
            {
              kind: "calc",
              label: "path += str(node.val)",
              left: '"1->"',
              op: "+",
              right: '"3"',
              result: '"1->3"',
            },
            {
              kind: "array",
              label: "result",
              values: ["1->2->5", "1->3"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return result",
          body:
            "All calls are done. `result` holds both root-to-leaf paths, in the order the leaves were reached.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["1->2->5", "1->3"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["1->2->5", "1->3"]',
              sub: "O(n·h) time · O(h) recursion",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Push (node, path) pairs - a stack turns the recursion into a while loop.",
      time: "O(n·h)",
      space: "O(h²) for stored path strings",
      pseudocode: [
        "if root is None: return []",
        "result = []",
        "stack = [(root, str(root.val))]",
        "while stack:",
        "    node, path = stack.pop()",
        "    if node is a leaf:",
        "        result.append(path)",
        "    else:",
        '        if node.right: push (right, path + "->" + val)',
        '        if node.left:  push (left,  path + "->" + val)',
        "return result",
      ],
      code: `def binary_tree_paths(root):
    if root is None:
        return []
    result = []
    stack = [(root, str(root.val))]
    while stack:
        node, path = stack.pop()
        if not node.left and not node.right:
            result.append(path)
        else:
            if node.right:
                stack.append((node.right, path + "->" + str(node.right.val)))
            if node.left:
                stack.append((node.left, path + "->" + str(node.left.val)))
    return result`,
      steps: [
        {
          title: 'Seed the stack with (1, "1")',
          body:
            "The iterative version keeps an explicit stack of `(node, path)` pairs. Convert the root's value to a string once and push the first instruction.\n\nA stack is LIFO: the pair pushed last is explored first. That is exactly how we imitate the recursion.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            tree({ 0: "active" }),
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(1, "1")', state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "root", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Pop (1, "1")',
          body:
            "`stack.pop()` removes the top pair and unpacks it: `node = 1`, `path = '1'`.\n\nThen the leaf test runs: 1 has children, so it is not a leaf.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree({ 0: "active" }),
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "path", value: '"1"' },
                { name: "leaf?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Push right: "1" + "->3"',
          body:
            "Since 1 is not a leaf, its children are queued. First the right child: build `'1' + '->' + '3'` = `'1->3'` and push `(3, '1->3')`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            tree({ 0: "visited", 2: "compare" }),
            {
              kind: "calc",
              label: "right child's path",
              left: '"1"',
              op: '+ "->" +',
              right: '"3"',
              result: '"1->3"',
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(3, "1->3")', state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Push left: "1" + "->2"',
          body:
            "Then the left child: `'1' + '->' + '2'` = `'1->2'`, pushed on top of the right one.\n\nBecause left was pushed last, it pops first - the same left-before-right order as the recursion.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            tree({ 0: "visited", 1: "active", 2: "compare" }),
            {
              kind: "calc",
              label: "left child's path",
              left: '"1"',
              op: '+ "->" +',
              right: '"2"',
              result: '"1->2"',
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(2, "1->2")', state: "active" }, { value: '(3, "1->3")' }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Pop (2, "1->2")',
          body:
            "`(2, '1->2')` sits on top, so it comes off first. 2 has no left child but has right child 5 - not a leaf.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            tree({ 0: "visited", 1: "active" }),
            { kind: "stack", label: "stack", items: [{ value: '(3, "1->3")' }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "path", value: '"1->2"' },
                { name: "leaf?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Push 5: "1->2" + "->5"',
          body:
            "Only the right child exists, so there is one push: `'1->2' + '->' + '5'` = `'1->2->5'`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active" }),
            {
              kind: "calc",
              label: "right child's path",
              left: '"1->2"',
              op: '+ "->" +',
              right: '"5"',
              result: '"1->2->5"',
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: '(5, "1->2->5")', state: "active" }, { value: '(3, "1->3")' }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 5 - a leaf → append",
          body:
            "Pop `(5, '1->2->5')`. 5 has no children, so the leaf branch stores the path: `result = ['1->2->5']`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "found" }),
            { kind: "stack", label: "stack", items: [{ value: '(3, "1->3")' }], topLabel: "top" },
            { kind: "array", label: "result", values: ["1->2->5"], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 3 - a leaf → append",
          body:
            "Pop `(3, '1->3')`, again a leaf: `result = ['1->2->5', '1->3']`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            tree({ 2: "found" }),
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "array",
              label: "result",
              values: ["1->2->5", "1->3"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Stack empty → return",
          body:
            "The while loop ends when nothing is left. Every node is pushed and popped at most once, but each pair carries its own path string of up to `h` characters.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "answer",
              label: "return",
              value: '["1->2->5", "1->3"]',
              sub: "O(n·h) time · one pop per node",
            },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking with one shared path",
      tagline: "Keep a single list of values, push on the way down and pop on the way up - join only at leaves.",
      time: "O(n·h)",
      space: "O(h)",
      pseudocode: [
        "result, path = [], []",
        "dfs(node):",
        "    if node is None: return",
        "    path.append(node.val)",
        "    if node is a leaf:",
        '        result.append("->".join(str values of path))',
        "    else:",
        "        dfs(node.left)",
        "        dfs(node.right)",
        "    path.pop()          # undo on the way back up",
        "dfs(root)",
        "return result",
      ],
      code: `def binary_tree_paths(root):
    result = []
    path = []

    def dfs(node):
        if node is None:
            return
        path.append(node.val)
        if not node.left and not node.right:
            result.append("->".join(map(str, path)))
        else:
            dfs(node.left)
            dfs(node.right)
        path.pop()

    dfs(root)
    return result`,
      steps: [
        {
          title: "Enter dfs(1): path = [1]",
          body:
            "One shared list `path` records the nodes on the current route: append while going down, pop while coming back up.\n\nAt 1 we append 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree({ 0: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1", state: "active" }],
            },
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "1 is not a leaf → dfs(2)",
          body:
            "1 has children, so recurse left. The frame for 1 waits while 2 runs.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            tree({ 0: "visited", 1: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2", state: "active" },
                { name: "dfs", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Enter dfs(2): path = [1, 2]",
          body: "Append 2 to the shared list: `path = [1, 2]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree({ 0: "visited", 1: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2", state: "active" },
                { name: "dfs", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [1, 2], states: { 0: "found", 1: "active" } },
          ],
        },
        {
          title: "2 is not a leaf → dfs(5)",
          body:
            "2's left child is None, so `dfs(None)` returns immediately (lines 6-7). Then the right call runs with `dfs(node.right)`.\n\n`path` is still `[1, 2]` when 5 starts - that is the point of sharing it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=5", state: "active" },
                { name: "dfs", args: "node=2", state: "waiting" },
                { name: "dfs", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left call", value: "dfs(None) → returns", state: "muted" },
                { name: "right call", value: "dfs(5)" },
              ],
            },
          ],
        },
        {
          title: "Enter dfs(5): path = [1, 2, 5]",
          body: "Append 5: the path now spells out the whole route `1 -> 2 -> 5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=5", state: "active" },
                { name: "dfs", args: "node=2", state: "waiting" },
                { name: "dfs", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "path",
              values: [1, 2, 5],
              states: { 0: "found", 1: "found", 2: "active" },
            },
          ],
        },
        {
          title: "5 is a leaf → join the path",
          body:
            "5 has no children, so `'->'.join(map(str, path))` builds the answer string from the list: `'1->2->5'`.\n\nOnly leaves pay the join cost - the descending calls just appended integers.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            tree({ 0: "visited", 1: "visited", 4: "found" }),
            {
              kind: "calc",
              label: '"->".join(path)',
              left: '"1->2"',
              op: '+ "->" +',
              right: '"5"',
              result: '"1->2->5"',
            },
            { kind: "array", label: "result", values: ["1->2->5"], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 5 on the way up",
          body:
            "The leaf call finishes, so line 14 removes 5: `path = [1, 2]`. The next branch must not see it.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            tree({ 0: "visited", 1: "active", 4: "visited" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2", state: "active" },
                { name: "dfs", args: "node=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [1, 2], states: { 1: "active" } },
          ],
        },
        {
          title: "2 finishes → pop 2",
          body:
            "2 has no more children, so its frame pops 2 too: `path = [1]` and control returns to the root.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            tree({ 0: "active" }),
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=1", state: "active" }],
            },
            { kind: "array", label: "path", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: 'Right side: [1, 3] → "1->3"',
          body:
            "The root's right call appends 3 (`path = [1, 3]`) and 3 is a leaf, so the join gives `'1->3'` and it is appended to `result`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            tree({ 2: "found" }),
            {
              kind: "calc",
              label: '"->".join(path)',
              left: '"1"',
              op: '+ "->" +',
              right: '"3"',
              result: '"1->3"',
            },
            {
              kind: "array",
              label: "result",
              values: ["1->2->5", "1->3"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return result",
          body:
            "The last pop empties `path` and the root returns. One list was reused for the entire traversal - O(h) extra space, plus the output itself.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["1->2->5", "1->3"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["1->2->5", "1->3"]',
              sub: "O(n·h) time · O(h) space",
            },
          ],
        },
      ],
    },
  ],
};
