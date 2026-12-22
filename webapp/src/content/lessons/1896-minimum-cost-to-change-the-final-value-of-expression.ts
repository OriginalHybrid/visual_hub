import type { Lesson } from "../../lib/types";

export const minCostToChangeFinalValue: Lesson = {
  question: 1896,
  statement:
    "You are given a valid boolean expression as a string `expression` made of `'1'`, `'0'`, `'&'`, `'|'`, `'('` and `')'`. In one operation you can turn `'1'` into `'0'`, `'0'` into `'1'`, `'&'` into `'|'`, or `'|'` into `'&'`. Return the minimum number of operations needed to change the final value of the expression. `&` and `|` have equal precedence: evaluate parentheses first, then left to right.",
  example: {
    input: 'expression = "1&(0|1)"',
    output: "1",
    explanation: "Change the | to &: 1&(0&1) = 1&0 = 0. Flipping the leading 1 also works: 0&(0|1) = 0.",
  },
  tags: ["String", "Stack", "Dynamic Programming"],
  approaches: [
    {
      id: "split-tree-dp",
      name: "Recursive tree DP",
      tagline: "Each subexpression reports the cost to make it 0 and the cost to make it 1.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "solve(expr) -> [cost0, cost1]:",
        "    split = last operator at depth 0 (left-to-right order)",
        "    if there is one at index i:",
        "        L = solve(expr[:i]); R = solve(expr[i+1:])",
        "        if expr[i] == '&': return [min(L0,R0), min(L1+R1, min(L1,R1)+1)]",
        "        else:              return [min(L0+R0, min(L0,R0)+1), min(L1,R1)]",
        "    if expr starts with '(': return solve(expr[1:-1])",
        "    return [0, 1] if expr == '0' else [1, 0]",
        "answer = max(solve(expression))",
      ],
      code: `def min_operations_to_flip(expression):
    def solve(expr):
        split, depth = -1, 0
        for i, c in enumerate(expr):
            depth += (c == '(') - (c == ')')
            if depth == 0 and c in '&|':
                split = i
        if split != -1:
            l0, l1 = solve(expr[:split])
            r0, r1 = solve(expr[split + 1:])
            if expr[split] == '&':
                return [min(l0, r0), min(l1 + r1, min(l1, r1) + 1)]
            return [min(l0 + r0, min(l0, r0) + 1), min(l1, r1)]
        if expr[0] == '(':
            return solve(expr[1:-1])
        return [1, 0] if expr[0] == '1' else [0, 1]
    return max(solve(expression))`,
      steps: [
        {
          title: "Find the root operator",
          body:
            "Scan left to right tracking depth: `(` adds one, `)` removes one. Because `&` and `|` have equal precedence and run left to right, the **last** operator at depth 0 is the root - the final operation applied.\n\nIn `1&(0|1)` that is the `&` at index 1; the `|` at index 4 is hidden inside parentheses.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
              caption: "& is at depth 0 · | is at depth 1",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "solve", args: '"1&(0|1)"', state: "active" }] },
          ],
        },
        {
          title: "Left leaf 1 → [1, 0]",
          body:
            "The left substring is just `1`. A leaf costs nothing to keep and 1 operation to change: `[cost0, cost1] = [1, 0]`.\n\nRead it as: making this half 0 needs one flip, making it 1 needs none.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "array", label: "left half", values: ["1"], chars: true, states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"1"', state: "active" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cost0", value: "1" }, { name: "cost1", value: "0" }] },
          ],
        },
        {
          title: "Strip the wrapping parentheses",
          body:
            "The right substring `(0|1)` has no operator at depth 0 - the whole thing is wrapped. Drop the outer pair and solve `0|1` instead.\n\nThe parentheses do not change the value, so they do not change the cost.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "right half",
              values: ["(", "0", "|", "1", ")"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "muted" },
              caption: 'outer pair dropped → solve("0|1")',
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"(0|1)"', state: "active" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: root is |",
          body: "In `0|1` the `|` at index 1 sits at depth 0, so it is the root. Recurse on `0` and on `1`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expr",
              values: ["0", "|", "1"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"0|1"', state: "active" },
                { name: "solve", args: '"(0|1)"', state: "waiting" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left leaf 0 → [0, 1]",
          body: "`0` is free to keep as 0 and costs one flip to become 1.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"0"', state: "active" },
                { name: "solve", args: '"0|1"', state: "waiting" },
                { name: "solve", args: '"(0|1)"', state: "waiting" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "expr", value: '"0"' }, { name: "cost0", value: "0" }, { name: "cost1", value: "1" }] },
          ],
        },
        {
          title: "Right leaf 1 → [1, 0]",
          body:
            "Mirror image: `1` costs nothing to stay 1 and one flip to become 0.\n\nNow both halves of `0|1` are solved: `L = [0, 1]` and `R = [1, 0]`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"1"', state: "active" },
                { name: "solve", args: '"0|1"', state: "waiting" },
                { name: "solve", args: '"(0|1)"', state: "waiting" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "L", value: "[0, 1]" }, { name: "R", value: "[1, 0]" }] },
          ],
        },
        {
          title: "Combine with |",
          body:
            "For OR, forcing 0 needs both sides 0: `L0 + R0 = 0 + 1 = 1` - or flip the `|` to `&` and force one side 0: `min(L0, R0) + 1 = 1`. Either way `cost0 = 1`. Forcing 1 needs only one true side: `min(L1, R1) = min(1, 0) = 0`.\n\nSo `0|1` returns `[1, 0]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0", op: "|", right: "1", result: "1", verdict: "match", verdictText: "value 1 · flipping it costs 1" },
            {
              kind: "vars",
              items: [
                { name: "cost0", value: "min(0+1, min(0,1)+1) = 1" },
                { name: "cost1", value: "min(1, 0) = 0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: '"0|1"', state: "returning" },
                { name: "solve", args: '"(0|1)"', state: "waiting" },
                { name: "solve", args: '"1&(0|1)"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Combine with &",
          body:
            "Back at the root: `L = [1, 0]` (the left `1`) and `R = [1, 0]` (the parenthesized part). For AND, forcing 0 needs only one false side: `min(L0, R0) = min(1, 1) = 1`. Forcing 1 needs both sides true (`L1 + R1 = 0`) - or flip `&` to `|` and one true side (`min(L1, R1) + 1 = 1`) - so `cost1 = min(0, 1) = 0`.\n\nThe whole expression returns `[1, 0]`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "&", right: "1", result: "1", verdict: "match", verdictText: "value 1 · flipping it costs 1" },
            {
              kind: "vars",
              items: [
                { name: "L", value: "[1, 0]" },
                { name: "R", value: "[1, 0]" },
                { name: "cost0", value: "min(1, 1) = 1" },
                { name: "cost1", value: "min(0+0, min(0,0)+1) = 0" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "solve", args: '"1&(0|1)"', state: "returning" }] },
          ],
        },
        {
          title: "max(1, 0) = 1",
          body:
            "The expression is currently 1, so `cost1 = 0` - the price of *not* changing is zero. The answer is the cost of the other value: `max(cost0, cost1) = 1`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "flip the leading 1, or change | to &" }],
        },
      ],
    },
    {
      id: "single-pass-stack",
      name: "Single pass with a stack",
      tagline: "One [cost0, cost1, operator] frame per open scope, folding each operand in as it arrives.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = [[0, 0, None]]     # [cost0, cost1, pending operator]",
        "for c in expression:",
        "    if c == '(': push a fresh [0, 0, None]",
        "    elif c in '01)':",
        "        if c == ')': pop the finished frame into A",
        "        else: A = [0, 1] if c == '0' else [1, 0]",
        "        fold A into the frame below using its operator",
        "    else: store c as the operator of the top frame",
        "return max(top frame costs)",
      ],
      code: `def min_operations_to_flip(expression):
    stack = [[0, 0, None]]          # [cost0, cost1, operator]
    for c in expression:
        if c == '(':
            stack.append([0, 0, None])
        elif c in '01)':
            if c == ')':
                a0, a1, _ = stack.pop()
            else:
                a0, a1 = (0, 1) if c == '0' else (1, 0)
            b0, b1, op = stack[-1]
            if op == '&':
                stack[-1] = [min(b0, a0), min(b1 + a1, min(b1, a1) + 1), None]
            elif op == '|':
                stack[-1] = [min(b0 + a0, min(b0, a0) + 1), min(b1, a1), None]
            else:
                stack[-1] = [a0, a1, None]
        else:
            stack[-1][2] = c
    return max(stack[0][:2])`,
      steps: [
        {
          title: "Read 1 → [1, 0]",
          body:
            "One frame per open scope; each frame is `[cost0, cost1, pending operator]`. The bottom frame starts as `[0, 0, None]`.\n\nReading `1` produces the leaf `A = [1, 0]`: one operation makes it 0, none keeps it 1. There is no operator yet, so the frame simply holds `A`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[1, 0] · op: –", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Store the & operator",
          body:
            "`&` is not an operand, so it is parked in the top frame and waits for the right operand. It can still be flipped later - the fold formulas decide whether that is worth it.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 1: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[1, 0] · op: &" }], topLabel: "top" },
          ],
        },
        {
          title: "Push a frame for (",
          body: "`(` starts a new scope: push a fresh `[0, 0, None]`. The waiting `&` stays below it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[1, 0] · op: &" }, { value: "[0, 0] · op: –", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Read 0 → [0, 1]",
          body: "`0` is free as 0 and costs one flip as 1. The new frame has no operator, so it simply holds `[0, 1]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[1, 0] · op: &" }, { value: "[0, 1] · op: –", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Store the | operator",
          body: "Same parking trick: `|` goes into the top frame until its right operand arrives.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 4: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[1, 0] · op: &" }, { value: "[0, 1] · op: |" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Read 1, fold with |",
          body:
            "`A = [1, 0]` arrives and the frame below is `B = [0, 1]` with op `|`. To force the OR to 0: make both sides 0 (`B0 + A0 = 1`) or flip `|` to `&` and make one side 0 (`min(B0, A0) + 1 = 1`) - so `cost0 = 1`. To force it to 1, one true side suffices: `cost1 = min(B1, A1) = min(1, 0) = 0`.\n\nThe frame becomes `[1, 0]`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 5: "active" },
            },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1", verdict: "match", verdictText: "value 1 · costs [1, 0]" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "[1, 0] · op: &" }, { value: "[1, 0] · op: –", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "B", value: "[0, 1]" }, { name: "A", value: "[1, 0]" }, { name: "result", value: "[1, 0]" }] },
          ],
        },
        {
          title: "Read ) → pop the frame",
          body: "The `)` closes the scope: pop `[1, 0]` into `A`. The `&` frame is on top again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "expression",
              values: ["1", "&", "(", "0", "|", "1", ")"],
              chars: true,
              states: { 6: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[1, 0] · op: &", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "A", value: "[1, 0]" }] },
          ],
        },
        {
          title: "Fold with &: [1, 0]",
          body:
            "Now `B = [1, 0]` with op `&` and `A = [1, 0]`. To force the AND to 0, one false side is enough: `cost0 = min(B0, A0) = 1`. To force it to 1 both sides must be true (`B1 + A1 = 0`) or flip `&` to `|` and make one side true (`min(B1, A1) + 1 = 1`) - so `cost1 = min(0, 1) = 0`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "&", right: "1", result: "1", verdict: "match", verdictText: "value 1 · costs [1, 0]" },
            { kind: "stack", label: "stack", items: [{ value: "[1, 0] · op: –", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "B", value: "[1, 0]" }, { name: "A", value: "[1, 0]" }, { name: "result", value: "[1, 0]" }] },
          ],
        },
        {
          title: "max(1, 0) = 1",
          body:
            "Every token was read once and the bottom frame holds `[1, 0]`. The expression is 1, so the answer is `max(1, 0) = 1` - linear time, one stack.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "O(n) time · O(depth) space" }],
        },
      ],
    },
  ],
};
