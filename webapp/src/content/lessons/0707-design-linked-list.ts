import type { Lesson } from "../../lib/types";

export const designLinkedList: Lesson = {
  question: 707,
  statement:
    "Design your own linked list class `MyLinkedList`. It supports `get(index)`, `addAtHead(val)`, `addAtTail(val)`, `addAtIndex(index, val)` and `deleteAtIndex(index)`: `get` returns the value of the `index`-th node (0-indexed) or `-1` when the index is invalid, `addAtIndex` inserts before the `index`-th node (append when `index` equals the length, do nothing when it is greater), and `deleteAtIndex` removes the `index`-th node when the index is valid.",
  example: {
    input:
      '["MyLinkedList","addAtHead","addAtTail","addAtIndex","get","deleteAtIndex","get"] with [[],[1],[3],[1,2],[1],[1],[1]]',
    output: "[null, null, null, null, 2, null, 3]",
    explanation:
      "After addAtHead(1), addAtTail(3) and addAtIndex(1, 2) the list is [1, 2, 3]; get(1) returns 2, deleteAtIndex(1) removes it, and the last get(1) returns 3.",
  },
  tags: ["Linked List", "Design"],
  approaches: [
    {
      id: "array-backing",
      name: "Python list",
      tagline: "Store the values in a plain list - get is an index, insert and delete are one-liners.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "data = []                                    # the backing list",
        "get(i):           return data[i] if 0 <= i < len(data) else -1",
        "addAtHead(v):     data.insert(0, v)",
        "addAtTail(v):     data.append(v)",
        "addAtIndex(i, v): if 0 <= i <= len(data): data.insert(i, v)",
        "deleteAtIndex(i): if 0 <= i < len(data): del data[i]",
      ],
      code: `class MyLinkedList:
    def __init__(self):
        self.data = []

    def get(self, index):
        if 0 <= index < len(self.data):
            return self.data[index]
        return -1

    def addAtHead(self, val):
        self.data.insert(0, val)

    def addAtTail(self, val):
        self.data.append(val)

    def addAtIndex(self, index, val):
        if 0 <= index <= len(self.data):
            self.data.insert(index, val)

    def deleteAtIndex(self, index):
        if 0 <= index < len(self.data):
            del self.data[index]`,
      steps: [
        {
          title: "Start empty",
          body:
            "The most literal design doesn't build nodes at all: keep the values in a plain Python list. Every required operation already exists as a list method.\n\n`data = []` - nothing stored yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "MyLinkedList",
              items: [
                { name: "data", value: "[]" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "addAtHead(1): insert at 0",
          body:
            "`insert(0, val)` puts 1 at the front and shifts everything else right - here there is nothing to shift.\n\n`data = [1]`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1],
              states: { 0: "active" },
              caption: "index 0 is the head",
            },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "addAtTail(3): append",
          body:
            "`append` places 3 after the last element - cheap when the list has spare capacity.\n\n`data = [1, 3]`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 3],
              states: { 1: "active" },
              caption: "index 1 is the tail",
            },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "addAtIndex(1, 2): bounds first",
          body:
            "Before touching anything, the guard: `0 <= index <= len(data)` gives `0 <= 1 <= 2` - true, so the insert is allowed. (`index = 3` would append; `index = 4` would be silently ignored.)\n\nThe slot to fill is between 1 and 3.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "len(data)", value: "2" },
                { name: "0 <= 1 <= 2", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Insert 2 → [1, 2, 3]",
          body:
            "`insert(1, 2)` drops 2 into slot 1 and pushes 3 one slot right.\n\nCorrect - but that shifting is the hidden O(n) cost of the array design.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 2, 3],
              states: { 1: "found" },
              caption: "3 shifted right to make room",
            },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "get(1): check the bounds",
          body:
            "`get` must answer `-1` for invalid indexes, so check `0 <= 1 < 3` first - it passes.\n\nOnly now may we read.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "len(data)", value: "3" },
                { name: "0 <= 1 < 3", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read data[1] = 2",
          body:
            "The bounds check passed, so the value is simply `data[1] = 2` - one index operation, the part the array does best.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 2, 3],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "deleteAtIndex(1): bounds first",
          body:
            "Same guard, stricter upper bound: `0 <= 1 < 3` - true. The node holding 2 is the one at index 1.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "len(data)", value: "3" },
                { name: "0 <= 1 < 3", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Delete → [1, 3]",
          body:
            "`del data[1]` removes 2 and 3 slides left into slot 1.\n\nCompare the two rows: the values are the same, but every index after the hole changed.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 2, 3],
              states: { 1: "out" },
            },
            {
              kind: "array",
              label: "after",
              values: [1, 3],
              states: { 1: "active" },
              caption: "3 moved from index 2 to index 1",
            },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "get(1) again: bounds",
          body:
            "Now `len(data) = 2`, so the check is `0 <= 1 < 2` - still valid.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 3],
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "len(data)", value: "2" },
                { name: "0 <= 1 < 2", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "`data[1]` is now 3 - the value that slid left during the delete. The whole example ran with no node bookkeeping at all.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [1, 3],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "last get(1) · full output: [null, null, null, null, 2, null, 3]" },
          ],
        },
      ],
    },
    {
      id: "singly-linked",
      name: "Singly linked list",
      tagline: "Real nodes with one next pointer, a dummy head and a size counter - every op walks from the front.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = Node(0); size = 0        # dummy.next is the real head",
        "prev(i): node = dummy; repeat i times: node = node.next",
        "get(i): if not 0 <= i < size: return -1",
        "        return prev(i).next.val",
        "addAtHead(v): addAtIndex(0, v)",
        "addAtTail(v): addAtIndex(size, v)",
        "addAtIndex(i, v): if 0 <= i <= size:",
        "    p = prev(i); p.next = Node(v, p.next); size += 1",
        "deleteAtIndex(i): if 0 <= i < size:",
        "    p = prev(i); p.next = p.next.next; size -= 1",
      ],
      code: `class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt

class MyLinkedList:
    def __init__(self):
        self.dummy = Node(0)
        self.size = 0

    def _prev(self, index):
        node = self.dummy
        for _ in range(index):
            node = node.next
        return node

    def get(self, index):
        if 0 <= index < self.size:
            return self._prev(index).next.val
        return -1

    def addAtHead(self, val):
        self.addAtIndex(0, val)

    def addAtTail(self, val):
        self.addAtIndex(self.size, val)

    def addAtIndex(self, index, val):
        if 0 <= index <= self.size:
            prev = self._prev(index)
            prev.next = Node(val, prev.next)
            self.size += 1

    def deleteAtIndex(self, index):
        if 0 <= index < self.size:
            prev = self._prev(index)
            prev.next = prev.next.next
            self.size -= 1`,
      steps: [
        {
          title: "Dummy head + size",
          body:
            "A linked list has no `data[i]` - every operation starts with a walk. Two design choices keep the code short: a **dummy node** in front of the real head, so 'insert before the head' is the same splice as anywhere else, and a `size` counter, so bounds checks never walk.\n\nIn the diagrams the dummy is drawn as the first node.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy"],
              pointers: [{ name: "dummy", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dummy.next", value: "None" },
                { name: "size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "addAtHead(1): delegate",
          body:
            "`addAtHead` is just `addAtIndex(0, val)`. `prev(0)` walks zero hops, so the dummy itself is the node before the insertion point.\n\nThe new node lands directly after it.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1],
              states: { 1: "found" },
              pointers: [
                { name: "dummy", index: 0 },
                { name: "prev", index: 0 },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "addAtTail(3): delegate",
          body:
            "`addAtTail` is `addAtIndex(size, val)`. With one real node, `prev(1)` takes one hop: dummy → node(1).\n\nSplice 3 after it - that is the tail.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 3],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "addAtIndex(1, 2): bounds",
          body:
            "The guard is `0 <= index <= size` → `0 <= 1 <= 2` - true. LeetCode says an index **greater than** size must be ignored, while `index == size` appends - this one check covers both.\n\nThe walk length will be exactly `index = 1` hops.",
          pseudoLine: 7,
          codeLine: 28,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 3],
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "size", value: "2" },
                { name: "0 <= 1 <= 2", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Walk 1 hop: prev = node(1)",
          body:
            "`_prev` starts at the dummy and follows `next` exactly `index` times. After the hop we stand on the node holding 1 - the node before position 1.\n\nHad index been 0, we would still stand on a node (the dummy). No special case.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 3],
              states: { 1: "visited" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "vars", items: [{ name: "hops", value: "1 / 1" }] },
          ],
        },
        {
          title: "Splice 2 in → [1, 2, 3]",
          body:
            "`prev.next = Node(2, prev.next)`: the new node steals 3 as its successor, then prev points at it. Two pointers touched, no shifting.\n\n`size` becomes 3.",
          pseudoLine: 8,
          codeLine: 30,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 2, 3],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "get(1): bounds",
          body:
            "`get` rejects invalid indexes first: `0 <= 1 < 3` - true.\n\nNext it needs the node *before* index 1 - the same walk as before.",
          pseudoLine: 3,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 2, 3],
              pointers: [{ name: "index 1", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "size", value: "3" },
                { name: "0 <= 1 < 3", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read _prev(1).next.val = 2",
          body:
            "One hop from the dummy lands on node(1); its successor holds 2.\n\n`_prev(index).next` is exactly the index-th node - so the value is 2.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 2, 3],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "deleteAtIndex(1): bounds",
          body:
            "Deletion uses a strict bound: `0 <= 1 < 3` - true. (Index 3 would be rejected here, unlike `addAtIndex`.)",
          pseudoLine: 9,
          codeLine: 34,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 2, 3],
              pointers: [{ name: "index 1", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "size", value: "3" },
                { name: "0 <= 1 < 3", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Walk 1 hop: prev = node(1)",
          body: "Same walk, same target: the node before index 1.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 2, 3],
              states: { 1: "visited" },
              pointers: [{ name: "prev", index: 1 }],
            },
          ],
        },
        {
          title: "Unlink 2 → [1, 3]",
          body:
            "`prev.next = prev.next.next` makes 1 point straight at 3, so 2 becomes unreachable and is garbage-collected.\n\nNo shifting - and 3 never moved in memory, which the array approach could not say.",
          pseudoLine: 10,
          codeLine: 36,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 3],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "2" },
                { name: "size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "get(1) → 3",
          body:
            "Bounds `0 <= 1 < 2` - true; one hop to node(1); its successor value is 3, the value now at index 1.\n\nEvery operation walked at most `index` nodes - the dummy made insert and delete uniform.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["dummy", 1, 3],
              states: { 2: "found" },
              pointers: [{ name: "prev", index: 1 }],
            },
            {
              kind: "vars",
              items: [{ name: "returned", value: "3", state: "found" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "last get(1) · full output: [null, null, null, null, 2, null, 3]" },
          ],
        },
      ],
    },
    {
      id: "doubly-linked",
      name: "Doubly linked with two sentinels",
      tagline: "Prev and next pointers plus head/tail sentinels - walk from whichever end is closer.",
      time: "O(n) · O(min(i, n-i)) per op",
      space: "O(n)",
      pseudocode: [
        "head, tail = Node(0), Node(0)      # sentinels at both ends",
        "head.next, tail.prev = tail, head",
        "size = 0",
        "nodeAt(i): walk from head.next (i steps) or tail.prev (size-1-i steps), whichever is shorter",
        "get(i): if 0 <= i < size: return nodeAt(i).val",
        "         return -1",
        "addAtHead(v): addAtIndex(0, v)",
        "addAtTail(v): addAtIndex(size, v)",
        "addAtIndex(i, v): if 0 <= i <= size:",
        "    succ = tail if i == size else nodeAt(i)",
        "    link a new node between succ.prev and succ; size += 1",
        "deleteAtIndex(i): if 0 <= i < size:",
        "    node = nodeAt(i); unlink it; size -= 1",
      ],
      code: `class Node:
    def __init__(self, val, prev=None, nxt=None):
        self.val, self.prev, self.next = val, prev, nxt

class MyLinkedList:
    def __init__(self):
        self.head, self.tail = Node(0), Node(0)
        self.head.next, self.tail.prev = self.tail, self.head
        self.size = 0

    def _node(self, index):
        if index < self.size // 2:
            node = self.head.next
            for _ in range(index):
                node = node.next
        else:
            node = self.tail.prev
            for _ in range(self.size - 1 - index):
                node = node.prev
        return node

    def get(self, index):
        if 0 <= index < self.size:
            return self._node(index).val
        return -1

    def addAtHead(self, val):
        self.addAtIndex(0, val)

    def addAtTail(self, val):
        self.addAtIndex(self.size, val)

    def addAtIndex(self, index, val):
        if 0 <= index <= self.size:
            succ = self.tail if index == self.size else self._node(index)
            node = Node(val, succ.prev, succ)
            succ.prev.next = node
            succ.prev = node
            self.size += 1

    def deleteAtIndex(self, index):
        if 0 <= index < self.size:
            node = self._node(index)
            node.prev.next = node.next
            node.next.prev = node.prev
            self.size -= 1`,
      steps: [
        {
          title: "Two sentinels, size 0",
          body:
            "Add a `prev` link to every node and keep **two** sentinels: `head` before the first node and `tail` after the last. Insert and delete become the same four assignments at any position - and with `prev` we can walk from whichever end is closer.\n\nEmpty list: `head ↔ tail`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", "tail"],
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "0" }] },
          ],
        },
        {
          title: "addAtHead(1)",
          body:
            "Delegates to `addAtIndex(0, 1)`. When `index == size`, the successor is the tail sentinel, so the node is linked between `tail.prev` (= head) and tail.\n\n`head ↔ 1 ↔ tail`.",
          pseudoLine: 7,
          codeLine: 28,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, "tail"],
              states: { 1: "found" },
              pointers: [
                { name: "head", index: 0 },
                { name: "tail", index: 2 },
              ],
            },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "addAtTail(3)",
          body:
            "`addAtIndex(size, 3)` - again the successor is the tail, so the node goes right before it.\n\n`head ↔ 1 ↔ 3 ↔ tail`.",
          pseudoLine: 8,
          codeLine: 31,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 3, "tail"],
              states: { 2: "found" },
              pointers: [{ name: "tail", index: 3 }],
            },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "addAtIndex(1, 2): bounds",
          body:
            "`0 <= 1 <= 2` - true. The successor is the node currently at index 1 - but which way do we walk to find it?",
          pseudoLine: 9,
          codeLine: 34,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 3, "tail"],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "size", value: "2" },
                { name: "size // 2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Walk from the tail: 0 hops",
          body:
            "Compare `index` with `size // 2 = 1`: `1 < 1` is false, so walk **backward** from `tail.prev`. The distance is `size - 1 - index = 2 - 1 - 1 = 0` - we are already on 3, the node at index 1.\n\nForward from the head would have taken 1 hop; this took none.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 3, "tail"],
              states: { 2: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index < size // 2", value: "1 < 1 → no" },
                { name: "hops = size-1-index", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Create and link 2",
          body:
            "`succ` is 3, so `prev = succ.prev` is 1. `Node(2, prev=1, next=3)` is born already wired to both neighbors, then the two existing pointers are patched: `1.next = 2` and `3.prev = 2`.\n\nFour assignments, zero shifting.",
          pseudoLine: 11,
          codeLine: 36,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 2, 3, "tail"],
              states: { 3: "found" },
              pointers: [{ name: "succ", index: 3 }],
            },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "get(1): bounds",
          body:
            "`0 <= 1 < 3` - true. `size // 2 = 1`, so index 1 sits exactly on the boundary: either direction is one hop, and the code walks backward when `index < size // 2` is false.",
          pseudoLine: 5,
          codeLine: 23,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 2, 3, "tail"],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "size", value: "3" },
                { name: "size // 2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Backward from tail: 1 hop → 2",
          body:
            "Start at `tail.prev = 3` and walk `size - 1 - index = 3 - 1 - 1 = 1` step back.\n\nLand on 2. Forward from the head would also have been 1 hop - the walk never exceeds `size // 2`.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 2, 3, "tail"],
              states: { 3: "visited", 2: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "backward" },
                { name: "hops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Read .val = 2",
          body: "`_node(1)` returned the node holding 2, so `get` returns its value: 2.",
          pseudoLine: 5,
          codeLine: 24,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 2, 3, "tail"],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "2", state: "found" }] },
          ],
        },
        {
          title: "deleteAtIndex(1): walk to 2",
          body:
            "Bounds `0 <= 1 < 3` - true. `1 < size // 2 = 1` is false again, so start at 3 and walk `3 - 1 - 1 = 1` step back to 2.",
          pseudoLine: 12,
          codeLine: 43,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 2, 3, "tail"],
              states: { 3: "visited", 2: "compare" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "0 <= 1 < 3", value: "yes", state: "found" },
                { name: "hops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Unlink 2 → [1, 3]",
          body:
            "`node.prev.next = node.next` and `node.next.prev = node.prev` - both neighbors close ranks. `size` drops to 2.\n\nNothing shifts: only two pointers changed.",
          pseudoLine: 13,
          codeLine: 44,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 3, "tail"],
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "2" },
                { name: "size", value: "2" },
              ],
            },
          ],
        },
        {
          title: "get(1) → 3",
          body:
            "`0 <= 1 < 2` - true. `1 < size // 2 = 1` is false, so start at `tail.prev = 3`: `size - 1 - index = 0` hops. Return 3.\n\nEvery operation did at most `size // 2` hops - the payoff of the doubly linked list.",
          pseudoLine: 5,
          codeLine: 24,
          visual: [
            {
              kind: "list",
              label: "MyLinkedList",
              nodes: ["head", 1, 3, "tail"],
              states: { 2: "found" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "returned", value: "3", state: "found" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "last get(1) · full output: [null, null, null, null, 2, null, 3]" },
          ],
        },
      ],
    },
  ],
};
