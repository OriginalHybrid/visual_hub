import type { Lesson } from "../../lib/types";

export const designAStackWithIncrementOperation: Lesson = {
  question: 1381,
  statement:
    "Design a stack that supports `push`, `pop` and `increment(k, val)`. `push(x)` adds `x` on top unless the stack already holds `maxSize` elements. `pop()` removes and returns the top, or `-1` when the stack is empty. `increment(k, val)` adds `val` to the bottom `k` elements - or to every element when the stack has fewer than `k`.",
  example: {
    input:
      'ops = ["CustomStack","push","push","pop","push","push","push","increment","increment","pop","pop","pop","pop"], args = [[3],[1],[2],[],[2],[3],[4],[5,100],[2,100],[],[],[],[]]',
    output: "[null,null,null,2,null,null,null,null,null,103,202,201,-1]",
    explanation:
      "maxSize = 3. After increment(5, 100) and increment(2, 100) the stack is [201, 202, 103]; the pops return 103, 202, 201 and the last one returns -1.",
  },
  tags: ["Stack", "Design", "Array"],
  approaches: [
    {
      id: "increment-loop",
      name: "Increment in a loop",
      tagline: "A plain list: increment walks the bottom k cells and adds val to each one.",
      time: "O(1) push/pop, O(k) increment",
      space: "O(maxSize)",
      pseudocode: [
        "stk = []; max_size = maxSize",
        "push(x):",
        "    if len(stk) < max_size: stk.append(x)",
        "pop():",
        "    if stk is empty: return -1",
        "    return stk.pop()",
        "increment(k, val):",
        "    for i in range(min(k, len(stk))):",
        "        stk[i] += val",
      ],
      code: `class CustomStack:
    def __init__(self, maxSize):
        self.max_size = maxSize
        self.stk = []
    def push(self, x):
        if len(self.stk) < self.max_size:
            self.stk.append(x)
    def pop(self):
        if not self.stk:
            return -1
        return self.stk.pop()
    def increment(self, k, val):
        for i in range(min(k, len(self.stk))):
            self.stk[i] += val`,
      steps: [
        {
          title: "push(1), push(2)",
          body:
            "The stack is a plain Python list and `maxSize = 3` is the only limit to remember. Append 1, then 2 - the newest element is always on top.\n\nNothing is stored besides the values themselves.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "maxSize", value: "3" }, { name: "len(stk)", value: "2" }] },
          ],
        },
        {
          title: "pop() → 2",
          body:
            "The stack is not empty, so `stk.pop()` removes the top and returns it: 2. The stack is back to [1].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stk", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "push(2), push(3)",
          body:
            "Push 2 back, then 3. Now `len(stk) = 3` - the stack is exactly full, so the capacity check will start to matter.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [{ value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "maxSize", value: "3" }, { name: "len(stk)", value: "3" }] },
          ],
        },
        {
          title: "push(4) is ignored",
          body:
            "The guard runs first: `len(stk) < max_size` is `3 < 3`, which is False. So 4 never enters - the stack stays [1, 2, 3].\n\nThis is the only place `maxSize` is checked.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }],
              topLabel: "top · unchanged",
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
              verdictText: "full → 4 is dropped",
            },
          ],
        },
        {
          title: "increment(5, 100): how many cells?",
          body:
            "The loop must touch the bottom k elements, but only `len(stk)` exist: `min(5, 3) = 3`. Compute that bound first - it decides how far the loop runs.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }],
              topLabel: "top",
            },
            { kind: "calc", label: "cells to touch", left: "5", op: "min", right: "3", result: "3" },
          ],
        },
        {
          title: "Add 100 to the bottom 3",
          body:
            "The loop runs i = 0, 1, 2 and rewrites every cell: 1 + 100 = 101, 2 + 100 = 102, 3 + 100 = 103.\n\nThree writes for one call - the cost grows with k.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [
                { value: "101", state: "active" },
                { value: "102", state: "active" },
                { value: "103", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "i = 0, 1, 2",
              left: "1",
              op: "+",
              right: "100",
              result: "101",
              verdictText: "then 2 → 102 and 3 → 103",
            },
          ],
        },
        {
          title: "increment(2, 100): min = 2",
          body:
            "This time only the bottom two cells should change: `min(2, 3) = 2`, so the loop will run for i = 0 and i = 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [{ value: "101" }, { value: "102" }, { value: "103" }],
              topLabel: "top",
            },
            { kind: "calc", label: "cells to touch", left: "2", op: "min", right: "3", result: "2" },
          ],
        },
        {
          title: "Add 100 to the bottom 2",
          body:
            "i = 0: 101 + 100 = 201. i = 1: 102 + 100 = 202. The top, 103, is untouched because k = 2 never reaches it.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stk",
              items: [
                { value: "201", state: "active" },
                { value: "202", state: "active" },
                { value: "103" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "102",
              op: "+",
              right: "100",
              result: "202",
              verdictText: "103 stays - k only covers 2 cells",
            },
          ],
        },
        {
          title: "Three pops: 103, 202, 201",
          body:
            "Each `pop` is a single `stk.pop()` - the increments were already baked into the stored values. Then the stack is empty.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stk", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "returned", value: "103, 202, 201", state: "found" }] },
          ],
        },
        {
          title: "pop() on empty → -1",
          body:
            "With nothing left, the guard `if not self.stk` returns -1. The whole operation sequence produced the expected output.\n\nEvery increment paid O(k) - a hundred increments on a big stack would repeat the same cells over and over.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stk", items: [], topLabel: "top" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,2,null,null,null,null,null,103,202,201,-1]",
              sub: "correct - but increment is O(k)",
            },
          ],
        },
      ],
    },
    {
      id: "lazy-increment",
      name: "Lazy increment",
      tagline: "Each entry carries a pending bonus: increment touches one entry, and pop passes the bonus down.",
      time: "O(1) for every operation",
      space: "O(maxSize)",
      pseudocode: [
        "stk = []                      # entries [value, pending]",
        "push(x):",
        "    if len(stk) < max_size: stk.append([x, 0])",
        "pop():",
        "    if stk is empty: return -1",
        "    x, inc = stk.pop()",
        "    if stk: stk[-1].pending += inc",
        "    return x + inc",
        "increment(k, val):",
        "    i = min(len(stk), k) - 1",
        "    if i >= 0: stk[i].pending += val",
      ],
      code: `class CustomStack:
    def __init__(self, maxSize):
        self.max_size = maxSize
        self.stk = []              # entries: [value, pending increment]
    def push(self, x):
        if len(self.stk) < self.max_size:
            self.stk.append([x, 0])
    def pop(self):
        if not self.stk:
            return -1
        x, inc = self.stk.pop()
        if self.stk:
            self.stk[-1][1] += inc  # hand the bonus down
        return x + inc
    def increment(self, k, val):
        i = min(len(self.stk), k) - 1
        if i >= 0:
            self.stk[i][1] += val   # one write covers k cells`,
      steps: [
        {
          title: "Every entry carries a bonus",
          body:
            "Instead of storing a bare number, store `[value, pending]`. `pending` is the increment this element still owes to everything below it.\n\nNow `increment` can write to a single entry and `pop` settles the debt on the way out.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stk  [value · pending]", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "entry", value: "[value, pending]" }, { name: "maxSize", value: "3" }] },
          ],
        },
        {
          title: "push(1), push(2)",
          body:
            "New entries always start with a zero bonus: [1, 0] and [2, 0]. The stack is not full yet, so both are appended.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [{ value: "1 · +0" }, { value: "2 · +0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop() → 2",
          body:
            "Pop the top pair: x = 2, inc = 0. The new top [1, 0] receives 0 (no change), and the return value is `x + inc = 2 + 0 = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stk  [value · pending]", items: [{ value: "1 · +0" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "returned" },
          ],
        },
        {
          title: "push(2), push(3)",
          body: "Push 2 and 3 back: [1, 0], [2, 0], [3, 0]. The stack is full again.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [{ value: "1 · +0" }, { value: "2 · +0" }, { value: "3 · +0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "push(4) is ignored",
          body: "Same capacity guard as before: `3 < 3` is False, so [4, 0] is never created.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [{ value: "1 · +0" }, { value: "2 · +0" }, { value: "3 · +0" }],
              topLabel: "top · unchanged",
            },
            { kind: "calc", left: "3", op: "<", right: "3", result: "False", verdictText: "full → 4 is dropped" },
          ],
        },
        {
          title: "increment(5, 100): i = 2",
          body:
            "Find the last entry that must receive the 100: `min(len, k) - 1 = min(3, 5) - 1 = 2`.\n\nOne index is enough - everything below it will be paid when this entry pops.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [{ value: "1 · +0" }, { value: "2 · +0" }, { value: "3 · +0" }],
              topLabel: "top",
            },
            { kind: "calc", label: "i = min(len, k) − 1", left: "min(3, 5)", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "stk[2].pending += 100",
          body:
            "Only the top entry changes: [3, 0] → [3, 100]. The other two are untouched, yet all three will be paid 100 when the time comes.\n\nThat is one write instead of three.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [
                { value: "1 · +0" },
                { value: "2 · +0" },
                { value: "3 · +100", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "increment(2, 100): i = 1",
          body: "Now the 100 must reach the bottom two: `min(3, 2) - 1 = 1`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [
                { value: "1 · +0" },
                { value: "2 · +0" },
                { value: "3 · +100" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "i = min(len, k) − 1", left: "min(3, 2)", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "stk[1].pending += 100",
          body:
            "Entry 1 becomes [2, 100]. Read it as: “when 2 leaves, everything still below it gets an extra 100”.\n\nThe stack is now [1, +0], [2, +100], [3, +100].",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [
                { value: "1 · +0" },
                { value: "2 · +100", state: "active" },
                { value: "3 · +100" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "pop() → 103",
          body:
            "Pop [3, 100]: x = 3, inc = 100. Before returning, hand the 100 down - the new top [2, 100] becomes [2, 200]. Return `3 + 100 = 103`.\n\nOne increment just paid three elements, and the hand-down costs a single write per pop.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "stk  [value · pending]",
              items: [{ value: "1 · +0" }, { value: "2 · +200", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "100",
              result: "103",
              verdictText: "returned · 100 handed to 2",
            },
          ],
        },
        {
          title: "pop() → 202",
          body:
            "Top pair [2, 200]: return `2 + 200 = 202` and pass 200 to [1, 0], making it [1, 200].\n\nThe second 100 from increment(2, 100) lands here.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stk  [value · pending]", items: [{ value: "1 · +200", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "2", op: "+", right: "200", result: "202", verdictText: "returned · 200 handed to 1" },
          ],
        },
        {
          title: "pop() → 201, then -1",
          body:
            "Last pair [1, 200]: return `1 + 200 = 201`. The stack is empty, so the next pop hits the guard and returns -1.\n\nSame output as the loop version, but every operation is O(1).",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stk  [value · pending]", items: [], topLabel: "top" },
            { kind: "calc", left: "1", op: "+", right: "200", result: "201", verdictText: "returned · next pop is -1" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,2,null,null,null,null,null,103,202,201,-1]",
              sub: "O(1) per operation",
            },
          ],
        },
      ],
    },
  ],
};
