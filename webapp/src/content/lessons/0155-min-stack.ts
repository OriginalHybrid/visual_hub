import type { Lesson } from "../../lib/types";

export const minStack: Lesson = {
  question: 155,
  statement:
    "Design a stack that supports `push`, `pop`, `top` and retrieving the minimum element - each operation in O(1) time. Implement the `MinStack` class.",
  example: {
    input: 'ops = ["MinStack","push","push","push","getMin","pop","top","getMin"], args = [[],[-2],[0],[-3],[],[],[],[]]',
    output: "[null,null,null,null,-3,null,0,-2]",
    explanation: "push -2, 0, -3: getMin sees -3. pop removes -3, top is 0, and getMin is now -2.",
  },
  tags: ["Stack", "Design"],
  approaches: [
    {
      id: "scan-for-min",
      name: "Scan for the minimum",
      tagline: "A plain list: push, pop and top are trivial - getMin walks the whole stack.",
      time: "O(1) push/pop/top, O(n) getMin",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "push(x): stack.append(x)",
        "pop(): stack.pop()",
        "top(): return stack[-1]",
        "getMin(): return min(stack)",
      ],
      code: `class MinStack:
    def __init__(self):
        self.stack = []
    def push(self, x):
        self.stack.append(x)
    def pop(self):
        self.stack.pop()
    def top(self):
        return self.stack[-1]
    def getMin(self):
        return min(self.stack)`,
      steps: [
        {
          title: "One list is the whole stack",
          body:
            "Start with the most literal design: the stack is a Python list. `push` appends, `pop` removes the last element, `top` reads it.\n\nOnly `getMin` needs real work - it scans everything.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(-2)",
          body: "Append -2. With an empty list, it is also the only candidate for the minimum.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "push(0)",
          body: "Append 0 on top. The stack grows bottom-to-top: `[-2, 0]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2" }, { value: "0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "push(-3)",
          body: "Append -3 - the new top and the smallest value so far.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2" }, { value: "0" }, { value: "-3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "getMin() scans all three",
          body:
            "No minimum is stored anywhere, so `min` must look at every item: `min(-2, 0) = -2`, then `min(-2, -3) = -3`.\n\nThat is O(n) per call - the reason this version fails the interview.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "-2", state: "compare" },
                { value: "0", state: "compare" },
                { value: "-3", state: "compare" },
              ],
              topLabel: "scan every item",
            },
            { kind: "calc", left: "-2", op: "min", right: "0", result: "-2" },
            { kind: "calc", left: "-2", op: "min", right: "-3", result: "-3" },
          ],
        },
        {
          title: "pop() removes -3",
          body: "Pop the top: the stack is `[-2, 0]` again. The minimum information is gone with it - nothing remembered it.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2" }, { value: "0", state: "active" }],
              topLabel: "top after pop",
            },
          ],
        },
        {
          title: "top() returns 0",
          body: "The last element is the top: `stack[-1] = 0`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2" }, { value: "0", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "getMin() rescans: -2",
          body:
            "Only two items left, so the scan is shorter - but it is still O(n): `min(-2, 0) = -2`.\n\nEvery getMin repeats work that could have been done once, at push time.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "-2", state: "compare" },
                { value: "0", state: "compare" },
              ],
              topLabel: "scan every item",
            },
            { kind: "calc", left: "-2", op: "min", right: "0", result: "-2" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,-3,null,0,-2]",
              sub: "getMin returns -3, then -2",
            },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "Keep a second stack of running minimums - one entry per new low - so getMin is just its top.",
      time: "O(1) for every operation",
      space: "O(n)",
      pseudocode: [
        "stack, mins = [], []",
        "push(x):",
        "    stack.append(x)",
        "    if not mins or x <= mins[-1]:",
        "        mins.append(x)",
        "pop():",
        "    x = stack.pop()",
        "    if x == mins[-1]:",
        "        mins.pop()",
        "top(): return stack[-1]",
        "getMin(): return mins[-1]",
      ],
      code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.mins = []
    def push(self, x):
        self.stack.append(x)
        if not self.mins or x <= self.mins[-1]:
            self.mins.append(x)
    def pop(self):
        x = self.stack.pop()
        if x == self.mins[-1]:
            self.mins.pop()
    def top(self):
        return self.stack[-1]
    def getMin(self):
        return self.mins[-1]`,
      steps: [
        {
          title: "Values stack + minimum stack",
          body:
            "`stack` holds the values exactly like before. `mins` holds the running minimum: its top is always the minimum of everything in `stack`.\n\nEvery operation becomes O(1) - the scanning moves to push/pop, where it is a single comparison.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "stack", label: "mins", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(-2): mins is empty",
          body:
            "Append -2 to `stack`. Then the guard `not mins` is True, so -2 also goes onto `mins`.\n\nInvariant: `mins[-1]` is the minimum of `stack`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "not mins", value: "True" }] },
          ],
        },
        {
          title: "push(0): 0 <= -2? No",
          body:
            "`stack` gets 0. Compare with the current minimum: `0 <= -2` is False, so 0 is not a new low and `mins` is untouched.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2" }, { value: "0", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2" }], topLabel: "top" },
            { kind: "calc", left: "0", op: "<=", right: "-2", result: "False" },
          ],
        },
        {
          title: "push(-3): -3 <= -2 → mins grows",
          body:
            "Compare first: `-3 <= -2` is True. It is a new minimum, so push it onto `mins` as well: `[-2, -3]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "-2" }, { value: "0" }, { value: "-3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "mins",
              items: [{ value: "-2" }, { value: "-3", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "-3", op: "<=", right: "-2", result: "True" },
          ],
        },
        {
          title: "getMin() → -3",
          body: "Just read the top of `mins`: -3. No scan needed.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2" }, { value: "0" }, { value: "-3" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2" }, { value: "-3", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "pop() removes -3 from both",
          body:
            "Pop `stack` first: `x = -3`. Then compare `x == mins[-1]`: `-3 == -3` is True, so the same value leaves `mins` too.\n\nThis is what keeps the invariant - the second stack never drifts out of sync.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2" }, { value: "0", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2", state: "found" }], topLabel: "top" },
            { kind: "calc", left: "-3", op: "==", right: "-3", result: "True" },
          ],
        },
        {
          title: "top() → 0",
          body: "Read the top of the values stack: `stack[-1] = 0`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2" }, { value: "0", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2" }], topLabel: "top" },
          ],
        },
        {
          title: "getMin() → -2",
          body:
            "The top of `mins` is -2 - the minimum of `[-2, 0]`, correct again.\n\nEvery operation does a constant amount of work; only the extra stack costs O(n) space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "-2" }, { value: "0" }], topLabel: "top" },
            { kind: "stack", label: "mins", items: [{ value: "-2", state: "found" }], topLabel: "top" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,-3,null,0,-2]",
              sub: "getMin returns -3, then -2",
            },
          ],
        },
      ],
    },
    {
      id: "min-with-value",
      name: "Store (min, value) pairs",
      tagline: "One stack of pairs: each entry remembers the minimum at the time it was pushed, so popping restores it for free.",
      time: "O(1) for every operation",
      space: "O(n)",
      pseudocode: [
        "stack = []                      # entries: (min so far, value)",
        "push(x):",
        "    m = min(x, stack[-1].min) if stack else x",
        "    stack.append((m, x))",
        "pop():",
        "    stack.pop()",
        "top(): return stack[-1].value",
        "getMin(): return stack[-1].min",
      ],
      code: `class MinStack:
    def __init__(self):
        self.stack = []                 # (min so far, value)
    def push(self, x):
        m = min(x, self.stack[-1][0]) if self.stack else x
        self.stack.append((m, x))
    def pop(self):
        self.stack.pop()
    def top(self):
        return self.stack[-1][1]
    def getMin(self):
        return self.stack[-1][0]`,
      steps: [
        {
          title: "Each entry carries its own minimum",
          body:
            "Instead of a second stack, store a pair `(min so far, value)` with every element. The minimum at the moment of insertion travels with the element.\n\nWhen that pair is popped, the previous pair's minimum is exposed again - no bookkeeping needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack  (min, value)", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(-2): stack empty",
          body:
            "With no elements there is nothing to compare against, so `m = x = -2`. Push `(-2, -2)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [{ value: "-2 · min -2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "m", value: "-2" }] },
          ],
        },
        {
          title: "push(0): min(0, -2) = -2",
          body:
            "Compare with the current top's minimum: `min(0, -2) = -2`. The pair `(-2, 0)` records that 0 did not lower the minimum.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [{ value: "-2 · min -2" }, { value: "0 · min -2", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", label: "m", left: "0", op: "min", right: "-2", result: "-2" },
          ],
        },
        {
          title: "push(-3): min(-3, -2) = -3",
          body: "A new low: `min(-3, -2) = -3`, so the pair is `(-3, -3)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [
                { value: "-2 · min -2" },
                { value: "0 · min -2" },
                { value: "-3 · min -3", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "m", left: "-3", op: "min", right: "-2", result: "-3" },
          ],
        },
        {
          title: "getMin() → -3",
          body: "The top pair's first field is the minimum: -3. Constant time.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [
                { value: "-2 · min -2" },
                { value: "0 · min -2" },
                { value: "-3 · min -3", state: "found" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop() → (-2, 0) is exposed",
          body:
            "Popping the top pair `(-3, -3)` automatically restores the previous state: the new top is `(-2, 0)`. The minimum -2 comes back with it - nothing to recompute.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [{ value: "-2 · min -2" }, { value: "0 · min -2", state: "active" }],
              topLabel: "top after pop",
            },
          ],
        },
        {
          title: "top() → 0",
          body: "The second field is the actual value: `stack[-1][1] = 0`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [{ value: "-2 · min -2" }, { value: "0 · min -2", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "getMin() → -2",
          body:
            "The top pair's first field: -2. One stack, one pair per element, every operation O(1) - the clean optimal design.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack  (min, value)",
              items: [{ value: "-2 · min -2" }, { value: "0 · min -2" }],
              topLabel: "top",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,-3,null,0,-2]",
              sub: "getMin returns -3, then -2",
            },
          ],
        },
      ],
    },
  ],
};
