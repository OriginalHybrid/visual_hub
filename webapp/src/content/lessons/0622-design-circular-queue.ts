import type { Lesson } from "../../lib/types";

export const designCircularQueue: Lesson = {
  question: 622,
  statement:
    "Design a circular queue (ring buffer) with capacity `k`. `enQueue(value)` inserts at the rear and returns `True` on success, `deQueue()` removes from the front, `Front()` / `Rear()` read the ends (-1 when empty), and `isEmpty()` / `isFull()` report the state. Unlike a plain queue, a slot freed at the front can be reused by the rear - the indexes wrap around the buffer.",
  example: {
    input:
      'ops = ["MyCircularQueue","enQueue","enQueue","enQueue","enQueue","Rear","isFull","deQueue","enQueue","Rear"], args = [[3],[1],[2],[3],[4],[],[],[],[4],[]]',
    output: "[null,true,true,true,false,3,true,true,true,4]",
    explanation:
      "Capacity 3: 1, 2 and 3 fill the queue, so 4 is rejected. Rear is 3 and isFull is True. deQueue frees the front slot, and the next enQueue(4) reuses it - the new Rear is 4.",
  },
  tags: ["Design", "Queue", "Array"],
  approaches: [
    {
      id: "plain-list",
      name: "Plain list",
      tagline: "A Python list is a queue: append at the end, but removing the front shifts every other item.",
      time: "O(1) enQueue/Rear · O(n) deQueue",
      space: "O(k)",
      pseudocode: [
        "queue = []",
        "enQueue(v):",
        "    if len(queue) == k: return False",
        "    queue.append(v); return True",
        "deQueue():",
        "    if not queue: return False",
        "    queue.pop(0); return True",
        "Front(): return queue[0] if queue else -1",
        "Rear(): return queue[-1] if queue else -1",
        "isFull(): return len(queue) == k",
      ],
      code: `class MyCircularQueue:
    def __init__(self, k):
        self.k, self.q = k, []
    def enQueue(self, v):
        if len(self.q) == self.k:
            return False
        self.q.append(v)
        return True
    def deQueue(self):
        if not self.q:
            return False
        self.q.pop(0)
        return True
    def Front(self):
        return self.q[0] if self.q else -1
    def Rear(self):
        return self.q[-1] if self.q else -1
    def isEmpty(self):
        return not self.q
    def isFull(self):
        return len(self.q) == self.k`,
      steps: [
        {
          title: "enQueue(1): 0 == 3? No → append",
          body:
            "`enQueue` first compares the length with the capacity. The list holds 0 items and `k = 3`, so `0 == 3` is False - there is room.\n\nAppend 1 at the rear. Front and rear both point at the only cell.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 0 },
              ],
              caption: "front = index 0 · rear = last index",
            },
            { kind: "calc", label: "full check: len(q) == k", left: "0", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(2): still room → append",
          body:
            "`1 == 3` is False, so 2 goes at the end: `[1, 2]`.\n\nThe rear pointer moves to index 1 while the front stays at 0 - that gap is the queue.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(3): the list is now full",
          body:
            "`2 == 3` is False, so 3 is appended: `[1, 2, 3]`. Three items for three slots - from now on `isFull` answers True.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(4): 3 == 3 → reject",
          body:
            "Now the check is `3 == 3` - True. The list has no spare slot, so the method returns False without appending.\n\nWith a plain list this length check is the only thing protecting the capacity.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            {
              kind: "calc",
              label: "full check: len(q) == k",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "full → return False",
            },
          ],
        },
        {
          title: "Rear() → 3",
          body: "The rear is simply the last element: `queue[-1] = 3`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1, 2, 3],
              states: { 2: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
          ],
        },
        {
          title: "isFull() → True",
          body: "`len(queue) = 3` equals `k = 3`, so the queue is full.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [1, 2, 3],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "len(q)", value: "3" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "deQueue(): pop(0) shifts the rest",
          body:
            "Removing the front means `queue.pop(0)`: Python deletes index 0 and moves every remaining item one slot left - 2 goes 1→0 and 3 goes 2→1.\n\nThat shift is O(n) per dequeue, and it is exactly the cost a circular buffer avoids.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queue (list) after pop(0)",
              values: [2, 3],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1 },
              ],
              caption: "1 was removed · 2 and 3 each moved one slot left",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1" },
                { name: "shifted", value: "2 items" },
              ],
            },
          ],
        },
        {
          title: "enQueue(4): reuse the freed room",
          body:
            "Length is 2, so `2 == 3` is False: 4 is appended → `[2, 3, 4]`. The list is full again, and the front is still index 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [2, 3, 4],
              states: { 2: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Rear() → 4",
          body:
            "The last element is 4. The full trace is `[null,true,true,true,false,3,true,true,true,4]`.\n\nIt works - but each deQueue paid for a shift, so this design is not O(1).",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue (list)",
              values: [2, 3, 4],
              states: { 2: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,true,true,true,false,3,true,true,true,4]",
              sub: "works, but deQueue is O(n)",
            },
          ],
        },
      ],
    },
    {
      id: "deque",
      name: "deque",
      tagline: "collections.deque already gives O(1) removal at both ends - only the capacity check is still manual.",
      time: "O(1) for every operation",
      space: "O(k)",
      pseudocode: [
        "q = deque()",
        "enQueue(v):",
        "    if len(q) == k: return False",
        "    q.append(v); return True",
        "deQueue():",
        "    if not q: return False",
        "    q.popleft(); return True",
        "Rear(): return q[-1] if q else -1",
        "isFull(): return len(q) == k",
      ],
      code: `from collections import deque

class MyCircularQueue:
    def __init__(self, k):
        self.k, self.q = k, deque()
    def enQueue(self, v):
        if len(self.q) == self.k:
            return False
        self.q.append(v)
        return True
    def deQueue(self):
        if not self.q:
            return False
        self.q.popleft()
        return True
    def Rear(self):
        return self.q[-1] if self.q else -1
    def isFull(self):
        return len(self.q) == self.k`,
      steps: [
        {
          title: "enQueue(1): append at the back",
          body:
            "`deque` (double-ended queue) supports O(1) append **and** O(1) removal at either end. 0 items, so `0 == 3` is False - append 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "0", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(2): 1 == 3? No",
          body: "One item held, capacity 3 - append 2. `[1, 2]`, back moves to index 1.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "1", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(3): now full",
          body: "`2 == 3` is False, so append 3: `[1, 2, 3]`. The three slots are taken.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
            { kind: "calc", label: "full check: len(q) == k", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "enQueue(4): 3 == 3 → reject",
          body:
            "The length check is True, so 4 is refused. `deque` has no fixed capacity of its own - the check is what enforces `k`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1, 2, 3],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "full → return False",
            },
          ],
        },
        {
          title: "Rear() → 3",
          body: "Reading the back is `q[-1] = 3`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1, 2, 3],
              states: { 2: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
          ],
        },
        {
          title: "isFull() → True",
          body: "`len(q) = 3` and `k = 3` - full.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [1, 2, 3],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True" },
          ],
        },
        {
          title: "deQueue(): popleft, no shifting",
          body:
            "`popleft()` removes 1 from the front in O(1) - unlike `list.pop(0)`, nothing is shifted because a deque is a doubly linked list of blocks.\n\nThe queue becomes `[2, 3]` with the front on 2.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [2, 3],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1 },
              ],
              caption: "1 left the front · no element moved",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1" },
                { name: "shifted", value: "0 items" },
              ],
            },
          ],
        },
        {
          title: "enQueue(4): append again",
          body: "Length 2, so `2 == 3` is False - append 4: `[2, 3, 4]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [2, 3, 4],
              states: { 2: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Rear() → 4",
          body:
            "`q[-1] = 4`. Every operation was O(1) - but the deque owns the cleverness. In an interview you would be asked to build the ring buffer yourself.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "queue (deque)",
              values: [2, 3, 4],
              states: { 2: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2 },
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,true,true,true,false,3,true,true,true,4]",
              sub: "O(1) per op · but the deque does the work",
            },
          ],
        },
      ],
    },
    {
      id: "ring-buffer",
      name: "Ring buffer (head + size)",
      tagline: "A fixed array and two numbers: head marks the front, size counts the items, and every index wraps with % k.",
      time: "O(1) for every operation",
      space: "O(k)",
      pseudocode: [
        "buf = [0] * k;  head = 0;  size = 0",
        "enQueue(v):",
        "    if size == k: return False",
        "    buf[(head + size) % k] = v",
        "    size += 1; return True",
        "deQueue():",
        "    if size == 0: return False",
        "    head = (head + 1) % k",
        "    size -= 1; return True",
        "Rear():",
        "    if size == 0: return -1",
        "    return buf[(head + size - 1) % k]",
        "isEmpty(): return size == 0",
        "isFull(): return size == k",
      ],
      code: `class MyCircularQueue:
    def __init__(self, k):
        self.buf, self.head, self.size = [0] * k, 0, 0
    def enQueue(self, value):
        if self.isFull():
            return False
        self.buf[(self.head + self.size) % len(self.buf)] = value
        self.size += 1
        return True
    def deQueue(self):
        if self.isEmpty():
            return False
        self.head = (self.head + 1) % len(self.buf)
        self.size -= 1
        return True
    def Rear(self):
        return -1 if self.isEmpty() else self.buf[(self.head + self.size - 1) % len(self.buf)]
    def isEmpty(self):
        return self.size == 0
    def isFull(self):
        return self.size == len(self.buf)`,
      steps: [
        {
          title: "Init: k = 3, everything empty",
          body:
            "`buf` is a fixed array of `k` slots, `head = 0` marks the front, `size = 0` counts used slots. No element is ever moved - only these two numbers change.\n\nThe tail (where the next write goes) is always `(head + size) % k`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: ["·", "·", "·"],
              indexLabels: [0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              pointers: [{ name: "head", index: 0 }],
              caption: "· = unused slot",
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: "0" },
                { name: "size", value: "0" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "enQueue(1): tail = (0 + 0) % 3 = 0",
          body:
            "Compute the tail first: `head + size = 0 + 0 = 0`, and `0 % 3 = 0` - no wrap needed.\n\nThe full check was `0 == 3` → False, so the write is allowed: `buf[0] = 1`, `size` becomes 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, "·", "·"],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 0 },
              ],
            },
            { kind: "calc", label: "tail = (head + size) % k", left: "(0 + 0)", op: "%", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "size", value: "1", state: "new" }] },
          ],
        },
        {
          title: "enQueue(2): tail = (0 + 1) % 3 = 1",
          body:
            "`head` is still 0 but `size` is 1: `0 + 1 = 1`, and `1 % 3 = 1`. Write 2 at index 1 and grow to size 2.\n\nHead stays put - only the tail moves forward.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, "·"],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 1 },
              ],
            },
            { kind: "calc", label: "tail = (head + size) % k", left: "(0 + 1)", op: "%", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "size", value: "2", state: "new" }] },
          ],
        },
        {
          title: "enQueue(3): tail = (0 + 2) % 3 = 2",
          body:
            "`0 + 2 = 2`, `2 % 3 = 2`: the last slot gets 3 and `size` reaches 3. The buffer is full with `head = 0`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 2 },
              ],
            },
            { kind: "calc", label: "tail = (head + size) % k", left: "(0 + 2)", op: "%", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "size", value: "3", state: "new" }] },
          ],
        },
        {
          title: "enQueue(4): full → return False",
          body:
            "The check happens **before** any index math: `size == k` is True, so the method returns False immediately.\n\nWithout the check the tail would wrap to `(0 + 3) % 3 = 0` - the front slot - and overwrite the oldest element, 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 2 },
              ],
            },
            {
              kind: "calc",
              label: "full check: size == k",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "full → return False",
            },
          ],
        },
        {
          title: "Rear(): (0 + 3 - 1) % 3 = 2 → 3",
          body:
            "The last used slot is one before the tail: `head + size - 1 = 0 + 3 - 1 = 2`, then `2 % 3 = 2`. Read `buf[2] = 3`.\n\nRear is just arithmetic on `head` and `size` - no scan.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 2: "found" },
              pointers: [
                { name: "head", index: 0 },
                { name: "rear", index: 2 },
              ],
            },
            { kind: "calc", label: "rear = (head + size - 1) % k", left: "(0 + 3 - 1)", op: "%", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "Rear()", value: "3", state: "found" }] },
          ],
        },
        {
          title: "isFull(): size 3 == 3 → True",
          body: "One comparison: `size == k`. Neither `head` nor the tail needs to be inspected - that is the payoff of keeping `size`.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "deQueue(): next head = (0 + 1) % 3",
          body:
            "Compute where the front moves **before** moving it: `head + 1 = 1`, and `1 % 3 = 1` - no wrap this time. The same formula turns `2 + 1 = 3` into `0` later.\n\nThe empty check `size == 0` was False, so removal is allowed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "calc", label: "next head = (head + 1) % k", left: "(0 + 1)", op: "%", right: "3", result: "1" },
          ],
        },
        {
          title: "Apply: head = 1, size = 2",
          body:
            "Store the computed value: `head = 1`, and decrement `size` to 2. Slot 0 is now logically free and will be reused by the next enQueue - no shifting at all.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "visited", 2: "visited" },
              pointers: [
                { name: "head", index: 1 },
                { name: "rear", index: 2 },
              ],
              caption: "1 is still in the array, but the queue no longer sees it",
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: "1", state: "new" },
                { name: "size", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "enQueue(4): tail = (1 + 2) % 3",
          body:
            "`head = 1`, `size = 2`: `1 + 2 = 3`. Now the wrap matters - `3 % 3 = 0` - the tail jumps from index 2 back to index 0, the slot just freed.\n\nThis is the moment the ring earns its name.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "compare", 1: "visited", 2: "visited" },
              pointers: [{ name: "head", index: 1 }],
              connectors: [{ from: 2, to: 0, label: "wrap", tone: "amber" }],
            },
            { kind: "calc", label: "tail = (head + size) % k", left: "(1 + 2)", op: "%", right: "3", result: "0" },
          ],
        },
        {
          title: "Write 4 at index 0 → size 3",
          body:
            "`buf[0] = 4` overwrites the old front (already removed) and `size` returns to 3.\n\nIn ring order starting at `head = 1` the queue reads 2, 3, 4 - the newest element sits at index 0, right before the head.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [4, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [
                { name: "head", index: 1 },
                { name: "tail", index: 0 },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Rear(): (1 + 3 - 1) % 3 = 0 → 4",
          body:
            "`1 + 2 = 3` and `3 % 3 = 0`, so the rear is `buf[0] = 4` - the element just written.\n\nEvery operation did a constant number of steps, and no element ever moved: O(1) time with O(k) fixed space.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "buf",
              values: [4, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "found" },
              pointers: [
                { name: "head", index: 1 },
                { name: "rear", index: 0 },
              ],
            },
            { kind: "calc", label: "rear = (head + size - 1) % k", left: "(1 + 3 - 1)", op: "%", right: "3", result: "0" },
            {
              kind: "answer",
              label: "output",
              value: "[null,true,true,true,false,3,true,true,true,4]",
              sub: "O(1) per op · O(k) space · nothing shifts",
            },
          ],
        },
      ],
    },
  ],
};
