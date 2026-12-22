import type { Lesson } from "../../lib/types";

export const diameterOfBinaryTree: Lesson = {
  question: 543,
  statement:
    "Given the `root` of a binary tree, return its diameter - the number of edges on the longest path between any two nodes. The path does not have to pass through the root.",
  example: {
    input: "root = [1,2,3,4,5]",
    output: "3",
    explanation: "The longest paths are 4 → 2 → 1 → 3 and 5 → 2 → 1 → 3, each with 3 edges.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "brute-heights",
      name: "Height from scratch",
      tagline: "For every node, measure both subtrees with a fresh walk - then keep the widest bend.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def height(node):",
        "    if node is None: return 0",
        "    return 1 + max(height(node.left), height(node.right))",
        "def visit(node):",
        "    if node is None: return",
        "    left = height(node.left)",
        "    right = height(node.right)",
        "    best = max(best, left + right)",
        "    visit(node.left); visit(node.right)",
        "visit(root)",
        "return best",
      ],
      code: `def diameter_of_binary_tree(root):
    best = 0

    def height(node):
        if node is None:
            return 0
        return 1 + max(height(node.left), height(node.right))

    def visit(node):
        nonlocal best
        if node is None:
            return
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        visit(node.left)
        visit(node.right)

    visit(root)
    return best`,
      steps: [
        {
          title: "Diameter is the widest bend",
          body:
            "The diameter is the number of edges on the longest path between any two nodes. Every path has one highest node - at that node it uses the deepest leaf on the left and the deepest leaf on the right.\n\nSo for each node we need `left = height(node.left)` and `right = height(node.right)`; the path bending there has `left + right` edges. Height counts nodes on the longest downward path: a leaf is 1 and `None` is 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "root 1 · children 2, 3 · 4, 5 under 2",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "At the root: left = height(2)",
          body:
            "`visit(1)` first measures the left subtree from scratch. Node 2 has two leaf children, so `height(4) = 1` and `height(5) = 1`.\n\n`height(2) = 1 + max(1, 1) = 2`. The whole subtree was re-walked just to answer this one question.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(2)", state: "active" },
                { name: "visit(1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(2)", left: "1", op: "+", right: "max(1, 1)", result: "2" },
            { kind: "vars", items: [{ name: "left", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = height(3) = 1",
          body:
            "Now the right subtree. Node 3 has no children, so both sides are 0: `1 + max(0, 0) = 1`.\n\nBoth arms of the root are measured: left = 2, right = 1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(3)", state: "active" },
                { name: "visit(1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(3)", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate at the root: 2 + 1 = 3",
          body:
            "The path that bends at the root has `left + right = 2 + 1 = 3` edges - for example 4 → 2 → 1 → 3.\n\n`best = max(0, 3) = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "best = max(0, 3) = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Down at 2: left = height(4) = 1",
          body:
            "`visit` recurses into the left child. At node 2 the same ritual starts: measure the left subtree. Node 4 is a leaf, so `1 + max(0, 0) = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "compare" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(4)", state: "active" },
                { name: "visit(2)", state: "waiting" },
                { name: "visit(1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(4)", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            { kind: "vars", items: [{ name: "left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = height(5) = 1",
          body:
            "Node 5 is the mirror leaf: `1 + max(0, 0) = 1`.\n\nAt node 2 we now have left = 1 and right = 1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "compare" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(5)", state: "active" },
                { name: "visit(2)", state: "waiting" },
                { name: "visit(1)", state: "waiting" },
              ],
            },
            { kind: "calc", label: "height(5)", left: "1", op: "+", right: "max(0, 0)", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate at 2: 1 + 1 = 2 → no change",
          body:
            "`1 + 1 = 2` edges for a path bending at node 2 (for example 4 → 2 → 5).\n\nBut `best` is already 3, and `max(3, 2) = 3` - no improvement.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < best 3 → keep 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "At 3: 0 + 0 = 0 → no change",
          body:
            "The last node, 3, is a leaf: both arms are `height(None) = 0`, so its candidate is 0 - far below 3.\n\nEvery node has now been tried as the bend.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < best 3 → keep 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The answer is 3 edges.\n\nThe cost: `height` re-walks whole subtrees for every node. On a chain of n nodes that is 1 + 2 + ... + n steps - O(n²).",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "4 → 2 → 1 → 3" },
          ],
        },
      ],
    },
    {
      id: "iterative-postorder",
      name: "Iterative post-order",
      tagline: "Walk the tree with your own stack: expand a node, then combine it after its children.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "heights = {None: 0}              # node -> height",
        "stack = [(root, False)]          # False = expand, True = combine",
        "while stack:",
        "    node, ready = stack.pop()",
        "    if node is None: continue",
        "    if ready:",
        "        left, right = heights[node.left], heights[node.right]",
        "        best = max(best, left + right)",
        "        heights[node] = 1 + max(left, right)",
        "    else:",
        "        push (node, True), then (node.right), then (node.left)",
        "return best",
      ],
      code: `def diameter_of_binary_tree(root):
    best = 0
    heights = {None: 0}
    stack = [(root, False)]
    while stack:
        node, ready = stack.pop()
        if node is None:
            continue
        if ready:
            left, right = heights[node.left], heights[node.right]
            best = max(best, left + right)
            heights[node] = 1 + max(left, right)
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return best`,
      steps: [
        {
          title: "Recursion, but with your own stack",
          body:
            "Same plan as before - except the call stack becomes an explicit list. Each entry carries a flag: `False` means “expand me (push my children)”, `True` means “my children are done, combine me now”.\n\n`heights` remembers the height of every finished node, and `heights[None] = 0` means a missing child needs no special case.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "root 1 · children 2, 3 · 4, 5 under 2",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "(1, expand)", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "heights", entries: [{ key: "None", value: "0" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Expand 1: children go on top",
          body:
            "Pop `(1, False)`. It is not ready, so push it back as `(1, True)`, then its right child, then its left child - so the left child is processed first.\n\nRead the stack bottom to top: combine 1, then 3, then 2 on top.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(1, combine)" },
                { value: "(3, expand)" },
                { value: "(2, expand)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "popped", value: "(1, expand)" }] },
          ],
        },
        {
          title: "Expand 2",
          body:
            "Pop `(2, False)` and do the same: `(2, True)` goes under its children. Now 4 sits on top - the stack is doing exactly what Python's call stack did, but we can see it.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(1, combine)" },
                { value: "(3, expand)" },
                { value: "(2, combine)" },
                { value: "(5, expand)" },
                { value: "(4, expand)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "popped", value: "(2, expand)" }] },
          ],
        },
        {
          title: "Expand 4 → two None pushes",
          body:
            "Node 4 is a leaf, so it pushes `(4, True)`, `(None, False)` and `(None, False)`. The `None` entries land on top and are popped immediately.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(1, combine)" },
                { value: "(3, expand)" },
                { value: "(2, combine)" },
                { value: "(5, expand)" },
                { value: "(4, combine)" },
                { value: "(None, expand)", state: "muted" },
                { value: "(None, expand)", state: "muted" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "None pops are skipped",
          body:
            "`if node is None: continue` - both `None` entries vanish without touching `best` or `heights`.\n\nThat is exactly why `heights[None] = 0` exists: when a parent combines, a missing child is simply height 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(1, combine)" },
                { value: "(3, expand)" },
                { value: "(2, combine)" },
                { value: "(5, expand)" },
                { value: "(4, combine)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "hash", label: "heights", entries: [{ key: "None", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Combine 4 and 5 → height 1 each",
          body:
            "Pop `(4, True)`: its children are finished. `left = heights[None] = 0` and `right = 0`, so the best path bending at 4 is `0 + 0 = 0` - `best` stays 0. The parent only needs the height: `heights[4] = 1 + max(0, 0) = 1`.\n\nNode 5 repeats the same story: candidate 0, height 1.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "None", value: "0" },
                { key: "4", value: "1", state: "new" },
                { key: "5", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "candidate at 4", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: "(1, combine)" },
                { value: "(3, expand)" },
                { value: "(2, combine)", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Combine 2: left = 1, right = 1",
          body:
            "Pop `(2, True)` and read the stored heights: `heights[4] = 1` and `heights[5] = 1`.\n\nThese are O(1) dictionary lookups - no subtree is walked twice.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "4", value: "1", state: "found" },
                { key: "5", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 2: 1 + 1 = 2 → best = 2",
          body:
            "The candidate `1 + 1 = 2` beats 0, so `best = 2`. Then store `heights[2] = 1 + max(1, 1) = 2` for the root.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 > best 0 → new best",
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Combine 3 → height 1",
          body:
            "Node 3 is a leaf: candidate `0 + 0 = 0` loses to 2, and `heights[3] = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < best 2 → keep 2",
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Combine 1: 2 + 1 = 3 → best = 3",
          body:
            "The root combines last: `heights[2] = 2`, `heights[3] = 1`, candidate `2 + 1 = 3`.\n\n`best = 3`, and `heights[1] = 1 + max(2, 1) = 3` - though nothing above needs it.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 > best 2 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The stack is empty and `best` is 3. Each node is pushed and popped a constant number of times, so this is O(n) time - but the height table holds every node, O(n) space.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "heights (final)",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "None", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass: height + best",
      tagline: "Each call returns its height and updates a single global best - every node visited once.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "best = 0",
        "def dfs(node):",
        "    if node is None: return 0",
        "    left = dfs(node.left)",
        "    right = dfs(node.right)",
        "    best = max(best, left + right)",
        "    return 1 + max(left, right)",
        "dfs(root)",
        "return best",
      ],
      code: `def diameter_of_binary_tree(root):
    best = 0

    def dfs(node):
        nonlocal best
        if node is None:
            return 0
        left, right = dfs(node.left), dfs(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    dfs(root)
    return best`,
      steps: [
        {
          title: "One call, two jobs",
          body:
            "Every `dfs` call returns exactly one number upward: the **height** of its subtree - the only thing a parent can extend. Separately it updates `best`, the widest path seen so far, which may bend at the node and use both arms.\n\nBecause both happen inside the same call, every node is visited once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "root 1 · children 2, 3 · 4, 5 under 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Leaf 4: left, right = 0, 0",
          body:
            "`dfs(4)` asks both children. Both are `None`, and `dfs(None)` returns 0 immediately.\n\nSo `left = 0` and `right = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "children: None, None", state: "active" },
                { name: "dfs(2)", state: "waiting" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "At 4: 0 + 0 = 0 → best stays 0",
          body:
            "The path bending at 4 uses both arms: `0 + 0 = 0` edges, so `best = max(0, 0) = 0`.\n\nThe call returns `1 + max(0, 0) = 1` - its height - so parent 2 can extend a path through it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5 mirrors 4: returns 1",
          body:
            "`dfs(5)` has the same shape: candidate `0 + 0 = 0`, height `1`.\n\nNode 2 now has both arms - left = 1 and right = 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "active" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdictText: "best = max(0, 0) = 0" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "returns", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back at 2: left = 1, right = 1",
          body:
            "Both recursive calls finished, so `dfs(2)` has `left = 1` (from 4) and `right = 1` (from 5).\n\nNo re-walking: these numbers came straight from the children's return values.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", state: "active" },
                { name: "dfs(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "found" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At 2: 1 + 1 = 2 → best = 2",
          body:
            "Candidate `1 + 1 = 2` beats the old best 0, so `best = 2` - the path 4 → 2 → 5.\n\nThe call returns `1 + max(1, 1) = 2` to the root.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 > best 0 → new best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "found" },
                { name: "returns", value: "2" },
              ],
            },
          ],
        },
        {
          title: "At 3: 0 + 0 = 0 → returns 1",
          body:
            "The root's right child is a leaf: candidate 0 cannot beat 2, and it returns height `1 + max(0, 0) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
              verdict: "too-small",
              verdictText: "0 < best 2 → keep 2",
            },
            { kind: "vars", items: [{ name: "returns", value: "1" }] },
          ],
        },
        {
          title: "Root: left = 2, right = 1",
          body:
            "Finally `dfs(1)` receives `left = 2` from node 2 and `right = 1` from node 3.\n\nThese are exactly the arm lengths the brute force had to recompute - here they were produced once, on the way up.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "At the root: 2 + 1 = 3 → best = 3",
          body:
            "`2 + 1 = 3` edges - the path 4 → 2 → 1 → 3. That beats 2, so `best = 3`.\n\nThe root returns `1 + max(2, 1) = 3`, its height, but nothing above uses it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 > best 2 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every node was entered once: O(n) time. The only extra memory is the recursion stack, O(h) - as tall as the tree.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "L", state: "visited" },
                { label: "5", parent: 1, side: "R", state: "visited" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
