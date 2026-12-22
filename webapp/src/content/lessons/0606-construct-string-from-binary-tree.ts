import type { Lesson } from "../../lib/types";

export const constructStringFromBinaryTree: Lesson = {
  question: 606,
  statement:
    "Given the `root` of a binary tree, build a string from a preorder walk: write a node's value, then its left subtree in parentheses if the node has any child, then its right subtree in parentheses only if it has a right child. Empty parentheses `()` are omitted unless they are needed to keep a one-to-one mapping between the string and the tree.",
  example: {
    input: "root = [1,2,3,4]",
    output: '"1(2(4))(3)"',
    explanation:
      'Node 2 has a left child 4 and no right child → 2(4); node 3 is a leaf → 3. For [1,2,3,null,4] the output is "1(2()(4))(3)" - the () marks the missing left child.',
  },
  tags: ["String", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "four-cases",
      name: "Four cases",
      tagline: "Write the spec literally: leaf, only-left, only-right, both - one branch each.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        'if node is None: return ""',
        "if node is a leaf: return str(val)",
        "if node has only a left child:",
        '    return val + "(" + left + ")"',
        "if node has only a right child:",
        '    return val + "()(" + right + ")"',
        'return val + "(" + left + ")(" + right + ")"',
      ],
      code: `def tree2str(t):
    if not t:
        return ""
    if not t.left and not t.right:
        return str(t.val)
    if not t.right:
        return str(t.val) + "(" + tree2str(t.left) + ")"
    if not t.left:
        return str(t.val) + "()(" + tree2str(t.right) + ")"
    return str(t.val) + "(" + tree2str(t.left) + ")(" + tree2str(t.right) + ")"`,
      steps: [
        {
          title: "tree2str(1): both children exist",
          body:
            "The four cases are the whole spec written out. At the root: not empty, not a leaf (it has children), and both `left` and `right` exist - so the first three cases fail and the last one applies: `val + \"(\" + left + \")(\" + right + \")\"`.\n\nThe left call runs first.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tree2str(1)", args: "node = 1", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: tree2str(2)",
          body:
            "Inside `tree2str(2)`: it is not a leaf (it has a left child), and `right` is `None` - case 3. Its result will be `str(2) + \"(\" + tree2str(4) + \")\"`; the right side contributes nothing at all.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "visited", 1: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(2)", args: "node = 2", state: "active" },
                { name: "tree2str(1)", args: "waiting on its left call", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2.left", value: "4" },
                { name: "2.right", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "tree2str(4): a leaf returns '4'",
          body:
            "Node 4 has no children at all, so it is a leaf: return `str(4) = \"4\"`. No parentheses anywhere.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(4)", args: "a leaf", state: "active" },
                { name: "tree2str(2)", state: "waiting" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: '"4"', state: "found" }] },
          ],
        },
        {
          title: "Back at 2: wrap the left side",
          body:
            "The left call returned `\"4\"`, so node 2 becomes `\"2\" + \"(\" + \"4\" + \")\" = \"2(4)\"`. `right` is None, so the right-only case never runs.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 1: "active", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(2)", args: 'returns "2(4)"', state: "returning" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"2(4)"', state: "found" }] },
          ],
        },
        {
          title: "Why () is sometimes required",
          body:
            "Now suppose the 4 hung on 2's **right** side instead - level order `[1, 2, 3, null, 4]`. The left child is missing, so `\"2(4)\"` would be a lie: it already means *4 is the left child* (that is the tree `[1, 2, 3, 4]`).\n\nThe empty pair `()` marks the missing left slot: `\"2()(4)\"` can only mean a right child. Parentheses are dropped for a missing child **only** when nothing follows it.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Rule of thumb",
            text: "Always write the left pair when any child exists; write the right pair only when a right child exists.",
          },
          visual: [
            {
              kind: "array",
              label: "the other tree [1,2,3,null,4]",
              values: [1, 2, 3, "·", 4],
              indexLabels: ["root", "L", "R", "L.L", "L.R"],
              states: { 3: "muted", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 4, label: "right", tone: "amber" },
              ],
              caption: "2 has no left child - the 4 is on its right",
            },
            {
              kind: "vars",
              items: [
                { name: "[1,2,3,4]", value: '"1(2(4))(3)"' },
                { name: "[1,2,3,null,4]", value: '"1(2()(4))(3)"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "tree2str(3): a leaf returns '3'",
          body: "Back at the root, the right call runs: node 3 has no children → `\"3\"`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 2: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(3)", args: "a leaf", state: "active" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: '"3"', state: "found" }] },
          ],
        },
        {
          title: "Assemble the root",
          body:
            "`str(1) + \"(\" + \"2(4)\" + \")(\" + \"3\" + \")\" = \"1(2(4))(3)\"`.\n\nEvery node is visited once, so the whole construction is O(n).",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '"1(2(4))(3)"',
              sub: "preorder with only the necessary parentheses",
            },
          ],
        },
      ],
    },
    {
      id: "compact-recursion",
      name: "Compact recursion",
      tagline: "Two ifs instead of four cases: left pair when any child exists, right pair only when right exists.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        'if node is None: return ""',
        "left = tree2str(node.left)",
        "right = tree2str(node.right)",
        "s = str(node.val)",
        'if left or right: s += "(" + left + ")"',
        'if right:        s += "(" + right + ")"',
        "return s",
      ],
      code: `def tree2str(t):
    if not t:
        return ""
    left = tree2str(t.left)
    right = tree2str(t.right)
    s = str(t.val)
    if left or right:
        s += "(" + left + ")"
    if right:
        s += "(" + right + ")"
    return s`,
      steps: [
        {
          title: "tree2str(1): compute left first",
          body:
            "The four case-checks collapse into two ifs: wrap the left side whenever **any** child exists, wrap the right side only when a right child exists. A missing left child still gets its parens when a right child follows - that is the `()`.\n\nStart at 1: `left = tree2str(2)` is the first job.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tree2str(1)", args: "left = tree2str(2)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "t.val", value: "1" }] },
          ],
        },
        {
          title: "tree2str(2): left = tree2str(4)",
          body:
            "Node 2 also asks for its left child first - even though we cannot know yet whether that call returns `\"\"` or something real.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 1: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(2)", args: "left = tree2str(4)", state: "active" },
                { name: "tree2str(1)", args: "waiting at line 4", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "t.val", value: "2" }] },
          ],
        },
        {
          title: "tree2str(4): left is empty",
          body:
            "Node 4 has no left child, so `tree2str(None)` hits the base case and returns `\"\"`. The pending value is just an empty string - not a crash, not a special case.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(4)", args: "left = tree2str(None)", state: "active" },
                { name: "tree2str(2)", state: "waiting" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: '""' }] },
          ],
        },
        {
          title: "tree2str(4): right is empty too",
          body:
            "The right call also returns `\"\"`. So for node 4 both strings are empty and `s = \"4\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 3: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(4)", args: "right = tree2str(None)", state: "active" },
                { name: "tree2str(2)", state: "waiting" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: '""' },
                { name: "right", value: '""' },
                { name: "s", value: '"4"' },
              ],
            },
          ],
        },
        {
          title: "No children → no parentheses: return '4'",
          body:
            "`if left or right` is false, and `if right` is false - both pairs are skipped. Return `s = \"4\"`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(4)", args: 'returns "4"', state: "returning" },
                { name: "tree2str(2)", state: "waiting" },
                { name: "tree2str(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: '"4"', state: "found" }] },
          ],
        },
        {
          title: "Back at 2: left='4' → '2(4)'",
          body:
            "At node 2: `left = \"4\"`, `right = \"\"`, so `s = \"2\"`. The first if sees `left or right` is true → `s = \"2(4)\"`. The second if sees `right` is empty → nothing more.\n\nIf 4 were a right child instead, the first if would still fire and produce `\"2()\"`, then the second would add `(4)`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 1: "active", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(2)", args: 'returns "2(4)"', state: "returning" },
                { name: "tree2str(1)", args: "left is done", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "s", value: '"2(4)"', state: "found" }] },
          ],
        },
        {
          title: "tree2str(3): a leaf returns '3'",
          body:
            "Back at the root, `right = tree2str(3)` runs. Node 3 is a leaf: both children give `\"\"`, both ifs are skipped, and it returns `\"3\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 2: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "tree2str(3)", args: 'returns "3"', state: "returning" },
                { name: "tree2str(1)", args: "right is done", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Assemble the root",
          body:
            "At the root: `s = \"1\"`; `left or right` is true → `s = \"1(2(4))\"`; `right` is `\"3\"` → `s = \"1(2(4))(3)\"`. Return it.\n\nEach node is visited once and each string piece is appended once - O(n) time, O(h) stack space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '"1(2(4))(3)"',
              sub: "two ifs replace the four cases",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "No recursion: a stack holds nodes and string tokens, pushed in reverse output order.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "out, stack = [], [root]",
        "while stack:",
        "    item = stack.pop()",
        "    if item is a string token: out.append(item); continue",
        "    out.append(str(item.val))",
        '    if item.right: push ")", right, "("',
        '    if item.left:  push ")", left, "("',
        '    elif item.right: out.append("()")',
        'return "".join(out)',
      ],
      code: `def tree2str(root):
    if not root:
        return ""
    out, stack = [], [root]
    while stack:
        item = stack.pop()
        if isinstance(item, str):
            out.append(item)
            continue
        out.append(str(item.val))
        if item.right:
            stack += [")", item.right, "("]
        if item.left:
            stack += [")", item.left, "("]
        elif item.right:
            out.append("()")
    return "".join(out)`,
      steps: [
        {
          title: "The stack trick",
          body:
            "Recursion keeps the pending work on the call stack - so we can keep it ourselves. The stack holds **nodes** and **string tokens**; a token is simply appended to the output when popped, a node is expanded into its value plus the tokens around its children.\n\nBecause a stack is last-in-first-out, we push things in **reverse** output order: closers first, the child last.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 4],
              indexLabels: ["root", "L", "R", "L.L"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "out", value: '""' }] },
          ],
        },
        {
          title: "Pop 1 → emit '1'",
          body:
            "The first item is the root node. It is not a string, so append its value to `out` and expand it next. The stack is empty for a moment.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1"' }] },
          ],
        },
        {
          title: "Push the right side first",
          body:
            "Node 1 has a right child 3, so push the closing paren, the node and the opening paren - in that order. They will be popped **after** the left side, because the left side goes on top of them.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: ")", state: "muted" }, { value: "3" }, { value: "(" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1"' }] },
          ],
        },
        {
          title: "Push the left side on top",
          body:
            "The left child 2 is pushed last, so it is popped first: the output order becomes `1 ( left ) ( right )` - exactly the preorder rule.\n\nWhenever a node has children, its pair of tokens is `\"(\"` … `\")\"` around the child.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: ")", state: "muted" },
                { value: "3" },
                { value: "(" },
                { value: ")", state: "muted" },
                { value: "2" },
                { value: "(", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1"' }] },
          ],
        },
        {
          title: "Pop '(' then 2 → '1(2'",
          body:
            "The top token `\"(\"` is a string → appended. Then node 2 pops → its value is appended. `out = \"1(2\"`.\n\nNode 2 has a left child 4 and no right child, so the next push is only for the left.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "muted" }, { value: "3" }, { value: "(" }, { value: ")", state: "muted" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2"' }] },
          ],
        },
        {
          title: "2 has a left child → push 4",
          body:
            "Push `\")\"`, then 4, then `\"(\"`. No `()` is needed here: the left child exists, so the pair is meaningful on its own.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [
                { value: ")", state: "muted" },
                { value: "3" },
                { value: "(" },
                { value: ")", state: "muted" },
                { value: ")", state: "muted" },
                { value: "4" },
                { value: "(", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2"' }] },
          ],
        },
        {
          title: "Pop '(' then 4 → '1(2(4'",
          body:
            "Append `\"(\"` and then `\"4\"`. Node 4 is a leaf, so nothing is pushed for it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "muted" }, { value: "3" }, { value: "(" }, { value: ")", state: "muted" }, { value: ")", state: "muted" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2(4"' }] },
          ],
        },
        {
          title: "Pop ')' twice → '1(2(4))'",
          body:
            "Two closing tokens pop in a row and both are appended: one closes 4, the next closes 2. The left subtree of the root is complete.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "muted" }, { value: "3" }, { value: "(" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2(4))"' }] },
          ],
        },
        {
          title: "Pop '(' then 3 → '...(3'",
          body:
            "Append `\"(\"` and then `\"3\"`. Node 3 is a leaf, so again nothing is pushed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: ")", state: "muted" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2(4))(3"' }] },
          ],
        },
        {
          title: "Last ')' pops",
          body:
            "The final closing token is appended like any other string - it closes the right subtree. The stack is now empty.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "out", value: '"1(2(4))(3)"' }] },
          ],
        },
        {
          title: "Join the answer",
          body:
            "The loop ends and `\"\".join(out)` returns the finished string.\n\nEvery node and token is pushed and popped once - O(n) time, O(h) stack space.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"1(2(4))(3)"',
              sub: "the same string, with no recursion",
            },
          ],
        },
      ],
    },
  ],
};
