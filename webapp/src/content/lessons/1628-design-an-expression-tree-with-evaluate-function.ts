import type { Lesson } from "../../lib/types";

export const designAnExpressionTreeWithEvaluateFunction: Lesson = {
  question: 1628,
  statement:
    "You are given the postfix tokens of an arithmetic expression. Build the expression tree: each number token becomes a leaf and each operator token (`+`, `-`, `*`, `/`) becomes an internal node whose children are the two most recent subtrees. Implement `Node.evaluate()` to return the value of the tree and `TreeBuilder.buildTree(postfix)` to return its root.",
  example: {
    input: 'postfix = ["3","4","+","2","*","7","/"]',
    output: "2",
    explanation: "((3 + 4) * 2) / 7 = 14 / 7 = 2.",
  },
  tags: ["Math", "Stack", "Tree", "Design", "Binary Tree"],
  approaches: [
    {
      id: "build-tree-recursive-eval",
      name: "Build the tree, evaluate recursively",
      tagline: "Postfix builds the tree with a stack; a leaf returns its digit, an operator combines its two children.",
      time: "O(n) to build + O(n) to evaluate",
      space: "O(n) for the tree · O(h) recursion",
      pseudocode: [
        "OPS = { '+': add, '-': sub, '*': mul, '/': divide }",
        "class Node:",
        "    val, left, right",
        "    evaluate():",
        "        if val is a digit: return int(val)",
        "        return OPS[val](left.evaluate(), right.evaluate())",
        "class TreeBuilder:",
        "    buildTree(postfix):",
        "        stack = []",
        "        for token in postfix:",
        "            if token in OPS:",
        "                right = stack.pop(); left = stack.pop()",
        "                stack.append(Node(token, left, right))",
        "            else:",
        "                stack.append(Node(token))",
        "        return stack.pop()",
      ],
      code: `from operator import add, sub, mul
OPS = {"+": add, "-": sub, "*": mul, "/": lambda a, b: int(a / b)}

class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

    def evaluate(self):
        if self.val.isdigit():
            return int(self.val)
        return OPS[self.val](self.left.evaluate(), self.right.evaluate())

class TreeBuilder:
    def buildTree(self, postfix):
        stack = []
        for token in postfix:
            if token in OPS:
                right, left = stack.pop(), stack.pop()
                stack.append(Node(token, left, right))
            else:
                stack.append(Node(token))
        return stack.pop()`,
      steps: [
        {
          title: "Postfix is child-before-parent",
          body:
            "In postfix an operator appears **after** its two operands, so a stack is enough: numbers pile up, and each operator consumes the two most recent subtrees.\n\nThe two pop orders matter: the **first** pop is the right child, the second is the left child.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
            },
            {
              kind: "hash",
              label: "OPS",
              entries: [
                { key: "+", value: "add" },
                { key: "-", value: "sub" },
                { key: "*", value: "mul" },
                { key: "/", value: "int(a / b)" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Two leaves: push 3, then 4",
          body:
            "Both tokens are digits, so each becomes a leaf and is pushed. 3 goes first, 4 lands on top of it.\n\nThe stack now holds two complete subtrees waiting for an operator.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Token "+": pop the right operand',
          body:
            "`+` is an operator, so the top of the stack is popped **first** and stored as `right`: `right = 4`.\n\nThe next pop will be `left = 3` - for `-` and `/` this order is the difference between `3 - 4` and `4 - 3`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "4", state: "compare" }],
              topLabel: "top (popped first)",
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "4", state: "active" },
                { name: "left", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Push the + node",
          body:
            "A new internal node `(3 + 4)` is created with `left = 3` and `right = 4`, and pushed back. The two leaves are now one subtree.\n\nNote: nothing is computed yet - the `+` is just stored inside the node.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3 + 4)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [{ name: "node", value: "OpNode('+')" }, { name: "node.left", value: "3" }, { name: "node.right", value: "4" }],
            },
          ],
        },
        {
          title: 'Push 2, then "*" pops both',
          body:
            "The literal 2 is pushed, so the stack is `[(3 + 4), 2]`. Now `*` arrives: `right = 2` (top first), `left = (3 + 4)`.\n\nThis is the same two-pop ritual as the `+` - the operands just happen to be a leaf and a subtree.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3 + 4)" }, { value: "2", state: "compare" }],
              topLabel: "top (popped first)",
            },
            {
              kind: "vars",
              items: [{ name: "right", value: "2", state: "active" }, { name: "left", value: "(3 + 4)" }],
            },
          ],
        },
        {
          title: "Push the * node",
          body:
            "Push `((3 + 4) * 2)`. The stack is back to a single subtree - the left half of the whole expression is assembled.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "((3 + 4) * 2)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Push 7, then "/" pops both',
          body:
            "Push the last leaf 7, so the stack is `[((3 + 4) * 2), 7]`. The final token `/` pops `right = 7` and `left = ((3 + 4) * 2)`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "((3 + 4) * 2)" }, { value: "7", state: "compare" }],
              topLabel: "top (popped first)",
            },
            {
              kind: "vars",
              items: [{ name: "right", value: "7", state: "active" }, { name: "left", value: "((3 + 4) * 2)" }],
            },
          ],
        },
        {
          title: "Root = stack.pop()",
          body:
            "The `/` node is pushed and immediately popped as the root - after a valid postfix expression exactly one subtree remains.\n\nThe tree map shows the structure: every operator has two children, and the leaves hold the digits.",
          pseudoLine: 16,
          codeLine: 22,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "((3 + 4) * 2) / 7", state: "found" }],
              topLabel: "root",
            },
            {
              kind: "hash",
              label: "tree map",
              entries: [
                { key: "/ (root)", value: "left * · right 7", state: "active" },
                { key: "*", value: "left + · right 2" },
                { key: "+", value: "left 3 · right 4" },
                { key: "3, 4, 2, 7", value: "leaves", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "evaluate(/): dive left to +",
          body:
            "`evaluate` is recursive: a leaf returns its digit, an operator first evaluates its left child, then its right.\n\nSo `/` asks `*`, which asks `+` - only `+` has two leaves and can answer immediately.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: 'evaluate("+")', args: "needs left and right", state: "active" },
                { name: 'evaluate("*")', args: "waiting on left", state: "waiting" },
                { name: 'evaluate("/")', args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'evaluate(+): 3 + 4 = 7',
          body:
            "Both children of `+` are leaves: `evaluate(3) = 3` and `evaluate(4) = 4`. Then `OPS['+'](3, 4)` runs.\n\nThe frame returns 7 to `*`, which was waiting on its left child.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: 'evaluate("+")', left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "returns 7" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: 'evaluate("+")', args: "returns 7", state: "returning" },
                { name: 'evaluate("*")', args: "left = 7 · waiting on right", state: "waiting" },
                { name: 'evaluate("/")', args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'evaluate(*): 7 * 2 = 14',
          body:
            "`*` receives 7 from the left, then evaluates its right child 2 - a leaf, so 2. `7 * 2 = 14` is returned to `/`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: 'evaluate("*")', left: "7", op: "*", right: "2", result: "14", verdict: "match", verdictText: "returns 14" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: 'evaluate("*")', args: "returns 14", state: "returning" },
                { name: 'evaluate("/")', args: "left = 14 · waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'evaluate(/): 14 / 7 = 2',
          body:
            "The root gets 14 from the left and 7 from the right: `14 / 7 = 2`.\n\nBuilding the tree took one stack pass; evaluating it took one post-order walk. Both are linear in the number of tokens.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: 'evaluate("/")', left: "14", op: "/", right: "7", result: "2", verdict: "match", verdictText: "root value" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: 'evaluate("/")', args: "returns 2", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "buildTree(postfix).evaluate()" },
          ],
        },
      ],
    },
    {
      id: "build-tree-iterative-eval",
      name: "Build the tree, evaluate iteratively",
      tagline: "Same tree, but evaluate with an explicit stack of (node, expanded) pairs - no recursion limit.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "OPS = { '+': add, '-': sub, '*': mul, '/': divide }",
        "evaluate(root):",
        "    stack = [(root, False)]; values = []",
        "    while stack:",
        "        node, expanded = stack.pop()",
        "        if node is a leaf: values.append(int(node.val))",
        "        elif expanded: right = pop; left = pop; push OPS[node.val](left, right)",
        "        else: push (node, True), then right, then left",
        "    return values.pop()",
      ],
      code: `from operator import add, sub, mul
OPS = {"+": add, "-": sub, "*": mul, "/": lambda a, b: int(a / b)}

def evaluate(root):
    stack, values = [(root, False)], []
    while stack:
        node, expanded = stack.pop()
        if node.val.isdigit():
            values.append(int(node.val))
        elif expanded:
            right, left = values.pop(), values.pop()
            values.append(OPS[node.val](left, right))
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return values.pop()`,
      steps: [
        {
          title: "A stack that remembers what is done",
          body:
            "Recursion keeps return values on the call stack; iteratively we keep them in a `values` list instead. Each entry is `(node, expanded)`:\n\n`expanded = False` means \"visit this node\"; `True` means \"its children already produced values - combine them now\". The tree from the previous approach is already built.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "tree",
              entries: [
                { key: "/ (root)", value: "left * · right 7" },
                { key: "*", value: "left + · right 2" },
                { key: "+", value: "left 3 · right 4" },
              ],
            },
            {
              kind: "stack",
              label: "stack (top last)",
              items: [{ value: "(/, False)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Pop (/, False): expand it",
          body:
            "Not a leaf and not expanded, so push `(/, True)` - the promise to combine later - then the right child, then the left child. Left ends on top, so it is visited first.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [{ value: "(/, True)" }, { value: "(7, False)" }, { value: "(*, False)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Pop (*, False): expand it",
          body:
            "The same rule: push `(*, True)`, then its right child 2, then its left child `+`. Now `(+, False)` is on top.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [
                { value: "(/, True)" },
                { value: "(7, False)" },
                { value: "(*, True)" },
                { value: "(2, False)" },
                { value: "(+, False)" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (+, False): expand it",
          body:
            "Push `(+, True)`, then `(4, False)`, then `(3, False)`. The stack now contains every pending promise, with the leftmost leaf on top.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [
                { value: "(/, True)" },
                { value: "(7, False)" },
                { value: "(*, True)" },
                { value: "(2, False)" },
                { value: "(+, True)" },
                { value: "(4, False)" },
                { value: "(3, False)" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Leaves 3 and 4 produce values",
          body:
            "`(3, False)` is a leaf → append 3. Then `(4, False)` → append 4. No promises needed for leaves: their value is immediate.\n\n`values = [3, 4]` with 4 on the right end.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [
                { value: "(/, True)" },
                { value: "(7, False)" },
                { value: "(*, True)" },
                { value: "(2, False)" },
                { value: "(+, True)" },
              ],
              topLabel: "top",
            },
            { kind: "array", label: "values", values: [3, 4], states: { 0: "visited", 1: "active" }, caption: "last element = most recent" },
          ],
        },
        {
          title: "Pop (+, True): combine 3 + 4",
          body:
            "Now the promise fires: pop `right = 4` and `left = 3` from `values` (top first!), compute `3 + 4 = 7` and push it back.\n\n`values = [7]` - the `+` subtree collapsed to one number.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "combine", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "stack",
              label: "stack (top last)",
              items: [
                { value: "(/, True)" },
                { value: "(7, False)" },
                { value: "(*, True)" },
                { value: "(2, False)" },
              ],
              topLabel: "top",
            },
            { kind: "array", label: "values", values: [7], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop (2, False): a leaf",
          body:
            "2 is a leaf, so it is appended: `values = [7, 2]`. The next entry is `(*, True)`, which will consume exactly these two.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [{ value: "(/, True)" }, { value: "(7, False)" }, { value: "(*, True)" }],
              topLabel: "top",
            },
            { kind: "array", label: "values", values: [7, 2], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Pop (*, True): combine 7 * 2",
          body:
            "`right = 2`, `left = 7` → `7 * 2 = 14`, pushed back: `values = [14]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "combine", left: "7", op: "*", right: "2", result: "14" },
            {
              kind: "stack",
              label: "stack (top last)",
              items: [{ value: "(/, True)" }, { value: "(7, False)" }],
              topLabel: "top",
            },
            { kind: "array", label: "values", values: [14], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop (7, False): a leaf",
          body:
            "Append 7: `values = [14, 7]`. Only the root's promise `(/, True)` is left on the stack.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (top last)",
              items: [{ value: "(/, True)" }],
              topLabel: "top",
            },
            { kind: "array", label: "values", values: [14, 7], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Pop (/, True): 14 / 7 = 2",
          body:
            "The last promise combines the final two values: `right = 7`, `left = 14`, `14 / 7 = 2`.\n\nThe stack is empty and one value remains - return it. Every node was pushed twice at most, so the walk is still O(n).",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "combine", left: "14", op: "/", right: "7", result: "2", verdict: "match", verdictText: "root value" },
            { kind: "stack", label: "stack (top last)", items: [] },
            { kind: "array", label: "values", values: [2], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "evaluate-without-tree",
      name: "Skip the tree: evaluate on the fly",
      tagline: "If all you need is the value, keep a stack of numbers - apply each operator immediately.",
      time: "O(n)",
      space: "O(depth)",
      pseudocode: [
        "OPS = { '+': add, '-': sub, '*': mul, '/': divide }",
        "evaluate_postfix(postfix):",
        "    stack = []",
        "    for token in postfix:",
        "        if token in OPS:",
        "            right = pop(); left = pop()",
        "            push OPS[token](left, right)",
        "        else:",
        "            push int(token)",
        "    return stack.pop()",
      ],
      code: `from operator import add, sub, mul
OPS = {"+": add, "-": sub, "*": mul, "/": lambda a, b: int(a / b)}

def evaluate_postfix(postfix):
    stack = []
    for token in postfix:
        if token in OPS:
            right, left = stack.pop(), stack.pop()
            stack.append(OPS[token](left, right))
        else:
            stack.append(int(token))
    return stack.pop()`,
      steps: [
        {
          title: "Numbers instead of nodes",
          body:
            "The tree is only needed if someone will reuse it - re-evaluate, print, transform. If the only goal is the value, store **numbers** on the stack and compute each operator the moment it appears.\n\nSame token order, same two-pop rule; no `Node` objects at all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
            },
            {
              kind: "hash",
              label: "OPS",
              entries: [
                { key: "+", value: "add" },
                { key: "-", value: "sub" },
                { key: "*", value: "mul" },
                { key: "/", value: "int(a / b)" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Push 3 and 4",
          body:
            "Digits are converted and pushed: the stack is `[3, 4]` with 4 on top.\n\nThey are plain integers now, not tree nodes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "3" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Token "+": 3 + 4 = 7',
          body:
            "Pop `right = 4`, then `left = 3`, compute `3 + 4 = 7` and push the result.\n\nThis is exactly what the `+` node would have returned - we just refuse to store it in a node.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "7", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Push 2",
          body:
            "The next token is an operand: `stack = [7, 2]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "7" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Token "*": 7 * 2 = 14',
          body:
            "Pop `right = 2`, `left = 7`, compute `7 * 2 = 14` and push. The stack holds one number again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "7", op: "*", right: "2", result: "14" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "14", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Push 7",
          body:
            "The last operand: `stack = [14, 7]`. One operator remains.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "postfix",
              values: ["3", "4", "+", "2", "*", "7", "/"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "14" }, { value: "7", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: 'Token "/": 14 / 7 = 2',
          body:
            "Pop `right = 7`, `left = 14`: `14 / 7 = 2`. The token list is exhausted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "14", op: "/", right: "7", result: "2" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return stack.pop() = 2",
          body:
            "One value left on the stack - that is the value of the whole expression.\n\nSame O(n) time as the tree approaches, but no nodes are allocated: space is only the stack depth O(h). The trade-off: there is no tree to inspect or reuse afterwards.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "When to build the tree anyway",
            text: "The design problem asks for the tree because it can be evaluated again with different operators or rendered as an expression. For a one-shot value, this flat evaluation is the leanest correct solution.",
          },
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(depth) space" },
          ],
        },
      ],
    },
  ],
};
