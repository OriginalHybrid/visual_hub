import type { Lesson } from "../../lib/types";

export const dinnerPlates: Lesson = {
  question: 1172,
  statement:
    "Design a structure that models an infinite row of dinner plate stacks, each holding at most `capacity` plates. `push(val)` puts a plate on the **leftmost** stack with room, `pop()` takes from the **rightmost** non-empty stack, and `popAtStack(index)` takes from one specific stack - both pop operations return `-1` when there is nothing to take.",
  example: {
    input:
      'ops = ["DinnerPlates","push","push","push","push","push","popAtStack","push","push","popAtStack","popAtStack","pop","pop","pop","pop","pop"], args = [[2],[1],[2],[3],[4],[5],[0],[20],[21],[0],[2],[],[],[],[],[]]',
    output: "[null,null,null,null,null,null,2,null,null,20,21,5,4,3,1,-1]",
    explanation:
      'capacity = 2. The five pushes build [[1,2],[3,4],[5]], popAtStack(0) returns 2, and the remaining calls drain the stacks from the right: 20, 21, 5, 4, 3, 1, then -1.',
  },
  tags: ["Stack", "Design", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "list-of-stacks",
      name: "List of stacks",
      tagline: "Keep every stack in a list and scan it: left for push, right for pop.",
      time: "O(n) push · O(1) amortized pop · O(1) popAtStack",
      space: "O(n · capacity)",
      pseudocode: [
        "stacks = []",
        "push(val):",
        "    i = 0",
        "    while i < len(stacks) and stacks[i] is full: i += 1",
        "    if i == len(stacks): stacks.append([])",
        "    stacks[i].append(val)",
        "pop():",
        "    drop empty stacks on the right",
        "    if no stacks: return -1",
        "    return stacks[-1].pop()",
        "popAtStack(index):",
        "    if index out of range or stack empty: return -1",
        "    return stacks[index].pop()",
      ],
      code: `class DinnerPlates:
    def __init__(self, capacity):
        self.c = capacity
        self.stacks = []
    def push(self, val):
        i = 0
        while i < len(self.stacks) and len(self.stacks[i]) == self.c:
            i += 1
        if i == len(self.stacks):
            self.stacks.append([])
        self.stacks[i].append(val)
    def pop(self):
        while self.stacks and not self.stacks[-1]:
            self.stacks.pop()
        return self.stacks[-1].pop() if self.stacks else -1
    def popAtStack(self, index):
        if index >= len(self.stacks) or not self.stacks[index]:
            return -1
        return self.stacks[index].pop()`,
      steps: [
        {
          title: "Set up: capacity 2",
          body:
            "`stacks` is a list of Python lists, one per stack, and `capacity` is the most plates a stack may hold. Stacks are only ever appended or trimmed at the right end.\n\n`push` must find the **leftmost** stack with room; `pop` takes from the **rightmost** non-empty stack.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "2" },
                { name: "stacks", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "push 1, push 2 → stack 0 full",
          body:
            "push 1: `i = 0` and `len(stacks) = 0`, so the scan stops immediately; `i == len(stacks)` → create stack 0. push 2: stack 0 holds 1 plate < 2, so it has room at `i = 0`.\n\nStack 0 is now `[1, 2]` - exactly at capacity.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2]],
              states: { "0,0": "visited", "0,1": "active" },
              caption: "one row per stack · left = bottom plate · blank = free slot",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "push 3: stack 0 is full → new stack",
          body:
            "`i = 0`: `len(stacks[0]) = 2 == capacity`, so `i` moves to 1. There is no stack 1 (`i == len(stacks)`), so one is appended and 3 goes in.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2], [3, ""]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active" },
            },
            { kind: "vars", items: [{ name: "i", value: "0 → 1" }] },
          ],
        },
        {
          title: "push 4, push 5",
          body:
            "4: the scan stops at stack 1 (1 plate < 2) → `[3, 4]`. 5: stacks 0 and 1 are full and stack 2 does not exist → create it.\n\nThe shape is `[[1,2],[3,4],[5]]` - every plate lands on the leftmost stack with room.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2], [3, 4], [5, ""]],
              states: { "2,0": "active" },
            },
          ],
        },
        {
          title: "popAtStack(0): stack 0 = [1, 2] → 2",
          body:
            "The guard is checked first: `index = 0 < len(stacks) = 3` and stack 0 is not empty. So the top plate, 2, is returned and stack 0 becomes `[1]`.\n\nNo heap, no bookkeeping - the index is used directly.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, ""]],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "0" },
                { name: "returned", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "push 20, push 21",
          body:
            "push 20 scans from the left: stack 0 is `[1]` → room → `[1, 20]`. push 21: stacks 0 and 1 are full, stack 2 = `[5]` has room → `[5, 21]`.\n\nEvery push starts the scan at index 0, even when the free space is on the right.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 20], [3, 4], [5, 21]],
              states: { "0,1": "active", "2,1": "active" },
            },
          ],
        },
        {
          title: "popAtStack(0): stack 0 = [1, 20] → 20",
          body: "Index 0 is valid and non-empty, so the top plate 20 comes off. Stack 0 is back to `[1]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, 21]],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "returned", value: "20", state: "found" }] },
          ],
        },
        {
          title: "popAtStack(2): stack 2 = [5, 21] → 21",
          body: "Same guard, index 2: stack 2 is not empty → return 21, leaving `[5]`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, ""]],
              states: { "2,0": "active" },
            },
            { kind: "vars", items: [{ name: "returned", value: "21", state: "found" }] },
          ],
        },
        {
          title: "pop(): rightmost stack → 5",
          body:
            "`pop` works on the right end: stack 2 = `[5]` is not empty → return 5. The stack is now empty but still exists - it is only removed by the next call.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], ["", ""]],
              states: { "1,1": "active" },
              caption: "stack 2 exists but holds no plates",
            },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }] },
          ],
        },
        {
          title: "pop(): drop stack 2, return 4",
          body:
            "The while loop removes empty stacks on the right first, so stack 2 disappears. Now stack 1 = `[3, 4]` → return 4.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4]],
              states: { "1,1": "active" },
            },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "pop(): 3",
          body:
            "Stack 1 = `[3]` → 3. Stack 1 is now empty but stays in the list until the next pop trims it.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], ["", ""]],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "pop(): 1, then −1",
          body:
            "The next call trims stack 1 and returns 1 from stack 0; the call after that finds nothing and returns -1. Full output: 2, 20, 21, 5, 4, 3, 1, -1 (the constructor and pushes return null).",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "The weakness",
            text: "push rescans from 0 every time. With many stacks that are full except one far to the right, each push walks them all - O(n) per push.",
          },
          visual: [
            { kind: "matrix", label: "stacks", rows: [] },
            { kind: "answer", label: "return", value: "2, 20, 21, 5, 4, 3, 1, -1", sub: "then -1 forever" },
          ],
        },
      ],
    },
    {
      id: "heap-of-open-stacks",
      name: "Heap of open stacks",
      tagline: "Remember which stack indexes have room in a min-heap, so push jumps straight to the leftmost one.",
      time: "O(log n) push / popAtStack · O(1) amortized pop",
      space: "O(n · capacity)",
      pseudocode: [
        "stacks, open = [], []            # open: min-heap of indices with room",
        "push(val):",
        "    if open: i = heappop(open)",
        "    if i < len(stacks): stacks[i].append(val); return",
        "    open = []                    # leftovers were stale",
        "    if no stacks or last stack is full: stacks.append([])",
        "    stacks[-1].append(val)",
        "pop():",
        "    while last stack is empty: drop it",
        "    if no stacks: return -1",
        "    return stacks[-1].pop()",
        "popAtStack(index):",
        "    if index out of range or stack empty: return -1",
        "    heappush(open, index)",
        "    return stacks[index].pop()",
      ],
      code: `class DinnerPlates:
    def __init__(self, capacity):
        self.c, self.stacks, self.open = capacity, [], []
    def push(self, val):
        if self.open:
            i = heapq.heappop(self.open)
            if i < len(self.stacks):
                self.stacks[i].append(val)
                return
            self.open = []
        if not self.stacks or len(self.stacks[-1]) == self.c:
            self.stacks.append([])
        self.stacks[-1].append(val)
    def pop(self):
        while self.stacks and not self.stacks[-1]:
            self.stacks.pop()
        return self.stacks[-1].pop() if self.stacks else -1
    def popAtStack(self, index):
        if index >= len(self.stacks) or not self.stacks[index]:
            return -1
        heapq.heappush(self.open, index)
        return self.stacks[index].pop()`,
      steps: [
        {
          title: "Set up: stacks + a min-heap",
          body:
            "`open` is a **min-heap of stack indexes that have room**. push then asks the heap for the smallest index instead of scanning. `popAtStack` is what fills the heap: after it removes a plate, that stack has room again.\n\nBoth structures start empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "2" },
                { name: "stacks", value: "[]" },
              ],
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "empty heap" },
          ],
        },
        {
          title: "push 1, push 2 → stack 0 full",
          body:
            "push 1: `open` is empty and `stacks` is empty → create stack 0. push 2: `open` is still empty, the last stack `[1]` is not full → append.\n\nNo index is remembered yet: the heap only tracks stacks that were explicitly freed.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2]],
              states: { "0,1": "active" },
              caption: "one row per stack · left = bottom plate · blank = free slot",
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "empty heap" },
          ],
        },
        {
          title: "push 3: last stack full → new stack",
          body:
            "`open` is empty and `len(stacks[-1]) = 2 == capacity` → append a new stack and put 3 there.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2], [3, ""]],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "empty heap" },
          ],
        },
        {
          title: "push 4, push 5",
          body:
            "4 fills stack 1, 5 opens stack 2: `[[1,2],[3,4],[5]]`.\n\nWithout holes, the leftmost stack with room is always the last one - that is why the heap is empty here.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 2], [3, 4], [5, ""]],
              states: { "2,0": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "empty heap" },
          ],
        },
        {
          title: "popAtStack(0): stack 0 = [1, 2] → 2, remember 0",
          body:
            "The guard passes (`0 < 3`, stack 0 non-empty), so index 0 is pushed into the heap **before** the plate is popped. Stack 0 becomes `[1]` and now has room.\n\nThat single `heappush` is the whole trick: the heap learns where the hole is.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, ""]],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [0], caption: "stack 0 has room" },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "push 20: the heap says stack 0",
          body:
            "`heappop(open)` gives 0, and `0 < len(stacks) = 3` - a real stack. Append 20 there: `[1, 20]`. The heap is empty again.\n\nNo scan happened: the smallest open index came straight out of the heap.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 20], [3, 4], [5, ""]],
              states: { "0,1": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "popped 0 · now empty" },
          ],
        },
        {
          title: "push 21: heap empty → last stack",
          body:
            "With no open index, fall back to the last stack: `[5]` has room → `[5, 21]`. (If it were full, a new stack would be created.)",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, 20], [3, 4], [5, 21]],
              states: { "2,1": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [], caption: "empty heap" },
          ],
        },
        {
          title: "popAtStack(0): stack 0 = [1, 20] → 20, heap [0]",
          body: "Pop the top plate 20 and push index 0 back into the heap - stack 0 holds `[1]` and has room again.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, 21]],
              states: { "0,0": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [0] },
            { kind: "vars", items: [{ name: "returned", value: "20", state: "found" }] },
          ],
        },
        {
          title: "popAtStack(2): stack 2 = [5, 21] → 21, heap [0, 2]",
          body:
            "Same story at index 2: 21 is returned and 2 joins the heap. The heap is `[0, 2]` - two stacks with room, smallest first.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], [5, ""]],
              states: { "2,0": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [0, 2] },
            { kind: "vars", items: [{ name: "returned", value: "21", state: "found" }] },
          ],
        },
        {
          title: "pop(): rightmost stack → 5",
          body:
            "`pop` never looks at the heap - it trims empty stacks from the right and pops the last one: stack 2 = `[5]` → 5. Stack 2 is empty now, so the heap's 2 has become **stale**.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4], ["", ""]],
              states: { "1,1": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [0, 2], caption: "2 is stale - stack 2 is empty" },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }] },
          ],
        },
        {
          title: "pop(): trim stack 2, return 4",
          body:
            "The while loop drops the empty stack 2, so `len(stacks) = 2`. Stack 1 = `[3, 4]` → 4. The stale 2 stays in the heap; if a push pops it later, `2 < len(stacks)` is false and the heap is cleared (line 10).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "stacks",
              rows: [[1, ""], [3, 4]],
              states: { "1,1": "active" },
            },
            { kind: "array", label: "open (min-heap)", values: [0, 2], caption: "2 now points past the end" },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "pop(): 3",
          body: "Stack 1 = `[3]` → 3; the next call will trim the empty stack and take 1 from stack 0.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "stacks", rows: [[1, ""], ["", ""]] },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Empty → return -1",
          body:
            "The next call returns 1, and the one after finds no stacks and returns -1. Every operation was O(1) or O(log n): heap push/pop for the open indexes, direct list access for the rest.\n\nFull output: 2, 20, 21, 5, 4, 3, 1, -1 - same as the scanning version, just faster.",
          pseudoLine: 10,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why a min-heap",
            text: "We only ever need the smallest open index, and indexes are added and removed over time - exactly what a heap does in O(log n). A sorted list would make removal O(n).",
          },
          visual: [
            { kind: "matrix", label: "stacks", rows: [] },
            { kind: "answer", label: "return", value: "2, 20, 21, 5, 4, 3, 1, -1", sub: "O(log n) push · O(1) amortized pop" },
          ],
        },
      ],
    },
  ],
};
