import type { Lesson } from "../../lib/types";

export const insertIntoSortedCircularList: Lesson = {
  question: 708,
  statement:
    "Given a node `head` of a sorted **circular** linked list (every node points to the next, and the last one points back to the first) and an integer `insertVal`, insert `insertVal` so the list stays sorted, and return the given node. The given node may point anywhere in the circle, and `head` may be `None` (an empty list).",
  example: {
    input: "head = [3, 4, 1] (circular), insertVal = 2",
    output: "[3, 4, 1, 2]",
    explanation:
      "Reading from head: 3 → 4 → 1 → back to 3. The circle is sorted (4 → 1 is the wrap edge). 2 fits between 1 and 3, so it is inserted there.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "collect-sort-rebuild",
      name: "Collect + sort + rebuild",
      tagline: "Copy every value out, append the new one, sort, and build a fresh circle.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if head is None: return a single node pointing to itself",
        "values, curr = [], head",
        "repeat: values.append(curr.val); curr = curr.next   until curr is head",
        "values.append(insertVal)",
        "values.sort()",
        "rebuild a circle from values in order",
        "return any node of the new circle",
      ],
      code: `def insert(head, insertVal):
    if not head:
        node = Node(insertVal)
        node.next = node
        return node
    values, curr = [], head
    while True:
        values.append(curr.val)
        curr = curr.next
        if curr == head:
            break
    values.append(insertVal)
    values.sort()
    first = Node(values[0])
    curr = first
    for v in values[1:]:
        curr.next = Node(v)
        curr = curr.next
    curr.next = first
    return first`,
      steps: [
        {
          title: "The circle 3 → 4 → 1",
          body:
            "Follow the return arrow: 3 → 4 → 1 → 3. The laziest design ignores the links entirely - copy every value out, let Python sort, then rebuild a fresh circle.\n\nFirst the empty-circle guard. `head` is given, so we skip it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "insertVal", value: "2" }] },
          ],
        },
        {
          title: "Collect 3 → values = [3]",
          body: "Walk the circle and append each value. We start on 3, then the pointer moves to 4.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 0: "visited" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "array", label: "values", values: [3] },
          ],
        },
        {
          title: "Collect 4 → [3, 4]",
          body:
            "Next value 4 - appended. Nothing is compared, the circle's order is simply copied as it is.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "array", label: "values", values: [3, 4] },
          ],
        },
        {
          title: "Collect 1, then curr is head again",
          body:
            "Append 1 and step to the next node - which is head. One full lap is done, so `break`.\n\n`values = [3, 4, 1]`, in visit order, not sorted order.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "array", label: "values", values: [3, 4, 1] },
          ],
        },
        {
          title: "Append insertVal → [3, 4, 1, 2]",
          body: "Just add the value we came to insert at the end of the collected values - order does not matter yet.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [3, 4, 1, 2],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Sort → [1, 2, 3, 4]",
          body:
            "`values.sort()` fixes the order in one call. Now every value is in ascending order - the expensive part of this approach.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "array", label: "before", values: [3, 4, 1, 2] },
            {
              kind: "array",
              label: "after",
              values: [1, 2, 3, 4],
              states: { 1: "found" },
              caption: "2 landed exactly where it belongs",
            },
          ],
        },
        {
          title: "Rebuild the circle",
          body:
            "Create one node per value and chain them: 1 → 2 → 3 → 4, then close the circle with 4 → 1. The original nodes are thrown away - that is the real cost of this approach.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "rebuilt",
              nodes: [1, 2, 3, 4],
              cycleTo: 0,
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "nodes created", value: "4" }] },
          ],
        },
        {
          title: "Return a node → [1, 2, 3, 4]",
          body:
            "Return the first node. Read from it, the circle prints [1, 2, 3, 4] - the same circular list as [3, 4, 1, 2], because a circle has no fixed start.\n\nO(n log n) time and n extra nodes just to insert one value.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "rebuilt",
              nodes: [1, 2, 3, 4],
              cycleTo: 0,
              states: { 0: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4]",
              sub: "≡ [3, 4, 1, 2] read from the old head",
            },
          ],
        },
      ],
    },
    {
      id: "find-min-then-walk",
      name: "Find the minimum, then walk",
      tagline: "The sorted circle starts at its minimum - find it, then walk forward to the insertion gap.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if head is None: return a single node pointing to itself",
        "smallest, curr = head, head.next",
        "while curr != head:",
        "    if curr.val < smallest.val: smallest = curr",
        "    curr = curr.next",
        "prev = smallest",
        "while prev.next.val < insertVal and prev.next != smallest:",
        "    prev = prev.next",
        "if insertVal < smallest.val: prev = node just before smallest",
        "prev.next = Node(insertVal, prev.next)",
        "return head",
      ],
      code: `def insert(head, insertVal):
    if not head:
        node = Node(insertVal)
        node.next = node
        return node
    smallest, curr = head, head.next
    while curr != head:
        if curr.val < smallest.val:
            smallest = curr
        curr = curr.next
    prev = smallest
    while prev.next.val < insertVal and prev.next != smallest:
        prev = prev.next
    if insertVal < smallest.val:            # smaller than everything: go before min
        while prev.next != smallest:
            prev = prev.next
    prev.next = Node(insertVal, prev.next)
    return head`,
      steps: [
        {
          title: "Start the minimum scan",
          body:
            "The sorted circle starts at its minimum: right after the wrap edge every value only grows. Find that minimum first, then walk forward to the first value bigger than `insertVal`.\n\nStart with `smallest = 3` (head) and `curr = 4`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              pointers: [
                { name: "smallest", index: 0 },
                { name: "curr", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "3" },
                { name: "curr", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 < 3? No",
          body:
            "Compute the comparison before deciding anything: `4 < 3` is false, so `smallest` stays on 3. Then `curr` advances to 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "smallest", index: 0 },
                { name: "curr", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "4 < 3", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "1 < 3? Yes → smallest = 1",
          body:
            "`1 < 3` is true, so the smallest node becomes 1. `curr` moves on to 3 - which is head, so the loop ends.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 2: "found" },
              pointers: [{ name: "smallest", index: 2 }],
            },
            { kind: "vars", items: [{ name: "1 < 3", value: "yes", state: "found" }, { name: "smallest", value: "1" }] },
          ],
        },
        {
          title: "prev = smallest = 1",
          body:
            "The minimum is known, so position `prev` there. The next walk starts at the beginning of sorted order: 1 → 3 → 4 → 1 ...",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              pointers: [{ name: "prev", index: 2 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "node(1)" }] },
          ],
        },
        {
          title: "next is 3: 3 < 2? No → stop",
          body:
            "Compute `prev.next.val < insertVal`: `3 < 2` is false - the walk stops. 2 belongs exactly between 1 and 3.\n\nThe second condition `prev.next != smallest` matters when `insertVal` is bigger than every value: the walk would pass the wrap edge and come back to `smallest`, where it stops and inserts before it.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 2: "active", 0: "compare" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "prev.next", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "3 < 2", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Insert 2 between 1 and 3",
          body:
            "`prev.next = Node(2, 3)` - the new node takes 3 as its successor and 1 points at it.\n\nCircle: 3 → 4 → 1 → 2 → 3, still sorted (the only descent is 4 → 1). The `if` above covers the opposite extreme: a value smaller than the minimum stops the walk immediately, so `prev` is carried around to the node just before the minimum first.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1, 2],
              cycleTo: 0,
              states: { 3: "found" },
              pointers: [{ name: "prev", index: 2 }],
            },
            { kind: "vars", items: [{ name: "inserted", value: "2" }] },
          ],
        },
        {
          title: "Return head → [3, 4, 1, 2]",
          body:
            "The original head is untouched, so return it. Two linear passes, no extra nodes - but we walked the circle twice.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1, 2],
              cycleTo: 0,
              states: { 0: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 1, 2]",
              sub: "O(n) time · O(1) space · two passes",
            },
          ],
        },
      ],
    },
    {
      id: "single-pass",
      name: "Single pass",
      tagline: "Check each edge once: a normal gap, the wrap edge, or a full lap of equal values.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if head is None: return a single node pointing to itself",
        "curr = head",
        "while True:",
        "    if curr.val <= insertVal <= curr.next.val: break      # normal gap",
        "    if curr.val > curr.next.val:                          # wrap edge (max → min)",
        "        if insertVal >= curr.val or insertVal <= curr.next.val: break",
        "    curr = curr.next",
        "    if curr == head: break                               # full lap: all equal",
        "curr.next = Node(insertVal, curr.next)",
        "return head",
      ],
      code: `def insert(head, insertVal):
    if not head:
        node = Node(insertVal)
        node.next = node
        return node
    curr = head
    while True:
        if curr.val <= insertVal <= curr.next.val:
            break
        if curr.val > curr.next.val:              # wrap edge: max -> min
            if insertVal >= curr.val or insertVal <= curr.next.val:
                break
        curr = curr.next
        if curr == head:                          # full lap: all values equal
            break
    curr.next = Node(insertVal, curr.next)
    return head`,
      steps: [
        {
          title: "Check edges one at a time",
          body:
            "Walk the circle edge by edge. On each edge `curr → curr.next` there are exactly two ways 2 can belong:\n- it fits **between** the values: `curr.val <= 2 <= curr.next.val`;\n- the edge is the **wrap** (`curr.val > curr.next.val`, max back to min) and 2 lies outside the whole range: `2 >= curr.val` or `2 <= curr.next.val`.\n\nStart at head: `curr = 3`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "insertVal", value: "2" }] },
          ],
        },
        {
          title: "Edge 3 → 4: 2 does not fit",
          body:
            "Compute `3 <= 2 <= 4`: the first half `3 <= 2` is already false → no. The edge is ascending (3 < 4), so it is not the wrap edge either.\n\nMove `curr` to 4.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "edge", value: "3 → 4" }, { name: "3 ≤ 2 ≤ 4", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Edge 4 → 1 is the wrap edge",
          body:
            "Compute `4 <= 2 <= 1`: false again. But now look at the edge itself: `4 > 1` is true - this is the wrap edge, the only descending edge in a sorted circle.\n\nThat makes it the other candidate position.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "4 > 1", value: "wrap edge", state: "found" }] },
          ],
        },
        {
          title: "2 ≥ 4? No. 2 ≤ 1? No → move",
          body:
            "On the wrap edge, check the outside range - both comparisons are computed first: `2 >= 4` is no, `2 <= 1` is no.\n\nSo 2 does not belong here either: it is between 1 and 3, not between 4 and 1. Move `curr` to 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "curr", index: 1 },
                { name: "next", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 ≥ 4", value: "no", state: "muted" },
                { name: "2 ≤ 1", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Edge 1 → 3: 1 ≤ 2 ≤ 3 ✓",
          body:
            "Compute `1 <= 2 <= 3`: both halves are true → break. This is the gap: the circle is ascending here and 2 fits inside.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1],
              cycleTo: 0,
              states: { 2: "active", 0: "compare" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "edge", value: "1 → 3" }, { name: "1 ≤ 2 ≤ 3", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Splice 2 after 1",
          body:
            "`curr.next = Node(2, curr.next)` puts 2 between 1 and 3.\n\nCircle: 3 → 4 → 1 → 2 → 3 - still exactly one descent, 4 → 1.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1, 2],
              cycleTo: 0,
              states: { 3: "found" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "inserted", value: "2" }] },
          ],
        },
        {
          title: "Return head → [3, 4, 1, 2]",
          body:
            "Return the given node. At most one lap, no extra nodes: O(n) time, O(1) space.\n\nSafety net: if every value were equal, neither check could fire - the `curr == head` guard after the move ends the lap and inserts anyway.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [3, 4, 1, 2],
              cycleTo: 0,
              states: { 0: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 1, 2]",
              sub: "O(n) time · O(1) space · one pass",
            },
          ],
        },
      ],
    },
  ],
};
