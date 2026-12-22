import type { Lesson } from "../../lib/types";

export const buildAnArrayWithStackOperations: Lesson = {
  question: 1441,
  statement:
    "You have an empty stack and two operations: `Push` adds the next integer from `1..n`, `Pop` removes the top. Given an array `target`, return the fewest operations that leave the stack equal to `target`.",
  example: {
    input: "target = [1, 3], n = 3",
    output: '["Push", "Push", "Pop", "Push"]',
    explanation: "Push 1; Push 2 then Pop it; Push 3 → the stack becomes [1, 3].",
  },
  tags: ["Array", "Stack", "Simulation"],
  approaches: [
    {
      id: "simulate-all",
      name: "Simulate every number",
      tagline: "Read numbers 1, 2, 3... in order, push each one, and pop it back if it is not in target.",
      time: "O(target[-1])",
      space: "O(len(target))",
      pseudocode: [
        "ops, stack = [], []",
        "wanted = set(target)",
        "for x in 1..target[-1]:",
        '    stack.append(x); ops.append("Push")',
        "    if x not in wanted:",
        '        stack.pop(); ops.append("Pop")',
        "return ops",
      ],
      code: `def build_array(target, n):
    ops, stack = [], []
    wanted = set(target)
    for x in range(1, target[-1] + 1):
        stack.append(x)
        ops.append("Push")
        if x not in wanted:
            stack.pop()
            ops.append("Pop")
    return ops`,
      steps: [
        {
          title: "Set up: wanted set",
          body:
            "The stack starts empty. `wanted = {1, 3}` marks which pushed numbers are allowed to stay.\n\nEvery number from `1` to `target[-1]` will be pushed once - the only decision is whether it survives. Nothing past the last wanted number is worth reading, so `n` is ignored.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              label: "inputs",
              items: [
                { name: "target", value: "[1, 3]" },
                { name: "n", value: "3" },
                { name: "wanted", value: "{1, 3}" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "x = 1: Push 1",
          body:
            "`x = 1` is appended to the stack and `\"Push\"` is recorded in `ops`. Nothing is compared yet - the pop decision comes on the next line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "array", label: "ops", values: ["Push"], states: { 0: "active" } },
          ],
        },
        {
          title: "1 is wanted → keep it",
          body:
            "`1 in wanted` is true, so the `if` body is skipped: no pop. 1 stays on the stack forever.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "1 in wanted", value: "yes → keep", state: "found" }],
            },
          ],
        },
        {
          title: "x = 2: Push 2",
          body:
            "The loop advances to `x = 2`. Push it like everything else - the stack now holds `[1, 2]` with 2 on top.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "ops", values: ["Push", "Push"], states: { 0: "muted", 1: "active" } },
          ],
        },
        {
          title: "2 is not wanted → Pop it",
          body:
            "`2 not in wanted`, so the top is removed immediately and `\"Pop\"` is recorded. The stack is back to `[1]`.\n\nThis push-then-pop pair is the price of skipping a number.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "out" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
          ],
        },
        {
          title: "x = 3: Push 3",
          body:
            "`x = 3` is in `wanted`, but we still push first. The stack becomes `[1, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "out", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
          ],
        },
        {
          title: "3 is wanted → keep; loop ends",
          body:
            "3 is in `wanted`, so it stays. `x` becomes 4 and the range `1..target[-1]` is exhausted - the stack equals `target`.\n\nThe set answered every keep-or-pop question, but it is extra memory. The next approach compares against `target` directly.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "numbers in order",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "out", 2: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "3", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "3 in wanted", value: "yes → keep", state: "found" }] },
          ],
        },
        {
          title: "Return ops",
          body:
            "`ops` is returned. Every number was pushed once and non-target numbers were popped once, and we never read past `target[-1]` - so the list is minimal.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["Push", "Push", "Pop", "Push"]',
              sub: "stack = [1, 3]",
            },
          ],
        },
      ],
    },
    {
      id: "pointer-simulation",
      name: "Pointer simulation",
      tagline: "Same simulation, but a pointer replaces the set - and it stops the moment target is built.",
      time: "O(len(target) + target[-1])",
      space: "O(len(target))",
      pseudocode: [
        "ops, stack = [], []",
        "i, x = 0, 1",
        "while i < len(target):",
        '    stack.append(x); ops.append("Push")',
        "    if x == target[i]:",
        "        i += 1",
        "    else:",
        '        stack.pop(); ops.append("Pop")',
        "    x += 1",
        "return ops",
      ],
      code: `def build_array(target, n):
    ops, stack = [], []
    i, x = 0, 1
    while i < len(target):
        stack.append(x)
        ops.append("Push")
        if x == target[i]:
            i += 1
        else:
            stack.pop()
            ops.append("Pop")
        x += 1
    return ops`,
      steps: [
        {
          title: "Set up: i and x",
          body:
            "`i` points at the next number we still owe the target; `x` is the next number we are allowed to push.\n\nNo set is needed: comparing `x` with `target[i]` answers the keep-or-pop question directly.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "x", value: "1" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "x = 1: Push",
          body: "Push `x` and record the operation. The stack now holds `[1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "array", label: "ops", values: ["Push"], states: { 0: "active" } },
          ],
        },
        {
          title: "1 == target[0] → i advances",
          body:
            "The top matches the number we owe, so `i` becomes 1: the first target value is settled. At the end of the loop body `x` becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "target[i]", value: "1" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "x = 2: Push",
          body: "Push 2 - now `x` must be checked against `target[1] = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "ops", values: ["Push", "Push"], states: { 0: "muted", 1: "active" } },
          ],
        },
        {
          title: "2 != 3 → Pop",
          body:
            "The top does not match the owed value, so pop it and record `\"Pop\"`. `x` becomes 3.\n\nNo set membership test, just one comparison.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
          ],
        },
        {
          title: "x = 3: Push and match",
          body:
            "Push 3: it equals `target[1]`, so `i` becomes 2 and the while condition `i < len(target)` turns false.\n\nThe loop ends right here - numbers 4..n are never touched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
          ],
        },
        {
          title: "Return ops",
          body:
            "`i == len(target)`, so the loop stops and `ops` is returned. `n` never appears in the code - the walk is driven entirely by `target`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["Push", "Push", "Pop", "Push"]',
              sub: "stack = [1, 3]",
            },
          ],
        },
      ],
    },
    {
      id: "jump-the-gaps",
      name: "Jump the gaps",
      tagline: "For each target value, emit Push/Pop pairs for the skipped numbers, then one Push.",
      time: "O(len(target) + target[-1])",
      space: "O(1) extra",
      pseudocode: [
        "ops, curr = [], 1",
        "for t in target:",
        "    while curr < t:",
        '        ops.append("Push")',
        '        ops.append("Pop")',
        "        curr += 1",
        '    ops.append("Push")',
        "    curr = t + 1",
        "return ops",
      ],
      code: `def build_array(target, n):
    ops, curr = [], 1
    for t in target:
        while curr < t:
            ops.append("Push")
            ops.append("Pop")
            curr += 1
        ops.append("Push")
        curr = t + 1
    return ops`,
      steps: [
        {
          title: "Set up: curr is the next number",
          body:
            "`curr` is the smallest number not yet accounted for. We walk `target` from left to right, so every `t` is larger than the previous one.\n\nNo stack object is needed at all - the operations are decided directly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "1" }] },
            { kind: "stack", label: "stack these ops build", items: [] },
          ],
        },
        {
          title: "t = 1: gap is 1 − 1 = 0",
          body:
            "The while condition is `curr < t`: `1 < 1` is false, so no numbers are skipped.\n\nGap `t - curr = 0` means every number below 1 is already handled.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "calc", label: "gap", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Push 1, curr becomes 2",
          body:
            "Append `\"Push\"` for the target value itself, then set `curr = t + 1 = 2`. The stack now holds `[1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "array", label: "ops", values: ["Push"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "t = 3: 2 < 3 → one gap",
          body:
            "Now `curr = 2` and `t = 3`, so `2 < 3` is true: the number 2 is missing from target and must be pushed then popped.\n\nExactly `t - curr` numbers will be skipped one at a time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              values: [1, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "calc", label: "gap", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "Push 2",
          body: "Emit `\"Push\"` for the unwanted number 2. The imagined stack becomes `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "ops", values: ["Push", "Push"], states: { 0: "muted", 1: "active" } },
          ],
        },
        {
          title: "Pop 2 and advance curr",
          body:
            "Emit `\"Pop\"` right away - 2 was never wanted. `curr` increments to 3, and the while condition `3 < 3` turns false.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }] },
          ],
        },
        {
          title: "Push 3, curr becomes 4",
          body:
            "The gap is closed, so push the target value itself. `curr = t + 1 = 4`, and the stack is exactly `[1, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "vars", items: [{ name: "curr", value: "4" }] },
          ],
        },
        {
          title: "Return ops",
          body:
            "`target` is exhausted, so the loop stops and `ops` is returned. Each target value costs one Push, and each skipped number costs a Push + Pop - the minimum possible.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ops",
              values: ["Push", "Push", "Pop", "Push"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["Push", "Push", "Pop", "Push"]',
              sub: "O(len(target) + target[-1]) · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
