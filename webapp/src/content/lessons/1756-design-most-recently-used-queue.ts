import type { Lesson } from "../../lib/types";

export const designMostRecentlyUsedQueue: Lesson = {
  question: 1756,
  statement:
    "Design a queue-like structure that holds the elements `1..n` in order. `fetch(k)` removes the k-th element (1-indexed) from the queue, appends it to the end, and returns it. Elements are always distinct, and the queue always has `n` elements.",
  example: {
    input:
      '["MRUQueue", "fetch", "fetch", "fetch", "fetch"] with [[8], [3], [5], [2], [8]]',
    output: "[null, 3, 6, 2, 2]",
    explanation:
      "Start [1..8]. fetch(3) → 3, queue [1,2,4,5,6,7,8,3]. fetch(5) → 6. fetch(2) → 2. fetch(8) → 2.",
  },
  tags: ["Design", "Queue", "Array", "Ordered Set"],
  approaches: [
    {
      id: "list-simulation",
      name: "List simulation",
      tagline: "Keep the queue in a plain list: pop the k-th element and append it.",
      time: "O(n) per fetch",
      space: "O(n)",
      pseudocode: [
        "class MRUQueue:",
        "    def __init__(n):",
        "        self.q = list(range(1, n + 1))",
        "    def fetch(k):",
        "        value = self.q.pop(k - 1)   # remove the k-th element",
        "        self.q.append(value)       # most recently used → back",
        "        return value",
      ],
      code: `class MRUQueue:
    def __init__(self, n):
        self.q = list(range(1, n + 1))

    def fetch(self, k):
        value = self.q.pop(k - 1)
        self.q.append(value)
        return value`,
      steps: [
        {
          title: "Initialize the queue: [1..8]",
          body:
            "The literal solution stores the queue in a Python list, in order. `list(range(1, n + 1))` builds `[1, 2, 3, 4, 5, 6, 7, 8]` for `n = 8`.\n\nA fetch is then just two list operations: remove at an index, append at the end.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "indexes 0-based; fetch(k) targets index k - 1",
            },
          ],
        },
        {
          title: "fetch(3): pop index 2",
          body:
            "`k - 1 = 2`, so `pop(2)` removes the element at index 2 - the value `3`.\n\nEverything after index 2 shifts one slot left to close the hole.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              pointers: [{ name: "k - 1", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "k - 1", op: "=", right: "3 - 1", result: "2" },
            { kind: "vars", items: [{ name: "value", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Append 3: [1,2,4,5,6,7,8,3]",
          body:
            "`append(value)` puts the most recently used element at the back, and `3` is returned.\n\nThe queue is exactly what the problem asks for - just with a hidden shift on every pop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "q after fetch(3)",
              values: [1, 2, 4, 5, 6, 7, 8, 3],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "return", value: "3", state: "found" }] },
          ],
        },
        {
          title: "fetch(5): pop index 4 → 6",
          body:
            "Next call: `k - 1 = 4`. In `[1, 2, 4, 5, 6, 7, 8, 3]` index 4 holds `6`.\n\nRemove it, append it: the queue becomes `[1, 2, 4, 5, 7, 8, 3, 6]` and the call returns 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q before",
              values: [1, 2, 4, 5, 6, 7, 8, 3],
              states: { 4: "active" },
              pointers: [{ name: "k - 1", index: 4, tone: "mint" }],
            },
            {
              kind: "array",
              label: "q after",
              values: [1, 2, 4, 5, 7, 8, 3, 6],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "fetch(2): pop index 1 → 2",
          body:
            "`k - 1 = 1`: index 1 holds `2`. It is removed, the rest shifts left, and `2` is appended.\n\nQueue: `[1, 4, 5, 7, 8, 3, 6, 2]`, return `2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q after",
              values: [1, 4, 5, 7, 8, 3, 6, 2],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "fetch(8): pop index 7 → 2",
          body:
            "The last element is at index 7: pop it and append it right back. The queue does not change: `[1, 4, 5, 7, 8, 3, 6, 2]`, return `2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [1, 4, 5, 7, 8, 3, 6, 2],
              states: { 7: "active" },
              pointers: [{ name: "k - 1", index: 7, tone: "mint" }],
            },
          ],
        },
        {
          title: "The hidden cost: shifting",
          body:
            "`pop` is not free: every element **after** the removed index shifts left by one. For `k = 1` that is `n - 1 = 7` moves, and in general `O(n)` per fetch.\n\nWith up to 2000 calls and n up to 2000, that is fine - but a data structure can do better.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pop index 0",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              caption: "all 7 remaining cells shift one slot left",
            },
            { kind: "calc", label: "worst-case moves", left: "n - 1", op: "=", right: "8 - 1", result: "7" },
          ],
        },
        {
          title: "Return the fetch sequence",
          body:
            "The four calls returned `3, 6, 2, 2` - correct, but every pop paid for a shift.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "fetch returns",
              value: "[3, 6, 2, 2]",
              sub: "O(n) per fetch · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "deque-rotation",
      name: "Deque rotation",
      tagline: "Rotate the k-th element to the front, pop it, rotate back, append - the moves happen in C.",
      time: "O(k) per fetch → O(n)",
      space: "O(n)",
      pseudocode: [
        "from collections import deque",
        "class MRUQueue:",
        "    def __init__(n):",
        "        self.q = deque(range(1, n + 1))",
        "    def fetch(k):",
        "        self.q.rotate(-(k - 1))   # k-th element → front",
        "        value = self.q.popleft()",
        "        self.q.rotate(k - 1)     # restore the order",
        "        self.q.append(value)     # most recently used → back",
        "        return value",
      ],
      code: `from collections import deque

class MRUQueue:
    def __init__(self, n):
        self.q = deque(range(1, n + 1))

    def fetch(self, k):
        self.q.rotate(-(k - 1))
        value = self.q.popleft()
        self.q.rotate(k - 1)
        self.q.append(value)
        return value`,
      steps: [
        {
          title: "Initialize a deque: [1..8]",
          body:
            "A `deque` is a double-ended queue: popping or pushing at either end is `O(1)`, unlike a list's middle pops.\n\nIt still stores the elements in order, so `fetch` must bring the target to an end first - `rotate` does exactly that.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "q (deque)",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          title: "fetch(3): rotate by -(3 - 1)",
          body:
            "`rotate(-2)` moves every element 2 places left, wrapping the front elements to the back: `[1, 2, 3, 4, 5, 6, 7, 8]` becomes `[3, 4, 5, 6, 7, 8, 1, 2]`.\n\nNothing is removed yet - the value `3` is simply at the front now.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "q after rotate(-2)",
              values: [3, 4, 5, 6, 7, 8, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "-(k - 1)", op: "=", right: "-(3 - 1)", result: "-2" },
          ],
        },
        {
          title: "popleft → 3",
          body:
            "The k-th element is now at the front, so `popleft()` removes exactly it in `O(1)`.\n\nRemaining deque: `[4, 5, 6, 7, 8, 1, 2]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "q after popleft",
              values: [4, 5, 6, 7, 8, 1, 2],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "value", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Rotate back: [1,2,4,5,6,7,8]",
          body:
            "Rotation changed the order of the other elements, so undo it: `rotate(k - 1) = rotate(2)` restores the order the queue had before the fetch, minus the removed 3.\n\nNow the deque is `[1, 2, 4, 5, 6, 7, 8]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "q restored", values: [1, 2, 4, 5, 6, 7, 8] },
            { kind: "calc", left: "k - 1", op: "=", right: "3 - 1", result: "2" },
          ],
        },
        {
          title: "Append 3 → return 3",
          body:
            "The most recently used element goes to the back: `[1, 2, 4, 5, 6, 7, 8, 3]`. Return `3`.\n\nSame result as the list approach - but the element movements were rotations between ends, not shifts of every cell.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "q after fetch(3)",
              values: [1, 2, 4, 5, 6, 7, 8, 3],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "fetch(5): 4 rotations → 6",
          body:
            "Rotate left 4: `[6, 7, 8, 3, 1, 2, 4, 5]`. `popleft()` gives `6`, rotate back 4, append: `[1, 2, 4, 5, 7, 8, 3, 6]`.\n\nExactly the same k - 1 rotations on each side.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "q after fetch(5)",
              values: [1, 2, 4, 5, 7, 8, 3, 6],
              states: { 7: "found" },
            },
            { kind: "calc", left: "k - 1", op: "=", right: "5 - 1", result: "4" },
          ],
        },
        {
          title: "The remaining fetches",
          body:
            "`fetch(2)` returns `2` (queue `[1, 4, 5, 7, 8, 3, 6, 2]`), then `fetch(8)` returns `2` and leaves the queue unchanged.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "fetch log",
              entries: [
                { key: "fetch(3)", value: "3" },
                { key: "fetch(5)", value: "6" },
                { key: "fetch(2)", value: "2" },
                { key: "fetch(8)", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the fetch sequence",
          body:
            "Correct output `[3, 6, 2, 2]`. Each fetch rotates at most `k - 1` steps at each end, so the worst case is still `O(n)` - but the moves are tight pointer work inside C, and rotating from the nearer end halves it.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "fetch returns",
              value: "[3, 6, 2, 2]",
              sub: "O(n) worst case per fetch · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-list",
      name: "Sorted list of (key, value)",
      tagline: "Never move elements: store them under ever-growing keys and let a balanced BST find the k-th smallest.",
      time: "O(log n) per fetch",
      space: "O(n)",
      pseudocode: [
        "from sortedcontainers import SortedList",
        "class MRUQueue:",
        "    def __init__(n):",
        "        self.q = SortedList((i, i + 1) for i in range(n))",
        "    def fetch(k):",
        "        last = self.q[-1][0]          # biggest key in line",
        "        _, value = self.q.pop(k - 1)  # k-th in line",
        "        self.q.add((last + 1, value)) # join the back",
        "        return value",
      ],
      code: `from sortedcontainers import SortedList

class MRUQueue:
    def __init__(self, n):
        self.q = SortedList((i, i + 1) for i in range(n))

    def fetch(self, k):
        last = self.q[-1][0]
        _, value = self.q.pop(k - 1)
        self.q.add((last + 1, value))
        return value`,
      steps: [
        {
          title: "Keys encode the order",
          body:
            "Store pairs `(key, value)`: the key says where the element sits in the queue, the value is the element itself. Initially `(0, 1), (1, 2), ..., (7, 8)`.\n\nA `SortedList` keeps the pairs sorted by key with `O(log n)` insert, delete and index access - so “the k-th in line” is just index `k - 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "the small number under each cell is its key",
            },
          ],
        },
        {
          title: "fetch(3): the entry at index 2",
          body:
            "`k - 1 = 2`, so the target is the 3rd smallest entry: key `2`, value `3`.\n\nA balanced BST finds it by rank in `O(log n)` - no shifting.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              pointers: [{ name: "k - 1", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "k - 1", op: "=", right: "3 - 1", result: "2" },
          ],
        },
        {
          title: "New key = last key + 1",
          body:
            "The element must join the back. The biggest key currently in the list is `7` (the entry `(7, 8)`), so the fresh key is `8`.\n\nKeys only grow - each fetch consumes the next integer.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "last + 1", op: "=", right: "7 + 1", result: "8" },
            { kind: "vars", items: [{ name: "value", value: "3" }, { name: "new key", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Reinsert as (8, 3)",
          body:
            "Add `(8, 3)`: the queue order becomes `[1, 2, 4, 5, 6, 7, 8, 3]` and the call returns `3`.\n\nNotice the keys are no longer contiguous - the gap at 2 is gone forever, which is exactly what makes removal cheap.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 2, 4, 5, 6, 7, 8, 3],
              indexLabels: [0, 1, 3, 4, 5, 6, 7, 8],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "fetch(5): 5th entry → 6",
          body:
            "Keys now are `0, 1, 3, 4, 5, 6, 7, 8`; index 4 is key `5`, value `6`. The largest key is 8, so `6` rejoins at key `9`.\n\nQueue: `[1, 2, 4, 5, 7, 8, 3, 6]`, return `6`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 2, 4, 5, 7, 8, 3, 6],
              indexLabels: [0, 1, 3, 4, 6, 7, 8, 9],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "fetch(2): 2nd entry → 2",
          body:
            "Index 1 is key `1`, value `2`. Largest key 9 → reinsert at `10`.\n\nQueue: `[1, 4, 5, 7, 8, 3, 6, 2]`, return `2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 4, 5, 7, 8, 3, 6, 2],
              indexLabels: [0, 3, 4, 6, 7, 8, 9, 10],
              states: { 7: "found" },
            },
          ],
        },
        {
          title: "fetch(8): 8th entry → 2",
          body:
            "The 8th smallest key is `10`, value `2` - the back. It is popped and reinserted at key `11`, so the queue looks unchanged: `[1, 4, 5, 7, 8, 3, 6, 2]`.\n\nReturn `2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue values",
              values: [1, 4, 5, 7, 8, 3, 6, 2],
              indexLabels: [0, 3, 4, 6, 7, 8, 9, 11],
            },
          ],
        },
        {
          title: "Return the fetch sequence",
          body:
            "Every operation was a rank lookup, a delete and an insert - each `O(log n)`. No element ever shifted, which is what the list approach was paying for.\n\nConstructor `O(n log n)`, fetch `O(log n)`, space `O(n)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "fetch returns",
              value: "[3, 6, 2, 2]",
              sub: "O(log n) per fetch · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
