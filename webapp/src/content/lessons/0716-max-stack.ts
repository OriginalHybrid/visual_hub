import type { Lesson } from "../../lib/types";

export const maxStack: Lesson = {
  question: 716,
  statement:
    "Design a stack that also answers maximum queries: `push(x)`, `pop()`, `top()`, `peekMax()` (the largest value currently in the stack) and `popMax()` (remove and return the largest value - if several are equal, remove the one closest to the top).",
  example: {
    input:
      'ops = ["MaxStack","push","push","push","peekMax","pop","top","peekMax","pop","top"], args = [[],[5],[1],[5],[],[],[],[],[],[]]',
    output: "[null,null,null,null,5,5,1,5,1,5]",
    explanation:
      "The stack holds [5, 1, 5]. peekMax is 5, pop removes the top 5, top is 1, peekMax is still 5, then pop removes 1 and top is 5.",
  },
  tags: ["Stack", "Design", "Heap (Priority Queue)", "Ordered Set"],
  approaches: [
    {
      id: "list-scan",
      name: "List + scan",
      tagline: "The literal stack: a list. The max operations just walk it.",
      time: "push/pop/top O(1) · peekMax/popMax O(n)",
      space: "O(n)",
      pseudocode: [
        "items = []",
        "push(x): items.append(x)",
        "pop(): return items.pop()",
        "top(): return items[-1]",
        "peekMax(): return max(items)",
        "popMax():",
        "    m = max(items)",
        "    i = last index with items[i] == m",
        "    return items.pop(i)",
      ],
      code: `class MaxStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop()

    def top(self):
        return self.items[-1]

    def peekMax(self):
        return max(self.items)

    def popMax(self):
        m = max(self.items)
        i = len(self.items) - 1 - self.items[::-1].index(m)
        return self.items.pop(i)`,
      steps: [
        {
          title: "A stack is just a list",
          body:
            "The simplest possible design: `items` is a Python list. `push` appends, `pop` removes the last element, `top` reads it - all O(1).\n\nOnly the two max operations need work, and at first they have nothing to lean on.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "stack", label: "items", items: [], topLabel: "top" }],
        },
        {
          title: "push(5)",
          body: "Append 5. It is the only element, so it is both the top and the max.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "push(1)",
          body: "Append 1 on top. The stack is `[5, 1]`, bottom to top.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5" }, { value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "push(5)",
          body: "Append another 5. Now `[5, 1, 5]` - the maximum 5 appears twice.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "items",
              items: [{ value: "5" }, { value: "1" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "peekMax(): scan 5, 1, 5",
          body:
            "Nothing is stored about the maximum, so `max` visits every item: `max(5, 1) = 5`, then `max(5, 5) = 5`.\n\nThree reads for three elements - O(n) per call.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "items",
              items: [
                { value: "5", state: "compare" },
                { value: "1", state: "compare" },
                { value: "5", state: "compare" },
              ],
              topLabel: "scan",
            },
            { kind: "calc", left: "5", op: "max", right: "1", result: "5" },
            { kind: "calc", left: "5", op: "max", right: "5", result: "5" },
          ],
        },
        {
          title: "pop() removes the top 5",
          body: "The list pop returns and removes the last element: 5. The stack is `[5, 1]` again.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5" }, { value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "top() returns 1",
          body: "The last element is the top: `items[-1] = 1`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5" }, { value: "1", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "peekMax() rescans: max(5, 1) = 5",
          body:
            "Only two items now, but the full scan repeats: `max(5, 1) = 5`.\n\nEvery max query redoes work that a smarter structure could remember.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "items",
              items: [{ value: "5", state: "compare" }, { value: "1", state: "compare" }],
              topLabel: "scan",
            },
            { kind: "calc", left: "5", op: "max", right: "1", result: "5" },
          ],
        },
        {
          title: "pop() removes 1",
          body: "Pop the top: only `[5]` remains.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "top() returns 5",
          body: "`items[-1] = 5` - the only element left.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "popMax(): find m, then the top-most index",
          body:
            "First compute `m = max([5]) = 5`. Then locate the **top-most** occurrence: `items[::-1].index(5) = 0`, so `i = 1 - 1 - 0 = 0`.\n\nFinally `items.pop(0)` removes it - the stack is empty.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "stack", label: "items", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "m", value: "5" },
                { name: "items[::-1].index(m)", value: "0" },
                { name: "i", value: "1 − 1 − 0 = 0" },
              ],
            },
          ],
        },
        {
          title: "Correct, but every max is a full scan",
          body:
            "`peekMax` and `popMax` are O(n) because nothing about the maximum is remembered. A stack of a million elements would scan a million values per call.\n\nThe next designs cache the maximum instead.",
          pseudoLine: 5,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Where the time goes",
            text: "push/pop/top are already optimal - all the waste sits in max and popMax, which re-read the whole list.",
          },
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,5,5,1,5,1,5]",
              sub: "peekMax/popMax O(n) · everything else O(1)",
            },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "A second stack mirrors the running maximum, so peekMax is O(1); popMax rebuilds with a buffer.",
      time: "push/pop/top/peekMax O(1) · popMax O(n)",
      space: "O(n)",
      pseudocode: [
        "vals, maxs = [], []",
        "push(x):",
        "    vals.append(x)",
        "    maxs.append(max(x, maxs[-1]) if maxs else x)",
        "pop():",
        "    maxs.pop()",
        "    return vals.pop()",
        "top(): return vals[-1]",
        "peekMax(): return maxs[-1]",
        "popMax():",
        "    m = maxs[-1]",
        "    buffer = []",
        "    while vals[-1] != m: buffer.append(pop())",
        "    pop()",
        "    while buffer: push(buffer.pop())",
        "    return m",
      ],
      code: `class MaxStack:
    def __init__(self):
        self.vals, self.maxs = [], []

    def push(self, x):
        self.vals.append(x)
        self.maxs.append(max(x, self.maxs[-1]) if self.maxs else x)

    def pop(self):
        self.maxs.pop()
        return self.vals.pop()

    def top(self):
        return self.vals[-1]

    def peekMax(self):
        return self.maxs[-1]

    def popMax(self):
        m = self.maxs[-1]
        buffer = []
        while self.vals[-1] != m:
            buffer.append(self.pop())
        self.pop()
        while buffer:
            self.push(buffer.pop())
        return m`,
      steps: [
        {
          title: "Mirror the running maximum",
          body:
            "`maxs` has exactly one entry per element of `vals`, and `maxs[-1]` is always the maximum of everything currently in `vals`.\n\nThen `peekMax` is a single read - the scan moves to `push`, where it is one comparison.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "vals", items: [], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [], topLabel: "top" },
          ],
        },
        {
          title: "push(5): maxs is empty",
          body:
            "Append 5 to `vals`. The guard `if maxs` is False, so there is nothing to compare with - `maxs` gets 5 as well.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "maxs empty", value: "True" }] },
          ],
        },
        {
          title: "push(1): max(1, 5) = 5",
          body:
            "Compare before appending: `max(1, 5) = 5`. The new element 1 does not beat the current maximum, so `maxs` repeats 5.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "1", op: "max", right: "5", result: "5" },
          ],
        },
        {
          title: "push(5): max(5, 5) = 5",
          body: "`max(5, 5) = 5` - the maximum is unchanged, but the entry is needed to keep both stacks the same height.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "vals",
              items: [{ value: "5" }, { value: "1" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "maxs",
              items: [{ value: "5" }, { value: "5" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "5", op: "max", right: "5", result: "5" },
          ],
        },
        {
          title: "peekMax() → 5",
          body: "Just read `maxs[-1]`: 5. No scan, O(1).",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "1" }, { value: "5" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5" }, { value: "5", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "pop() removes 5 from both",
          body:
            "`vals.pop()` returns 5, and `maxs.pop()` drops the matching 5. Both stacks shrink together - that is what keeps the mirror exact.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "top() → 1",
          body: "`vals[-1] = 1`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "1", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: "peekMax() → 5",
          body: "`maxs[-1] = 5` - still the maximum of `[5, 1]`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "1" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "pop() removes 1",
          body: "Both tops disappear: `vals = [5]`, `maxs = [5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "top() → 5",
          body: "One element left: `vals[-1] = 5`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: "push(3): max(3, 5) = 5",
          body:
            "To see `popMax` do real work, continue with `push(3)`: `max(3, 5) = 5`, so `maxs` gets another 5. The maximum 5 now sits **below** the top 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "3", op: "max", right: "5", result: "5" },
          ],
        },
        {
          title: "popMax(): m = 5, buffer the 3",
          body:
            "`m = maxs[-1] = 5`, but `vals[-1] = 3 != 5`. So pop 3 into `buffer` - the maximum is buried one level deeper.\n\nNow `vals[-1] == 5` and the loop stops.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "5", state: "compare" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "5" }, { value: "5", state: "compare" }], topLabel: "top" },
            { kind: "stack", label: "buffer", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Remove 5, restore 3 → return 5",
          body:
            "`pop()` removes the 5 from both stacks, then the buffer is pushed back: 3 returns, and since `maxs` is now empty it simply stores 3. The method returns the removed maximum, 5.\n\nWorst case the maximum is at the bottom and every element is buffered: O(n).",
          pseudoLine: 16,
          codeLine: 27,
          note: {
            kind: "tip",
            title: "Why popMax stays O(n)",
            text: "The mirror tells you WHAT the maximum is, not WHERE it is - so you must dig for it and rebuild.",
          },
          visual: [
            { kind: "stack", label: "vals", items: [{ value: "3", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "maxs", items: [{ value: "3", state: "found" }], topLabel: "top" },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,5,5,1,5,1,5]",
              sub: "peekMax O(1) · popMax still O(n)",
            },
          ],
        },
      ],
    },
    {
      id: "heap-lazy",
      name: "Heap + lazy deletion",
      tagline: "A max-heap remembers the order, the stack remembers the top; stale heap entries are discarded only when they surface.",
      time: "push/popMax/peekMax O(log n) amortized · pop/top O(1) amortized",
      space: "O(n)",
      pseudocode: [
        "stack, vals, heap = [], {}, []        # ids bottom → top",
        "push(x):",
        "    i = next_id; next_id += 1",
        "    stack.append(i); vals[i] = x",
        "    heappush(heap, (-x, -i))",
        "pop():",
        "    skip ids at the top of stack that were removed",
        "    return vals.pop(stack.pop())",
        "top(): skip dead ids; return vals[stack[-1]]",
        "peekMax():",
        "    skip heap entries whose id was removed",
        "    return -heap[0][0]",
        "popMax():",
        "    skip dead entries; value, neg_id = heappop(heap)",
        "    del vals[-neg_id]; return -value",
      ],
      code: `import heapq

class MaxStack:
    def __init__(self):
        self.stack, self.vals, self.heap = [], {}, []
        self.next_id = 0

    def push(self, x):
        i = self.next_id
        self.next_id += 1
        self.stack.append(i)
        self.vals[i] = x
        heapq.heappush(self.heap, (-x, -i))

    def _prune(self):
        while self.heap and -self.heap[0][1] not in self.vals:
            heapq.heappop(self.heap)

    def pop(self):
        while self.stack[-1] not in self.vals:
            self.stack.pop()
        return self.vals.pop(self.stack.pop())

    def top(self):
        while self.stack[-1] not in self.vals:
            self.stack.pop()
        return self.vals[self.stack[-1]]

    def peekMax(self):
        self._prune()
        return -self.heap[0][0]

    def popMax(self):
        self._prune()
        value, neg_id = heapq.heappop(self.heap)
        del self.vals[-neg_id]
        return -value`,
      steps: [
        {
          title: "Ids instead of values",
          body:
            "The problem with the two stacks: equal values are indistinguishable, so a heap cannot say which 5 is still alive. Fix it with ids - every push gets a fresh increasing id, the stack stores ids, and `vals` maps id → value.\n\nThe heap stores `(-value, -id)`: smallest tuple = largest value, and among equal values the largest id (the top-most one) wins.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [], topLabel: "top" },
            { kind: "array", label: "heap", values: [], caption: "min-heap of (−value, −id)" },
            { kind: "hash", label: "vals", entries: [], emptyHint: "id → value" },
          ],
        },
        {
          title: "push(5): id 0",
          body:
            "`i = 0`, so `vals[0] = 5`, the stack stores id 0, and the heap gets `(-5, 0)`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0", state: "active" }], topLabel: "top" },
            { kind: "array", label: "heap", values: ["(-5, 0)"], states: { 0: "active" } },
            { kind: "hash", label: "vals", entries: [{ key: "id 0", value: "5", state: "new" }] },
          ],
        },
        {
          title: "push(1): id 1",
          body:
            "`vals[1] = 1` and the heap gets `(-1, -1)`. Since `-1 > -5`, the new tuple stays below `(-5, 0)` - the heap is a min-heap of negatives, so the maximum stays on top.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stack (ids)",
              items: [{ value: "5 · id 0" }, { value: "1 · id 1", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "heap", values: ["(-5, 0)", "(-1, -1)"], states: { 1: "active" } },
            {
              kind: "hash",
              label: "vals",
              entries: [
                { key: "id 0", value: "5" },
                { key: "id 1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "push(5): id 2, heap sifts",
          body:
            "A second 5 gets a **new** id 2. `heappush` compares `(-5, -2)` with its parent `(-5, 0)`: the tuples tie on value, but `-2 < 0`, so it sifts to the root.\n\nMeaning: the top-most 5 is the one `popMax` would remove.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stack (ids)",
              items: [{ value: "5 · id 0" }, { value: "1 · id 1" }, { value: "5 · id 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "heap", values: ["(-5, -2)", "(-1, -1)", "(-5, 0)"], states: { 0: "active", 2: "visited" } },
            {
              kind: "hash",
              label: "vals",
              entries: [
                { key: "id 0", value: "5" },
                { key: "id 1", value: "1" },
                { key: "id 2", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "peekMax(): heap top is alive",
          body:
            "Before trusting the heap, check its top: `-(-2) = 2` is still in `vals`, so no pruning. The answer is `-(-5) = 5`.\n\nIf the top had been removed earlier, the entry would be popped right now - that is the *lazy* part.",
          pseudoLine: 12,
          codeLine: 31,
          visual: [
            { kind: "array", label: "heap", values: ["(-5, -2)", "(-1, -1)", "(-5, 0)"], states: { 0: "found" } },
            { kind: "calc", left: "−5", op: "×", right: "−1", result: "5" },
          ],
        },
        {
          title: "pop(): remove id 2 → 5",
          body:
            "The stack top is id 2 → `vals[2] = 5`. Delete it from `vals` and return it.\n\nThe heap is **not touched** - it still holds `(-5, -2)`, now a stale entry.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0" }, { value: "1 · id 1", state: "active" }], topLabel: "top" },
            { kind: "array", label: "heap", values: ["(-5, -2)", "(-1, -1)", "(-5, 0)"], states: { 0: "out" } },
            {
              kind: "hash",
              label: "vals",
              entries: [
                { key: "id 0", value: "5" },
                { key: "id 1", value: "1" },
                { key: "id 2", value: "removed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "top(): skip the dead id",
          body:
            "`stack[-1]` is id 2 - not in `vals` anymore - so pop it from the stack. Now id 1 is on top: `vals[1] = 1`.\n\nThe stack is cleaned lazily, exactly when a dead id reaches its top.",
          pseudoLine: 9,
          codeLine: 26,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0" }, { value: "1 · id 1", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "skipped", value: "id 2", state: "muted" }, { name: "top", value: "1" }] },
          ],
        },
        {
          title: "peekMax(): prune the stale top",
          body:
            "Heap top is `(-5, -2)`, but id 2 is gone → `heappop`. The next entry `(-5, 0)` refers to the living id 0, so return 5.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "heap", values: ["(-5, 0)", "(-1, -1)"], states: { 0: "found", 1: "visited" } },
            { kind: "vars", items: [{ name: "pruned", value: "(-5, -2)", state: "muted" }, { name: "max", value: "5", state: "found" }] },
          ],
        },
        {
          title: "pop(): remove id 1 → 1",
          body: "Top id 1 is alive: delete `vals[1]` and return 1. Stack `[id 0]`, heap `[(-5, 0), (-1, -1)]` with another stale entry.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0", state: "active" }], topLabel: "top" },
            { kind: "array", label: "heap", values: ["(-5, 0)", "(-1, -1)"], states: { 1: "out" } },
            { kind: "hash", label: "vals", entries: [{ key: "id 0", value: "5" }] },
          ],
        },
        {
          title: "top(): id 0 → 5",
          body: "The remaining id is alive, so `vals[0] = 5`.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0", state: "found" }], topLabel: "top" },
            { kind: "hash", label: "vals", entries: [{ key: "id 0", value: "5", state: "found" }] },
          ],
        },
        {
          title: "popMax(): pop the heap top",
          body:
            "Prune is a no-op (`(-5, 0)` is alive), then `heappop` returns `(-5, 0)`: value 5, and id 0 is deleted from `vals`.\n\nThe stack still shows id 0 - stale - but the next `pop` or `top` will skip it.",
          pseudoLine: 15,
          codeLine: 36,
          visual: [
            { kind: "stack", label: "stack (ids)", items: [{ value: "5 · id 0", state: "out" }], topLabel: "stale" },
            { kind: "array", label: "heap", values: ["(-1, -1)"], states: { 0: "out" } },
            { kind: "hash", label: "vals", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "O(log n) everywhere it matters",
          body:
            "Every operation now costs O(log n) at most: heap operations are logarithmic, and each stale entry is removed at most once - so the lazy cleanups are amortized O(log n).\n\nThat is the standard optimal design for Max Stack in Python, where no balanced BST is built in.",
          pseudoLine: 12,
          codeLine: 31,
          note: {
            kind: "tip",
            title: "Lazy deletion in one sentence",
            text: "Remove from the authoritative structure (vals) immediately, and let the heap discover the removal later when the entry reaches its top.",
          },
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,5,5,1,5,1,5]",
              sub: "push/popMax/peekMax O(log n) · pop/top amortized O(1)",
            },
          ],
        },
      ],
    },
  ],
};
