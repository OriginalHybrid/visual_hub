import type { Lesson } from "../../lib/types";

export const buildBinaryExpressionTreeFromInfixExpression: Lesson = {
  question: 1597,
  statement:
    "In a binary expression tree, leaves are operands and internal nodes are operators. Given an infix expression `s` built from single-digit numbers, `+ - * /` and parentheses, return the root of a valid expression tree - normal precedence applies, and the in-order traversal must reproduce `s` without the parentheses. The `Node` class (`Node(val, left, right)`) is provided.",
  example: {
    input: 's = "3*4-2*5"',
    output: "[-,*,*,3,4,2,5]",
    explanation: "The tree serialized level by level: root `-`, then `*` (3, 4) and `*` (2, 5).",
  },
  tags: ["String", "Stack", "Tree"],
  approaches: [
    {
      id: "split-at-root",
      name: "Split at the root operator",
      tagline: "The root is the operator applied last - find it, split, and recurse on both sides.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "depth, split = 0, -1",
        'for i, ch in s:                       # pass 1: look for + or -',
        '    depth += 1 for "(", -1 for ")", else 0',
        '    if depth == 0 and ch in "+-": split = i    # last one wins',
        'if split == -1:                       # pass 2: look for * or /',
        "    for i, ch in s:",
        '        depth += 1 for "(", -1 for ")", else 0',
        '        if depth == 0 and ch in "*/": split = i',
        "if split == -1:                       # no top-level operator",
        '    if s[0] == "(": return exp_tree(s[1:-1])',
        "    return Node(s)                   # single operand",
        "return Node(s[split], exp_tree(s[:split]), exp_tree(s[split+1:]))",
      ],
      code: `def exp_tree(s):
    depth, split = 0, -1
    for i, ch in enumerate(s):
        depth += (ch == "(") - (ch == ")")
        if depth == 0 and ch in "+-":
            split = i                     # last one wins -> left-assoc
    if split == -1:
        for i, ch in enumerate(s):
            depth += (ch == "(") - (ch == ")")
            if depth == 0 and ch in "*/":
                split = i
    if split == -1:
        if s[0] == "(":
            return exp_tree(s[1:-1])       # peel one layer of ()
        return Node(s)                    # a single operand
    return Node(s[split], exp_tree(s[:split]), exp_tree(s[split + 1:]))`,
      steps: [
        {
          title: "Root = the operator applied last",
          body:
            "An expression tree mirrors how the expression is evaluated: the root is the operation performed **last**, and its children are the two sides that feed it.\n\nIn `3*4-2*5` both products are computed before the subtraction, so `-` must be the root. To find it mechanically: scan for a top-level `+`/`-` (not inside parentheses) and keep the **last** one - equal precedence groups left to right. If there is none, do the same for `*`/`/`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "split", value: "-1 (none yet)" },
              ],
            },
          ],
        },
        {
          title: "Scan: 3, 4 are operands, * is ignored",
          body:
            "Walk the characters while tracking parenthesis `depth`. At `*` the depth is 0, but `*` is not `+` or `-`, so nothing is recorded.\n\n`depth` stays 0 because no bracket has opened yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "split", value: "-1 (none yet)" },
              ],
            },
          ],
        },
        {
          title: "Top-level '-' → split = 3",
          body:
            "At index 3 the character is `-` and `depth == 0`, so it is a candidate root operator. Recording it overwrites any earlier candidate: for `1-2-3` the tree is `(1-2)-3`, so the **last** `-` is the root.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "depth", value: "0" },
                { name: "split", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Finish the scan: split stays 3",
          body:
            "The rest is `2*5`: two operands and a `*`, none of which are `+`/`-`. The scan ends with `split = 3`.\n\nBecause a candidate was found, the `*`/`/` pass is skipped entirely.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "found", 4: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "split", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Split → root '-', two sub-expressions",
          body:
            "Index 3 is the root: `-` with left side `3*4` and right side `2*5`. The node is built by recursively parsing each side.\n\nThe window shows the piece that produced this node.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "found" },
              window: { from: 0, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "-" },
                { name: "left", value: '"3*4"' },
                { name: "right", value: '"2*5"' },
              ],
            },
          ],
        },
        {
          title: "Left '3*4': no + or -, try *",
          body:
            "Recurse on `3*4`. The first pass finds no top-level `+`/`-`, so the second pass looks for `*`/`/`: at index 1 the `*` sits at depth 0 → `split = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s (left piece: 3*4)",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"3*4"' },
                { name: "pass 1 (+-)", value: "none" },
                { name: "split", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'3' and '4' are leaves → *(3,4)",
          body:
            "Splitting at 1 gives root `*` with sides `3` and `4`. Each side is a single digit: it does not start with `(`, so the call returns `Node('3')` / `Node('4')` directly.\n\nThe finished subtree is `(3 * 4)`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s (left piece: 3*4)",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "node", value: "(3 * 4)", state: "new" }] },
          ],
        },
        {
          title: "Right '2*5': split at index 5",
          body:
            "Back at the top level, recurse on `2*5`. Same pattern: no `+`/`-`, and the `*` at index 5 is the only top-level `*` → `split = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s (right piece: 2*5)",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 4: "visited", 5: "active", 6: "visited" },
              window: { from: 4, to: 6 },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"2*5"' },
                { name: "split", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'2' and '5' are leaves → *(2,5)",
          body:
            "The right subtree is `(2 * 5)` - both sides are single digits, so each returns a leaf node and the `*` combines them.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s (right piece: 2*5)",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 4: "found", 5: "found", 6: "found" },
              window: { from: 4, to: 6 },
            },
            { kind: "vars", items: [{ name: "node", value: "(2 * 5)", state: "new" }] },
          ],
        },
        {
          title: "Combine → root '-'",
          body:
            "Both recursive calls returned, so the root is `Node('-', *(3,4), *(2,5))` - the tree whose in-order walk is `3*4-2*5`.\n\nWorst case (a long chain like `1+2+3+...`) each split removes one operator and rescans the rest, so the time is O(n²).",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "found" },
              window: { from: 0, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "-", state: "found" },
                { name: "left", value: "(3 * 4)" },
                { name: "right", value: "(2 * 5)" },
              ],
            },
            { kind: "answer", label: "return", value: "root '-'", sub: "(3 * 4) - (2 * 5)" },
          ],
        },
      ],
    },
    {
      id: "precedence-climbing",
      name: "Precedence climbing",
      tagline: "Parse left to right; recurse only when the next operator binds tighter.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'prec = {"+": 0, "-": 0, "*": 1, "/": 1}, pos = 0',
        "parse(min_prec):",
        '    if s[pos] == "(":',
        "        pos += 1; node = parse(0); pos += 1",
        "    else: node = Node(s[pos]); pos += 1",
        "    while pos < len(s) and s[pos] in prec and prec[s[pos]] >= min_prec:",
        "        op = s[pos]; pos += 1",
        "        right = parse(prec[op] + 1)",
        "        node = Node(op, node, right)",
        "    return node",
        "return parse(0)",
      ],
      code: `def exp_tree(s):
    prec = {"+": 0, "-": 0, "*": 1, "/": 1}
    pos = 0

    def parse(min_prec):
        nonlocal pos
        if s[pos] == "(":
            pos += 1
            node = parse(0)
            pos += 1                    # skip ')'
        else:
            node = Node(s[pos]); pos += 1
        while pos < len(s) and s[pos] in prec and prec[s[pos]] >= min_prec:
            op = s[pos]; pos += 1
            right = parse(prec[op] + 1)
            node = Node(op, node, right)
        return node

    return parse(0)`,
      steps: [
        {
          title: "parse(0): read 3",
          body:
            "`parse(min_prec)` consumes one operand, then keeps taking operators that bind at least as tightly as `min_prec`.\n\nAt the start `min_prec = 0`, so anything is allowed. `s[0] = '3'` is not `(`, so it becomes a leaf and `pos` moves to 1.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "parse", args: "min_prec = 0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "pos", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Peek '*': precedence 1 ≥ 0",
          body:
            "Before deciding anything, compare: `prec['*'] = 1` and `min_prec = 0`. Since `1 >= 0`, the while loop will run and `*` belongs to this call.\n\nThis comparison is the whole rule of the algorithm.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 1: "compare" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "min_prec", value: "0" },
                { name: "prec['*']", value: "1" },
                { name: "1 >= 0", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take '*', recurse with parse(2)",
          body:
            "`*` is consumed, and its right side is parsed with `min_prec = prec['*'] + 1 = 2`. Raising the bar means the right side grabs only operators that bind **strictly tighter** than `*`.\n\nA new frame is pushed for that call.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 1: "visited" },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 2", state: "active" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "*" },
                { name: "pos", value: "2" },
              ],
            },
          ],
        },
        {
          title: "parse(2): 4, then '-' (0) < 2 → return 4",
          body:
            "The new frame reads `4`, then peeks `-`: `prec['-'] = 0` is not `>= 2`, so the loop is skipped and the frame returns `4` immediately.\n\nThat is exactly the point of `min_prec`: `-` belongs to the outer `parse(0)` call, not here.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 2: "visited" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 2", state: "returning" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "prec['-']", value: "0" },
                { name: "0 >= 2", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Build '*': (3 * 4)",
          body:
            "Back in `parse(0)`, the right side returned 4, so the pending `*` becomes a node with children 3 and 4. `pos` is now 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "parse", args: "min_prec = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "node", value: "(3 * 4)", state: "new" }] },
          ],
        },
        {
          title: "'-' (0) ≥ 0 → consume, recurse parse(1)",
          body:
            "The loop checks again: `prec['-'] = 0 >= min_prec = 0` is true. Consume `-` and parse its right side with `min_prec = 1`.\n\nRecursing with a higher bar on equal precedence keeps `-` left-associative.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "visited" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 1", state: "active" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "op", value: "-" },
                { name: "prec['-']", value: "0" },
                { name: "min_prec", value: "0" },
              ],
            },
          ],
        },
        {
          title: "parse(1): read 2",
          body: "Inside the new frame `s[4] = '2'` becomes a leaf and `pos` moves to 5.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 1", state: "active" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "pos", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Peek '*': 1 ≥ 1 → recurse parse(2)",
          body:
            "`prec['*'] = 1` and `min_prec = 1`: still greater or equal, so `*` is consumed here and its right side is parsed with `min_prec = 2`.\n\nNow three frames are alive.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 5: "compare" },
              pointers: [{ name: "pos", index: 5 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 2", state: "active" },
                { name: "parse", args: "min_prec = 1", state: "waiting" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "min_prec", value: "1" },
                { name: "prec['*']", value: "1" },
                { name: "1 >= 1", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "parse(2): 5, end of string → return 5",
          body:
            "The innermost frame reads `5`. `pos` is now 7 = `len(s)`, so the while condition fails on `pos < len(s)` and the frame returns `5`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 6: "visited" },
              pointers: [{ name: "pos", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 2", state: "returning" },
                { name: "parse", args: "min_prec = 1", state: "waiting" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "5" }] },
          ],
        },
        {
          title: "Build '*': (2 * 5)",
          body: "In `parse(1)` the right side is 5, so the pending `*` becomes `(2 * 5)`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 1", state: "active" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "(2 * 5)", state: "new" }] },
          ],
        },
        {
          title: "parse(1) has no more operators → return",
          body:
            "After the loop iteration `pos` is at the end, so `parse(1)` returns `(2 * 5)` to its caller.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "min_prec = 1", state: "returning" },
                { name: "parse", args: "min_prec = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "(2 * 5)", state: "muted" }] },
          ],
        },
        {
          title: "Build '-' → root",
          body:
            "`parse(0)` now has left `(3 * 4)` and right `(2 * 5)` for the pending `-`. The root is returned and the whole string is consumed.\n\nEvery character is read once and each recursion is charged to an operator, so the total work is O(n).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "parse", args: "min_prec = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "root", value: "-", state: "found" }] },
            { kind: "answer", label: "return", value: "root '-'", sub: "in-order: 3 * 4 - 2 * 5" },
          ],
        },
      ],
    },
    {
      id: "shunting-yard",
      name: "Two stacks (shunting-yard)",
      tagline: "Operands wait on one stack, operators on the other - pop while the top binds at least as tightly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "compute(): right, left = pop(), pop(); push Node(pop op, left, right)",
        'prec = {"+": 0, "-": 0, "*": 1, "/": 1}',
        "operands, operators = [], []",
        "for ch in s:",
        "    if ch is a digit: operands.append(Node(ch))",
        '    elif ch == "(": operators.append(ch)',
        '    elif ch == ")":',
        '        while top != "(": compute()',
        '        operators.pop()            # drop "("',
        "    else:                          # ch is an operator",
        "        while top is an operator and prec[top] >= prec[ch]: compute()",
        "        operators.append(ch)",
        "while operators: compute()",
        "return operands[-1]",
      ],
      code: `def exp_tree(s):
    def compute(operands, operators):
        right, left = operands.pop(), operands.pop()
        operands.append(Node(operators.pop(), left, right))

    prec = {"+": 0, "-": 0, "*": 1, "/": 1}
    operands, operators, num = [], [], 0
    for i, ch in enumerate(s):
        if ch.isdigit():
            num = num * 10 + int(ch)
            if i == len(s) - 1 or not s[i + 1].isdigit():
                operands.append(Node(str(num))); num = 0
        elif ch == "(":
            operators.append(ch)
        elif ch == ")":
            while operators[-1] != "(":
                compute(operands, operators)
            operators.pop()
        else:
            while operators and operators[-1] in prec and prec[operators[-1]] >= prec[ch]:
                compute(operands, operators)
            operators.append(ch)
    while operators:
        compute(operands, operators)
    return operands[-1]`,
      steps: [
        {
          title: "One stack for operands, one for operators",
          body:
            "`operands` holds numbers and finished subtrees; `operators` holds pending operators (and `(`). The precedence table decides who waits: the higher number binds tighter.\n\nWhenever an operator must be applied, `compute` pops two operands and one operator and pushes the combined node back.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "stack", label: "operands", items: [] },
            { kind: "stack", label: "operators", items: [] },
            {
              kind: "hash",
              label: "prec",
              entries: [
                { key: "+", value: "0" },
                { key: "-", value: "0" },
                { key: "*", value: "1" },
                { key: "/", value: "1" },
              ],
            },
          ],
        },
        {
          title: "3 → operand stack",
          body: "A digit is an operand: wrap it in a node and push it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [] },
          ],
        },
        {
          title: "'*' → operator stack",
          body:
            "`*` is an operator. The operator stack is empty, so there is nothing to pop - push it and wait for its right operand.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3" }] },
            { kind: "stack", label: "operators", items: [{ value: "*", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "4 → operand stack",
          body:
            "Push 4. Now the top two operands are `3` and `4`, and the waiting `*` is ready to combine them.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "stack",
              label: "operands",
              items: [{ value: "3" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "operators", items: [{ value: "*" }], topLabel: "top" },
          ],
        },
        {
          title: "'-' arrives: compare with top '*'",
          body:
            "Before pushing `-`, check the top of the operator stack: `*` has precedence 1, `-` has 0. Since `1 >= 0`, `*` must be applied first - otherwise the tree would multiply after subtracting.\n\nThat is the whole precedence rule: pop while the top binds at least as tightly.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "3" }, { value: "4" }] },
            { kind: "stack", label: "operators", items: [{ value: "*", state: "compare" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "prec['*']", value: "1" },
                { name: "prec['-']", value: "0" },
                { name: "1 >= 0", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute '*': Node(*, 3, 4)",
          body:
            "`compute` pops `4` as the right child, `3` as the left child, and `*` as the operator - order matters, the first pop is the right child.\n\nThe combined subtree is pushed back.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "operands", items: [{ value: "(3 * 4)", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "operators", items: [] },
            {
              kind: "vars",
              items: [
                { name: "right", value: "4", state: "muted" },
                { name: "left", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push '-'",
          body: "The operator stack is empty again, so `-` goes on top. It will combine the two big subtrees later.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 3: "visited" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "(3 * 4)" }] },
            { kind: "stack", label: "operators", items: [{ value: "-", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "2 → operand stack",
          body: "Push the next operand.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "stack",
              label: "operands",
              items: [{ value: "(3 * 4)" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "operators", items: [{ value: "-" }] },
          ],
        },
        {
          title: "'*' arrives: 0 ≥ 1 is false → push",
          body:
            "Compare `*` (1) with the top `-` (0): `0 >= 1` is false, so nothing is popped. `*` is pushed and will bind `2` with the next number.\n\nThis is why the product on the right stays under the minus.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 5: "active" },
              pointers: [{ name: "ch", index: 5 }],
            },
            { kind: "stack", label: "operands", items: [{ value: "(3 * 4)" }, { value: "2" }] },
            {
              kind: "stack",
              label: "operators",
              items: [{ value: "-" }, { value: "*", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "prec['-']", value: "0" },
                { name: "prec['*']", value: "1" },
                { name: "0 >= 1", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "5 → operand stack",
          body: "Push 5 - the `*` now has both of its children on the operand stack.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["3", "*", "4", "-", "2", "*", "5"],
              states: { 6: "active" },
              pointers: [{ name: "ch", index: 6 }],
            },
            {
              kind: "stack",
              label: "operands",
              items: [{ value: "(3 * 4)" }, { value: "2" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "operators", items: [{ value: "-" }, { value: "*" }] },
          ],
        },
        {
          title: "End: pop '*' → (2 * 5)",
          body:
            "The string is done, so drain the operator stack. First `*`: pop 5 (right) and 2 (left) → `(2 * 5)`.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "stack",
              label: "operands",
              items: [{ value: "(3 * 4)" }, { value: "(2 * 5)", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "operators", items: [{ value: "-", state: "muted" }] },
            { kind: "vars", items: [{ name: "pushed", value: "(2 * 5)", state: "new" }] },
          ],
        },
        {
          title: "Pop '-' → root",
          body:
            "Last operator: pop `(2 * 5)` as right and `(3 * 4)` as left → root `-`. The operand stack holds exactly one tree, the answer.\n\nEach character is pushed and popped at most once: O(n) time, O(n) space.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            { kind: "stack", label: "operands (final)", items: [{ value: "- with (3 * 4) and (2 * 5)", state: "found" }] },
            { kind: "stack", label: "operators", items: [] },
            { kind: "answer", label: "return", value: "root '-'", sub: "(3 * 4) - (2 * 5)" },
          ],
        },
      ],
    },
  ],
};
