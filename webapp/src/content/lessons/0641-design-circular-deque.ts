import type { Lesson } from "../../lib/types";

export const designCircularDeque: Lesson = {
  question: 641,
  statement:
    "Design a circular double-ended queue (deque) with capacity `k`. `MyCircularDeque(k)` creates it; `insertFront` / `insertLast` add at either end and return false when full; `deleteFront` / `deleteLast` remove from either end and return false when empty; `getFront` / `getRear` return the end values or `-1` when empty; `isEmpty` / `isFull` report the state.",
  example: {
    input:
      '["MyCircularDeque","insertLast","insertLast","insertFront","insertFront","getRear","isFull","deleteLast","insertFront","getFront"] with [[3],[1],[2],[3],[4],[],[],[],[4],[]]',
    output: "[null,true,true,true,false,2,true,true,true,4]",
    explanation:
      "Capacity 3: [1] → [1,2] → [3,1,2]. insertFront(4) fails because it is full, and getRear returns 2. After deleteLast, insertFront(4) gives [4,3,1] and getFront returns 4.",
  },
  tags: ["Array", "Design", "Queue"],
  approaches: [
    {
      id: "python-list",
      name: "Python list",
      tagline: "Front is index 0: insert/pop at the front shifts everything - correct but O(n).",
      time: "O(n) per insertFront/deleteFront, O(1) at the rear",
      space: "O(k)",
      pseudocode: [
        "items = []                  # front = items[0], rear = items[-1]",
        "insertFront(v): if full -> False; else items.insert(0, v)",
        "insertLast(v):  if full -> False; else items.append(v)",
        "deleteFront(): if empty -> False; else items.pop(0)",
        "deleteLast():  if empty -> False; else items.pop()",
        "getFront(): -1 if empty else items[0]",
        "getRear():  -1 if empty else items[-1]",
        "isFull():   len(items) == k",
      ],
      code: `class MyCircularDeque:
    def __init__(self, k):
        self.k, self.items = k, []

    def insertFront(self, value):
        if self.isFull(): return False
        self.items.insert(0, value)      # O(n) shift
        return True

    def insertLast(self, value):
        if self.isFull(): return False
        self.items.append(value)
        return True

    def deleteFront(self):
        if self.isEmpty(): return False
        self.items.pop(0)               # O(n) shift
        return True

    def deleteLast(self):
        if self.isEmpty(): return False
        self.items.pop()
        return True

    def getFront(self):
        return -1 if self.isEmpty() else self.items[0]

    def getRear(self):
        return -1 if self.isEmpty() else self.items[-1]

    def isEmpty(self): return len(self.items) == 0
    def isFull(self):  return len(self.items) == self.k`,
      steps: [
        {
          title: "Capacity 3, empty list",
          body:
            "A deque needs four ends of access: insert/delete at the front and at the rear. The simplest model: a plain list where **index 0 is the front** and the last index is the rear.\n\n`k = 3` is the capacity - the list may never grow past it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "items", values: [], caption: "empty - index 0 will be the front" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "insertLast(1) → append",
          body:
            "Check capacity first: `len(items) = 0 < k = 3`, so there is room. `append` puts 1 at the rear - O(1).\n\nThe deque holds `[1]`: front and rear are the same cell.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "1" }] },
          ],
        },
        {
          title: "insertLast(2) → append",
          body:
            "`1 < 3` again, so 2 is appended at the rear: `[1, 2]`. The rear pointer slides right, the front stays at index 0.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "2" }] },
          ],
        },
        {
          title: "insertFront(3) → shift and insert",
          body:
            "`2 < 3`, so there is room. `insert(0, 3)` must push **every** element one slot right before writing 3 at index 0: `[1, 2]` → `[3, 1, 2]`.\n\nThat shift is O(n) - the weakness of the plain list. The logical deque is now `[3, 1, 2]`.",
          pseudoLine: 2,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "insert(0, ...) and pop(0) both move all remaining elements. With k = 100,000 a front operation touches the whole list.",
          },
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
              caption: "1 and 2 each shifted right by one",
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "3" }] },
          ],
        },
        {
          title: "insertFront(4): full → false",
          body:
            "Before touching the list, compute the capacity check: `len(items) = 3` and `k = 3`, so `isFull()` is true.\n\nNo room means no shift - the call returns false immediately and the deque stays `[3, 1, 2]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "isFull()", left: "3", op: "==", right: "3", result: "full", verdict: "match", verdictText: "size == k → insert refused" },
            { kind: "vars", items: [{ name: "returns", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "getRear() → 2",
          body:
            "The rear is simply the last element: `items[-1] = 2`. Indexing from the end is O(1) - only the front is expensive in this representation.",
          pseudoLine: 7,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 2: "found" },
              pointers: [{ name: "rear", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "returns", value: "2", state: "found" }] },
          ],
        },
        {
          title: "isFull() → true",
          body:
            "`len(items) = 3` equals `k = 3`, so the deque is full. This is just a comparison - no elements move.",
          pseudoLine: 8,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "k", value: "3" },
                { name: "returns", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "deleteLast() → pop 2",
          body:
            "Not empty, so `pop()` removes and returns the last element: `[3, 1, 2]` → `[3, 1]`. The rear pointer moves left; nothing shifts.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
              caption: "2 was removed",
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "2" }] },
          ],
        },
        {
          title: "insertFront(4) → shift again",
          body:
            "`2 < 3`, so `insert(0, 4)` shifts 3 and 1 right and writes 4 at the front: `[4, 3, 1]`.\n\nEvery front operation pays this O(n) shift - the next two approaches remove it.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [4, 3, 1],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "3" }] },
          ],
        },
        {
          title: "getFront() → 4",
          body:
            "The front is `items[0] = 4`. That closes the canonical sequence - every operation returned exactly what the problem expects.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [4, 3, 1],
              states: { 0: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, true, true, true, false, 2, true, true, true, 4]",
              sub: "final getFront() = 4",
            },
          ],
        },
      ],
    },
    {
      id: "collections-deque",
      name: "collections.deque",
      tagline: "The standard library's deque is O(1) at both ends - use it instead of shifting a list.",
      time: "O(1) per operation",
      space: "O(k)",
      pseudocode: [
        "items = deque()              # O(1) at both ends",
        "insertFront(v): if full -> False; else appendleft(v)",
        "insertLast(v):  if full -> False; else append(v)",
        "deleteFront(): if empty -> False; else popleft()",
        "deleteLast():  if empty -> False; else pop()",
        "getFront(): -1 if empty else items[0]",
        "getRear():  -1 if empty else items[-1]",
        "isFull():   len(items) == k",
      ],
      code: `from collections import deque

class MyCircularDeque:
    def __init__(self, k):
        self.k, self.items = k, deque()

    def insertFront(self, value):
        if self.isFull(): return False
        self.items.appendleft(value)
        return True

    def insertLast(self, value):
        if self.isFull(): return False
        self.items.append(value)
        return True

    def deleteFront(self):
        if self.isEmpty(): return False
        self.items.popleft()
        return True

    def deleteLast(self):
        if self.isEmpty(): return False
        self.items.pop()
        return True

    def getFront(self):
        return -1 if self.isEmpty() else self.items[0]

    def getRear(self):
        return -1 if self.isEmpty() else self.items[-1]

    def isEmpty(self): return not self.items
    def isFull(self):  return len(self.items) == self.k`,
      steps: [
        {
          title: "Same interface, O(1) ends",
          body:
            "`collections.deque` is a doubly linked list of blocks: pushing and popping at **either** end is O(1), no shifting ever.\n\nThe API is almost identical to the list version - only `insert(0, v)` / `pop(0)` become `appendleft(v)` / `popleft()`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "items", values: [], caption: "empty deque - both ends are cheap" },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "insertLast(1)",
          body: "`0 < 3` → not full → `append(1)`: `[1]`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }] },
          ],
        },
        {
          title: "insertLast(2)",
          body: "`1 < 3` → `append(2)`: `[1, 2]`, rear at index 1.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [1, 2],
              states: { 1: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }] },
          ],
        },
        {
          title: "insertFront(3) → appendleft",
          body:
            "`2 < 3` → `appendleft(3)`. The deque is `[3, 1, 2]` instantly - no element was shifted, unlike the list approach.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }] },
          ],
        },
        {
          title: "insertFront(4): full → false",
          body:
            "`len(items) = 3 == k = 3` → full, so the call returns false without touching the deque.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "calc", label: "isFull()", left: "3", op: "==", right: "3", result: "full", verdict: "match", verdictText: "size == k → insert refused" },
            { kind: "vars", items: [{ name: "returns", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "getRear() → 2",
          body: "The last element is 2: `items[-1] = 2`, O(1).",
          pseudoLine: 7,
          codeLine: 31,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1, 2],
              states: { 2: "found" },
              pointers: [{ name: "rear", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "returns", value: "2", state: "found" }] },
          ],
        },
        {
          title: "isFull() → true",
          body: "Three items, capacity three: `len(items) == k` is true.",
          pseudoLine: 8,
          codeLine: 34,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "k", value: "3" },
                { name: "returns", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "deleteLast() → pop",
          body: "`pop()` removes 2 from the rear in O(1): `[3, 1]`.",
          pseudoLine: 5,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [3, 1],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }] },
          ],
        },
        {
          title: "insertFront(4) → appendleft",
          body: "`2 < 3` → `appendleft(4)`: `[4, 3, 1]` in O(1).",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [4, 3, 1],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }] },
          ],
        },
        {
          title: "getFront() → 4",
          body:
            "`items[0] = 4`. Same results as the list version, but every operation was O(1) - the only cost is trusting the library.\n\nThe next approach builds the same structure from scratch, which is what an interview asks for.",
          pseudoLine: 6,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [4, 3, 1],
              states: { 0: "found" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, true, true, true, false, 2, true, true, true, 4]",
              sub: "final getFront() = 4",
            },
          ],
        },
      ],
    },
    {
      id: "circular-array",
      name: "Circular array",
      tagline: "A fixed buffer plus start/size: the deque wraps around the end of the array with modulo arithmetic.",
      time: "O(1) per operation",
      space: "O(k)",
      pseudocode: [
        "buf = [0] * k;  start = 0;  size = 0",
        "insertFront(v):",
        "    if size == k: return False",
        "    start = (start - 1) % k          # head moves left, wraps",
        "    buf[start] = v;  size += 1",
        "insertLast(v):",
        "    if size == k: return False",
        "    buf[(start + size) % k] = v;  size += 1",
        "deleteFront():",
        "    if size == 0: return False",
        "    start = (start + 1) % k;  size -= 1",
        "deleteLast():",
        "    if size == 0: return False",
        "    size -= 1                       # the rear just shrinks",
        "getFront(): -1 if size == 0 else buf[start]",
        "getRear():  -1 if size == 0 else buf[(start + size - 1) % k]",
        "isFull():   size == k",
      ],
      code: `class MyCircularDeque:
    def __init__(self, k):
        self.buf = [0] * k
        self.start = 0        # physical index of the front
        self.size = 0

    def insertFront(self, value):
        if self.isFull(): return False
        self.start = (self.start - 1) % len(self.buf)
        self.buf[self.start] = value
        self.size += 1
        return True

    def insertLast(self, value):
        if self.isFull(): return False
        self.buf[(self.start + self.size) % len(self.buf)] = value
        self.size += 1
        return True

    def deleteFront(self):
        if self.isEmpty(): return False
        self.start = (self.start + 1) % len(self.buf)
        self.size -= 1
        return True

    def deleteLast(self):
        if self.isEmpty(): return False
        self.size -= 1
        return True

    def getFront(self):
        return -1 if self.isEmpty() else self.buf[self.start]

    def getRear(self):
        return -1 if self.isEmpty() else self.buf[(self.start + self.size - 1) % len(self.buf)]

    def isEmpty(self): return self.size == 0
    def isFull(self):  return self.size == len(self.buf)`,
      steps: [
        {
          title: "A fixed buffer with a moving front",
          body:
            "Allocate exactly `k` slots once and never shift anything. `start` is the **physical** index of the front item, `size` counts how many items are inside.\n\nThe deque occupies the slots `start, start+1, ..., start+size-1`, all taken **modulo k** - so it can wrap around the end of the array.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "buffer (physical slots)",
              values: [0, 0, 0],
              indexLabels: [0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "zeros are placeholders - nothing is stored yet",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "size", value: "0" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "insertLast(1): where does it go?",
          body:
            "First compute the write index - the first free slot after the rear is `(start + size) % k = (0 + 0) % 3 = 0`.\n\n`size = 0 < 3`, so there is room: write 1 at slot 0 and grow to size 1.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 0, 0],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [
                { name: "start", index: 0 },
                { name: "rear", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(start + size) % k", left: "0 + 0", op: "mod", right: "3", result: "0" },
            {
              kind: "array",
              label: "deque (logical order)",
              values: [1],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "insertLast(2): index = (0+1) % 3",
          body:
            "The rear grows right: `(0 + 1) % 3 = 1`, and slot 1 is free. Write 2 there, size becomes 2.\n\nThe logical deque is `[1, 2]` - the same order the buffer shows because nothing has wrapped yet.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 0],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [
                { name: "start", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(start + size) % k", left: "0 + 1", op: "mod", right: "3", result: "1" },
            {
              kind: "array",
              label: "deque (logical order)",
              values: [1, 2],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "insertFront(3): compute the new start",
          body:
            "A front insert moves the head **left**: `start = (start - 1) % k = (0 - 1) % 3`.\n\nIn math that is −1, but Python's `%` always returns a non-negative remainder: `−1 % 3 = 2`. So the new start is slot 2 - the wrap-around is exactly what makes the array circular. Nothing is written yet.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 0],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "start (old)", index: 0 }],
              caption: "target slot: 2",
            },
            { kind: "calc", label: "(start − 1) % k", left: "0 − 1", op: "mod", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "start", value: "0 → 2", state: "active" }] },
          ],
        },
        {
          title: "Write 3 at slot 2",
          body:
            "`buf[2] = 3` and `size` becomes 3. The logical order is no longer left-to-right in the buffer: front is slot 2, then slot 0, then slot 1 - the deque is `[3, 1, 2]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 2: "active", 0: "visited", 1: "visited" },
              pointers: [
                { name: "start", index: 2 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "deque (logical order)",
              values: [3, 1, 2],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
              caption: "physical order wraps: slot 2, then 0, then 1",
            },
          ],
        },
        {
          title: "insertFront(4): full check first",
          body:
            "Before computing any index, compare `size` with `k`: `3 == 3` → full. The insert returns false and both `start` and the buffer stay untouched.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              pointers: [
                { name: "start", index: 2 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "isFull()", left: "3", op: "==", right: "3", result: "full", verdict: "match", verdictText: "size == k → insertFront returns False" },
            { kind: "vars", items: [{ name: "returns", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "getRear(): compute its index",
          body:
            "The rear is the last logical item: `(start + size - 1) % k = (2 + 3 - 1) % 3 = 4 % 3 = 1`.\n\n`buf[1] = 2`, which matches the logical deque's last element.",
          pseudoLine: 16,
          codeLine: 35,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
              pointers: [
                { name: "start", index: 2 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(start + size − 1) % k", left: "2 + 3 − 1", op: "mod", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "returns", value: "2", state: "found" }] },
          ],
        },
        {
          title: "isFull() → true",
          body: "`size = 3` equals `len(buf) = 3` - one comparison, no index math needed.",
          pseudoLine: 17,
          codeLine: 38,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "len(buf)", value: "3" },
                { name: "returns", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "deleteLast(): just shrink",
          body:
            "Removing at the rear needs **no pointer math**: `size -= 1` makes the last logical item disappear. The old value 2 is still sitting in slot 1, but it is now outside `[start, start+size)`.",
          pseudoLine: 14,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "visited", 1: "muted", 2: "visited" },
              pointers: [
                { name: "start", index: 2 },
                { name: "rear", index: 0, tone: "mint" },
              ],
              caption: "stale 2 in slot 1 - outside the deque",
            },
            {
              kind: "array",
              label: "deque (logical order)",
              values: [3, 1],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "true" }, { name: "size", value: "2" }] },
          ],
        },
        {
          title: "insertFront(4): compute the new start",
          body:
            "`size = 2 < 3`, so there is room. Now the head moves left from 2: `(2 - 1) % 3 = 1`. Slot 1 still holds the stale 2 - it is about to be overwritten. Nothing is written yet.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 1: "compare", 0: "visited", 2: "visited" },
              pointers: [{ name: "start (old)", index: 2 }],
            },
            { kind: "calc", label: "(start − 1) % k", left: "2 − 1", op: "mod", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "start", value: "2 → 1", state: "active" }] },
          ],
        },
        {
          title: "Write 4 at slot 1",
          body:
            "`buf[1] = 4`, `size = 3`. Logical order from start 1: slot 1 → 4, slot 2 → 3, slot 0 → 1, so the deque is `[4, 3, 1]`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 4, 3],
              indexLabels: [0, 1, 2],
              states: { 1: "active", 0: "visited", 2: "visited" },
              pointers: [
                { name: "start", index: 1 },
                { name: "rear", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "deque (logical order)",
              values: [4, 3, 1],
              pointers: [
                { name: "front", index: 0 },
                { name: "rear", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "getFront() → 4",
          body:
            "The front is simply `buf[start] = buf[1] = 4`. Every operation was O(1): a few additions, one modulo, and one array write.",
          pseudoLine: 15,
          codeLine: 32,
          visual: [
            {
              kind: "array",
              label: "buffer",
              values: [1, 4, 3],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "answer",
              label: "returns",
              value: "[null, true, true, true, false, 2, true, true, true, 4]",
              sub: "final getFront() = 4 · O(1) per operation",
            },
          ],
        },
      ],
    },
  ],
};
