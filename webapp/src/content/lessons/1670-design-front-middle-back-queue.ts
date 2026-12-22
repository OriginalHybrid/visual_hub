import type { Lesson } from "../../lib/types";

export const designFrontMiddleBackQueue: Lesson = {
  question: 1670,
  statement:
    "Design a queue that supports adding and removing values at the **front**, the **middle** and the **back**. Implement the `FrontMiddleBackQueue` class with `pushFront(val)`, `pushMiddle(val)`, `pushBack(val)`, `popFront()`, `popMiddle()` and `popBack()`. Popping from an empty queue returns `-1`, and when two positions count as the middle, the one closer to the front wins.",
  example: {
    input:
      'ops = ["FrontMiddleBackQueue","pushFront","pushBack","pushMiddle","pushMiddle","popFront","popMiddle","popMiddle","popBack","popFront"], args = [[],[1],[2],[3],[4],[],[],[],[],[]]',
    output: "[null,null,null,null,null,1,3,4,2,-1]",
    explanation:
      "The queue evolves [1] → [1,2] → [1,3,2] → [1,4,3,2]. The pops return 1, 3, 4 and 2, and the final pop on the empty queue returns -1.",
  },
  tags: ["Design", "Queue", "Array", "Linked List"],
  approaches: [
    {
      id: "single-list",
      name: "Single list",
      tagline: "Keep one Python list: the middle is just an index, and insert/pop do the shifting.",
      time: "O(n) per front/middle op · O(1) pushBack",
      space: "O(n)",
      pseudocode: [
        "q = []",
        "pushFront(v): q.insert(0, v)",
        "pushMiddle(v): q.insert(len(q) // 2, v)",
        "pushBack(v): q.append(v)",
        "popFront(): return q.pop(0) if q else -1",
        "popMiddle(): return q.pop((len(q) - 1) // 2) if q else -1",
        "popBack(): return q.pop() if q else -1",
      ],
      code: `class FrontMiddleBackQueue:
    def __init__(self):
        self.q = []

    def pushFront(self, val):
        self.q.insert(0, val)

    def pushMiddle(self, val):
        self.q.insert(len(self.q) // 2, val)

    def pushBack(self, val):
        self.q.append(val)

    def popFront(self):
        return self.q.pop(0) if self.q else -1

    def popMiddle(self):
        return self.q.pop((len(self.q) - 1) // 2) if self.q else -1

    def popBack(self):
        return self.q.pop() if self.q else -1`,
      steps: [
        {
          title: "pushFront(1): insert at index 0",
          body:
            "Start with an empty list. `pushFront` is `insert(0, val)`, so 1 goes to the very front.\n\nWith one element, front, middle and back all point at index 0.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "middle", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "len(q)", value: "1" }] },
          ],
        },
        {
          title: "pushBack(2): append at the end",
          body:
            "`append` is the one O(1) operation here: 2 lands after 1, so the list is `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "pushMiddle(3): 2 // 2 = 1",
          body:
            "The middle slot is `len(q) // 2`. With two items that is `2 // 2 = 1`, so 3 is inserted at index 1 and 2 shifts right: `[1, 3, 2]`.\n\nInteger division rounds down - exactly the \"closer to the front\" rule.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 3, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "middle", index: 1 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "middle index", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "pushMiddle(4): 3 // 2 = 1",
          body:
            "Three items now: `3 // 2 = 1` (not 1.5). Insert 4 at index 1: `[1, 4, 3, 2]`.\n\nEvery middle insert shifts the tail one slot right - that is the hidden O(n) cost.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 4, 3, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "inserted", index: 1 },
                { name: "back", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "middle index", left: "3", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "popFront(): remove index 0 → 1",
          body:
            "`pop(0)` removes 1 and shifts 4, 3 and 2 one slot left: `[4, 3, 2]`.\n\nThe returned value is 1.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "q after pop(0)",
              values: [4, 3, 2],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
              caption: "1 was removed · the other three each moved one slot left",
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "1", state: "found" },
                { name: "shifted", value: "3 items" },
              ],
            },
          ],
        },
        {
          title: "popMiddle(): (3 - 1) // 2 = 1",
          body:
            "For popping, the middle element is at `(len(q) - 1) // 2` - the lower of the two middle indexes. `(3 - 1) // 2 = 1`, so remove 3: `[4, 2]`.\n\nReturn 3.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "q after pop(1)",
              values: [4, 2],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "middle index", left: "(3 - 1)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "popMiddle(): (2 - 1) // 2 = 0",
          body:
            "Two items: `(2 - 1) // 2 = 0`, the element closer to the front. Remove 4 → `[2]` and return 4.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "q after pop(0)",
              values: [2],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "middle index", left: "(2 - 1)", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "popBack(): remove the last → 2",
          body:
            "`pop()` removes the last element in O(1): 2 is returned and the list becomes empty.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            { kind: "array", label: "q", values: [], caption: "empty" },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "popFront() on empty → -1",
          body:
            "The guard `if q` is False, so no pop happens - the method returns -1, exactly as the problem requires.\n\nThe full output is `[null,null,null,null,null,1,3,4,2,-1]`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "array", label: "q", values: [], caption: "empty" },
            { kind: "vars", items: [{ name: "returned", value: "-1", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,null,1,3,4,2,-1]",
              sub: "correct, but middle ops are O(n)",
            },
          ],
        },
      ],
    },
    {
      id: "two-deques",
      name: "Two deques (balanced halves)",
      tagline: "Split the queue into two halves; rebalance so the middle is always a deque end.",
      time: "O(1) per operation",
      space: "O(n)",
      pseudocode: [
        "left, right = deque(), deque()      # queue = left + right",
        "balance():                          # middle sits at left[-1]",
        "    if len(left) > len(right) + 1: right.appendleft(left.pop())",
        "    elif len(left) < len(right): left.append(right.popleft())",
        "pushFront(v): left.appendleft(v); balance()",
        "pushMiddle(v):",
        "    if len(left) > len(right): right.appendleft(left.pop())",
        "    left.append(v)",
        "pushBack(v): right.append(v); balance()",
        "popFront(): v = left.popleft() if left else -1; balance(); return v",
        "popMiddle(): v = left.pop() if left else -1; balance(); return v",
        "popBack(): v = (right or left or [-1]).pop(); balance(); return v",
      ],
      code: `from collections import deque

class FrontMiddleBackQueue:
    def __init__(self):
        self.left, self.right = deque(), deque()

    def _balance(self):
        if len(self.left) > len(self.right) + 1:
            self.right.appendleft(self.left.pop())
        elif len(self.left) < len(self.right):
            self.left.append(self.right.popleft())

    def pushFront(self, val):
        self.left.appendleft(val)
        self._balance()

    def pushMiddle(self, val):
        if len(self.left) > len(self.right):
            self.right.appendleft(self.left.pop())
        self.left.append(val)

    def pushBack(self, val):
        self.right.append(val)
        self._balance()

    def popFront(self):
        val = self.left.popleft() if self.left else -1
        self._balance()
        return val

    def popMiddle(self):
        val = self.left.pop() if self.left else -1
        self._balance()
        return val

    def popBack(self):
        val = (self.right or self.left or [-1]).pop()
        self._balance()
        return val`,
      steps: [
        {
          title: "Two halves: left + right",
          body:
            "Keep the front half in `left` and the back half in `right`; the queue reads `left` then `right`.\n\nThe invariant: `len(left)` equals `len(right)` or is one bigger. Then the middle element is always `left[-1]`, so every middle operation touches only a deque end.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "left", value: "[]" },
                { name: "right", value: "[]" },
                { name: "queue", value: "[]" },
              ],
            },
            {
              kind: "vars",
              label: "invariant",
              items: [
                { name: "allowed", value: "len(left) = len(right) or len(right) + 1", state: "active" },
                { name: "middle", value: "left[-1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pushFront(1) → left",
          body:
            "`left.appendleft(1)` puts 1 at the front of the front half. Then balance checks `1 > 0 + 1`? False - nothing moves.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "array", label: "right", values: [], caption: "empty" },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "1" },
                { name: "len(right)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "pushBack(2) → right",
          body:
            "`right.append(2)`. Balance: `len(left) = 1` and `len(right) = 1` - already equal, so nothing moves.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "array", label: "left", values: [1], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "array",
              label: "right",
              values: [2],
              states: { 0: "active" },
              pointers: [{ name: "back", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "1" },
                { name: "len(right)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "pushMiddle(3): 1 > 1 is False",
          body:
            "When the halves are equal, `len(left)` is not greater than `len(right)`, so no shift is needed - just `left.append(3)`.\n\nThe queue reads `[1, 3, 2]` and the middle element is `left[-1] = 3`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 3],
              states: { 1: "active" },
              pointers: [{ name: "middle = left[-1]", index: 1 }],
            },
            { kind: "array", label: "right", values: [2], pointers: [{ name: "back", index: 0, tone: "mint" }] },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
          ],
        },
        {
          title: "pushMiddle(4): shift 3 right first",
          body:
            "Now `len(left) = 2 > len(right) = 1` is True, so `right.appendleft(left.pop())` moves 3 across: `right = [3, 2]`, `left = [1]`.\n\nThen `left.append(4)`: `left = [1, 4]`. Reading both halves gives `[1, 4, 3, 2]` - 4 sits exactly at index 1.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 4],
              states: { 1: "active" },
              pointers: [{ name: "middle = left[-1]", index: 1 }],
            },
            {
              kind: "array",
              label: "right",
              values: [3, 2],
              states: { 0: "visited" },
              pointers: [{ name: "back", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "move one from left to right" },
          ],
        },
        {
          title: "popFront(): 1 leaves the front",
          body:
            "`left.popleft()` removes 1 and returns it: `left = [4]`.\n\nBut now `left` is shorter than `right` - the next step fixes that.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            { kind: "array", label: "left", values: [4], pointers: [{ name: "front", index: 0 }] },
            { kind: "array", label: "right", values: [3, 2] },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Balance: 1 < 2 → move 3 left",
          body:
            "`len(left) = 1 < len(right) = 2`, so the `elif` branch runs: `left.append(right.popleft())` moves 3 to `left`.\n\nNow `left = [4, 3]`, `right = [2]` - the invariant is restored and 3 sits at the middle position `left[-1]`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [4, 3],
              states: { 1: "found" },
              pointers: [{ name: "middle = left[-1]", index: 1 }],
            },
            { kind: "array", label: "right", values: [2] },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdict: "match", verdictText: "rebalance" },
          ],
        },
        {
          title: "popMiddle(): left.pop() → 3",
          body:
            "The middle element is the end of the left half: `left.pop()` returns 3 → `left = [4]`. Sizes are 1 and 1, so balance does nothing.",
          pseudoLine: 11,
          codeLine: 32,
          visual: [
            { kind: "array", label: "left", values: [4], pointers: [{ name: "middle", index: 0 }] },
            { kind: "array", label: "right", values: [2] },
            { kind: "vars", items: [{ name: "returned", value: "3", state: "found" }] },
          ],
        },
        {
          title: "popMiddle(): 4, then rebalance",
          body:
            "`left.pop()` returns 4 and `left` becomes empty. Balance sees `0 < 1` and moves 2 into `left`: `left = [2]`, `right = []`.",
          pseudoLine: 11,
          codeLine: 33,
          visual: [
            { kind: "array", label: "left", values: [2], states: { 0: "active" } },
            { kind: "array", label: "right", values: [], caption: "empty" },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "match", verdictText: "move 2 to left" },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "popBack(): right empty → pop left",
          body:
            "`right` is empty, so `(right or left or [-1])` evaluates to `left`: `.pop()` returns 2 and the queue is empty again.",
          pseudoLine: 12,
          codeLine: 37,
          visual: [
            { kind: "array", label: "left", values: [], caption: "empty" },
            { kind: "array", label: "right", values: [], caption: "empty" },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "popFront() on empty → -1",
          body:
            "`left` is empty, so the expression yields -1 - and the full output matches the expected `[null,null,null,null,null,1,3,4,2,-1]`.\n\nEvery operation touched a constant number of deque ends: O(1) each.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            { kind: "vars", items: [{ name: "returned", value: "-1", state: "muted" }] },
            {
              kind: "answer",
              label: "output",
              value: "[null,null,null,null,null,1,3,4,2,-1]",
              sub: "O(1) per op · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
