import type { Lesson } from "../../lib/types";

export const flattenMultilevelList: Lesson = {
  question: 430,
  statement:
    "You are given the head of a doubly linked list where some nodes also point to a separate doubly linked child list via `child`. Flatten the list so that every node sits on one level: a child list is spliced in right after its parent node, and the child's own children are flattened first (depth-first). All `child` pointers become `null`.",
  example: {
    input: "head = [1,2,3,4,5,6,null,null,null,7,8,9,10,null,null,11,12]",
    output: "[1,2,3,7,8,11,12,9,10,4,5,6]",
    explanation:
      "The main list is 1→2→3→4→5→6, node 3 has the child list 7→8→9→10 and node 8 has the child list 11→12. Flattening inlines them depth-first.",
  },
  tags: ["Linked List", "Depth-First Search", "Doubly-Linked List"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect values, rebuild",
      tagline: "Walk the multilevel structure depth-first into a plain list of values, then build a brand-new flat list from it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "def walk(node):",
        "    while node:",
        "        values.append(node.val)",
        "        if node.child: walk(node.child)",
        "        node = node.next",
        "walk(head)",
        "nodes = [Node(v) for v in values]",
        "for a, b in zip(nodes, nodes[1:]):",
        "    a.next = b; b.prev = a",
        "return nodes[0] if nodes else None",
      ],
      code: `def flatten(head):
    values = []
    def walk(node):
        while node:
            values.append(node.val)
            if node.child:
                walk(node.child)
            node = node.next
    walk(head)
    nodes = [Node(v) for v in values]
    for a, b in zip(nodes, nodes[1:]):
        a.next = b
        b.prev = a
    return nodes[0] if nodes else None`,
      steps: [
        {
          title: "Three lists stitched by child",
          body:
            "The input is not one list: three doubly linked lists are joined by `child` pointers - main `1→2→3→4→5→6`, `3.child = 7→8→9→10`, and `8.child = 11→12`. In the serialization the `null` runs separate those child lists.\n\nA depth-first walk visits them exactly in flatten order: move forward, but when a node has a child, finish the entire child list before continuing.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], pointers: [{ name: "node", index: 0 }] },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10] },
            { kind: "list", label: "8.child", nodes: [11, 12] },
          ],
        },
        {
          title: "At 3: child = 7 → dive",
          body:
            "`walk` appends 1, 2, 3 while moving along the main list. At 3 the check `if node.child` looks up 7 - not None - so the decision is to recurse instead of following `next`.\n\nLookups come before decisions: child = 7, therefore dive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "values", value: "[1, 2, 3]" }, { name: "node.child", value: "7", state: "found" }] },
          ],
        },
        {
          title: "walk(7): collect 7 and 8",
          body:
            "The recursive call walks the child list: append 7, then 8. At 8 the check fires again - `8.child = 11` - so this loop pauses and dives one level deeper.\n\nValues: `[1, 2, 3, 7, 8]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "visited", 1: "active" } },
            { kind: "list", label: "8.child", nodes: [11, 12], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "values", value: "[1, 2, 3, 7, 8]" }, { name: "8.child", value: "11", state: "found" }] },
          ],
        },
        {
          title: "walk(11): collect 11 and 12",
          body:
            "Innermost call: append 11, follow `next`, append 12. `12.next` and `12.child` are both None, so the while loop ends and this call returns.\n\nValues: `[1, 2, 3, 7, 8, 11, 12]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "list", label: "8.child", nodes: [11, 12], states: { 0: "visited", 1: "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "walk(11)", args: "at 12", state: "returning" },
                { name: "walk(7)", args: "at 8", state: "waiting" },
                { name: "walk(1)", args: "at 3", state: "waiting" },
              ],
            },
            { kind: "array", label: "values", values: [1, 2, 3, 7, 8, 11, 12] },
          ],
        },
        {
          title: "Back up: collect 9 and 10",
          body:
            "Control returns to walk(7)'s loop at `node = 8.next = 9`: append 9, then 10. `10.next` is None, so walk(7) returns too.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "array", label: "values", values: [1, 2, 3, 7, 8, 11, 12, 9, 10] },
          ],
        },
        {
          title: "Back to the main list: 4, 5, 6",
          body:
            "The outermost loop resumes at `3.next = 4` and appends 4, 5, 6. No node has a child left, so the walk ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "array", label: "values", values: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6] },
          ],
        },
        {
          title: "Twelve values in flatten order",
          body:
            "`values` = `[1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]` - exactly the expected output order, with the multilevel shape dissolved into a flat sequence.\n\nNow `[Node(v) for v in values]` creates 12 fresh nodes with no pointers set yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "values", values: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6] },
            { kind: "vars", items: [{ name: "nodes", value: "12 fresh Node objects", state: "new" }] },
          ],
        },
        {
          title: "Stitch next and prev together",
          body:
            "`zip(nodes, nodes[1:])` yields consecutive pairs `(a, b)`. Each iteration sets `a.next = b` **and** `b.prev = a`, so eleven iterations build the whole doubly linked chain. A doubly linked list needs both directions - one assignment alone would only give a singly linked list.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "rebuilt list",
              nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs linked", value: "11" }] },
          ],
        },
        {
          title: "Return the new head",
          body:
            "`nodes[0] if nodes else None` returns node 1 - the head of the flattened list. The walk touched each node once and the rebuild did O(n) linking: O(n) time, O(n) extra space for `values` and `nodes`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "list", label: "flattened", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6] },
            { kind: "answer", label: "return", value: "[1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]", sub: "head is node 1" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Recursion becomes an explicit stack: push next, push child, and pop builds the flat list in order.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = [head] if head else []",
        "dummy = Node(0); tail = dummy",
        "while stack:",
        "    node = stack.pop()",
        "    tail.next = node; node.prev = tail; tail = node",
        "    if node.next: stack.append(node.next)",
        "    if node.child: stack.append(node.child); node.child = None",
        "tail.next = None",
        "return dummy.next",
      ],
      code: `def flatten(head):
    stack = [head] if head else []
    dummy = Node(0)
    tail = dummy
    while stack:
        node = stack.pop()
        tail.next = node
        node.prev = tail
        tail = node
        if node.next:
            stack.append(node.next)
        if node.child:
            stack.append(node.child)
            node.child = None
    tail.next = None
    return dummy.next`,
      steps: [
        {
          title: "Stack starts with the head",
          body:
            "Recursion can be replaced by an explicit stack. Push `head`; every pop becomes the next node of the output, while the nodes still to visit wait on the stack.\n\n`dummy` and `tail` build a fresh list: `tail` always points at its last node, and `dummy.next` will be the new head.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], pointers: [{ name: "pushed", index: 0 }] },
            { kind: "vars", items: [{ name: "tail", value: "dummy" }] },
          ],
        },
        {
          title: "Pop 1 → link it; push 2",
          body:
            "`stack.pop()` gives 1. Link it after the tail: `tail.next = 1`, `1.prev = tail`, then `tail = 1`. Finally `1.next = 2` is pushed so it is processed next.\n\nStack after: `[2]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "list", label: "output so far", nodes: [1], states: { 0: "found" } },
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Pop 2 → link it; push 3",
          body:
            "Same pattern: append 2 to the output (`1 → 2`) and push its successor 3. Stack after: `[3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "list", label: "output so far", nodes: [1, 2], states: { 1: "found" } },
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "Pop 3: push 4, then child 7",
          body:
            "Now the order matters. Node 3 has both `next = 4` and `child = 7`. Both are pushed - first `next`, then `child` - because a stack is LIFO: the last pushed is popped first.\n\nStack after: `[4, 7]` with 7 on top, so the whole child list is processed before 4.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "7", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "node.next", value: "4" }, { name: "node.child", value: "7", state: "found" }] },
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], states: { 2: "active" }, pointers: [{ name: "node", index: 2 }] },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop 7 → link it; push 8",
          body:
            "7 is spliced after 3 in the output (`1 → 2 → 3 → 7`) and its successor 8 is pushed. Stack: `[4, 8]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "8", state: "active" }], topLabel: "top" },
            { kind: "list", label: "output so far", nodes: [1, 2, 3, 7], states: { 3: "found" } },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Pop 8: push 9, then child 11",
          body:
            "Same rule as at 3: push `8.next = 9` first, then `8.child = 11`, so 11 ends up on top. Stack: `[4, 9, 11]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "9" }, { value: "11", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "node.next", value: "9" }, { name: "node.child", value: "11", state: "found" }] },
            { kind: "list", label: "8.child", nodes: [11, 12], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop 11 and 12",
          body:
            "Pop 11 → output `... 8 → 11`, push 12. Pop 12 → output `... 11 → 12`; 12 has no next. Stack: `[4, 9]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "9", state: "active" }], topLabel: "top" },
            { kind: "list", label: "output so far", nodes: [1, 2, 3, 7, 8, 11, 12], states: { 6: "found" } },
            { kind: "list", label: "8.child", nodes: [11, 12], states: { 0: "visited", 1: "visited" } },
          ],
        },
        {
          title: "Pop 9 and 10",
          body:
            "The stack now hands back the rest of 3's child list: pop 9 → push 10; pop 10. Output: `... 12 → 9 → 10`. Stack: `[4]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4", state: "active" }], topLabel: "top" },
            { kind: "list", label: "output so far", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10], states: { 8: "found" } },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 2: "visited", 3: "visited" } },
          ],
        },
        {
          title: "Pop 4, 5, 6",
          body:
            "The main list resumes: pop 4 → push 5; pop 5 → push 6; pop 6. The output grows to all 12 nodes and the stack empties.\n\nEvery node was pushed once and popped once - O(n) work.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "list", label: "output", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6], states: { 11: "found" } },
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], states: { 3: "visited", 4: "visited", 5: "visited" } },
          ],
        },
        {
          title: "Cut the tail and return",
          body:
            "`tail.next = None` seals the output list - the old node 6 could still carry a stale pointer - and `dummy.next` is returned.\n\nTime O(n); space O(n), since the stack can hold a whole level of pending successors.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "list", label: "flattened", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6] },
            { kind: "answer", label: "return", value: "[1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-splice",
      name: "In-place splice",
      tagline: "No stack, no new list: when curr has a child, find the child's tail and splice it between curr and curr.next.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "curr = head",
        "while curr:",
        "    if curr.child:",
        "        curr_next = curr.next",
        "        curr.child.prev = curr",
        "        curr.next = curr.child",
        "        last_child = curr",
        "        while last_child.next: last_child = last_child.next",
        "        if curr_next: last_child.next = curr_next; curr_next.prev = last_child",
        "        curr.child = None",
        "    curr = curr.next",
        "return head",
      ],
      code: `def flatten(head):
    curr = head
    while curr:
        if curr.child:
            curr_next = curr.next
            curr.child.prev = curr
            curr.next = curr.child
            last_child = curr
            while last_child.next:
                last_child = last_child.next
            if curr_next:
                last_child.next = curr_next
                curr_next.prev = last_child
            curr.child = None
        curr = curr.next
    return head`,
      steps: [
        {
          title: "curr walks once, splicing in place",
          body:
            "No stack, no second list: when `curr` has a child, the child list is spliced directly between `curr` and `curr.next`. `curr` only ever moves forward.\n\nThis example needs two splices - at 3 (child `7→8→9→10`) and at 8 (child `11→12`).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "list", label: "main list", nodes: [1, 2, 3, 4, 5, 6], pointers: [{ name: "curr", index: 0 }] },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10] },
            { kind: "list", label: "8.child", nodes: [11, 12] },
          ],
        },
        {
          title: "At 3: child = 7",
          body:
            "The check `if curr.child` looks up 3's child: 7, not None. So the whole splice block runs instead of a plain step forward.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "list", label: "3.child", nodes: [7, 8, 9, 10], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "curr.child", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Save the old successor: curr_next = 4",
          body:
            "`curr.next` is about to be overwritten, so it is saved first: `curr_next = 4`. Without this, the rest of the main list would be lost.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 4, 5, 6],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "curr_next", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Attach the child: 3.next = 7, 7.prev = 3",
          body:
            "Two rewires make the child list the continuation of the main list: `7.prev = 3` first, then `3.next = 7`. The old edge 3→4 is replaced, but 4 is safe in `curr_next`.\n\nThe chain from 3 now runs `3 → 7 → 8 → 9 → 10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "list", label: "chain from 3", nodes: [3, 7, 8, 9, 10], states: { 0: "active" } },
            { kind: "list", label: "3.child (now inlined)", nodes: [7, 8, 9, 10], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "3.next", value: "7" }, { name: "7.prev", value: "3" }, { name: "curr_next", value: "4" }] },
          ],
        },
        {
          title: "Find the last child: walk to 10",
          body:
            "`last_child = curr` starts at 3, then `while last_child.next` follows the chain: 3 → 7 → 8 → 9 → 10, stopping when `next` is None.\n\nNote it passes 8 without entering 8's child - this walk only follows `next`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "chain from 3",
              nodes: [3, 7, 8, 9, 10],
              states: { 4: "active" },
              pointers: [{ name: "last_child", index: 4 }],
            },
            { kind: "vars", items: [{ name: "last_child", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Reconnect: 10.next = 4, 4.prev = 10",
          body:
            "`curr_next` is not None, so the tail of the child list is joined back to it: `10.next = 4` and `4.prev = 10`. The main list is whole again, with the child list inlined.\n\nFinally `curr.child = None` removes the now-duplicate child pointer.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "list", label: "main list", nodes: [1, 2, 3, 7, 8, 9, 10, 4, 5, 6], states: { 6: "found", 7: "compare" } },
            { kind: "vars", items: [{ name: "10.next", value: "4" }, { name: "4.prev", value: "10" }, { name: "3.child", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "curr = 7, then 8",
          body:
            "`curr = curr.next` moves onto 7. 7 has no child, so the loop just advances again - and lands on 8, whose `child` is 11. The same splice routine runs a second time.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 7, 8, 9, 10, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "curr", index: 4 }],
            },
            { kind: "list", label: "8.child", nodes: [11, 12], states: { 0: "active" } },
          ],
        },
        {
          title: "At 8: child = 11",
          body:
            "Lookup first: `curr.child` is 11, not None. Save `curr_next = 9`, then attach: `11.prev = 8` and `8.next = 11`.\n\nThe chain from 8 becomes `8 → 11 → 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "list", label: "chain from 8", nodes: [8, 11, 12], states: { 0: "active" } },
            { kind: "list", label: "8.child (now inlined)", nodes: [11, 12], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "curr_next", value: "9" }, { name: "8.next", value: "11" }, { name: "11.prev", value: "8" }] },
          ],
        },
        {
          title: "last_child walks to 12",
          body:
            "Starting at 8 and following `next`: 8 → 11 → 12. The walk stops at 12 because `12.next` is None.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "chain from 8",
              nodes: [8, 11, 12],
              states: { 2: "active" },
              pointers: [{ name: "last_child", index: 2 }],
            },
            { kind: "vars", items: [{ name: "last_child", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Reconnect: 12.next = 9, 9.prev = 12",
          body:
            "Join the child tail back to the saved successor: `12.next = 9` and `9.prev = 12`. Then `8.child = None`.\n\nEvery node now sits on one level: `1 2 3 7 8 11 12 9 10 4 5 6`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "list", label: "main list", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6], states: { 5: "found", 6: "found", 7: "compare" } },
            { kind: "vars", items: [{ name: "12.next", value: "9" }, { name: "9.prev", value: "12" }, { name: "8.child", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "curr sweeps the rest",
          body:
            "From 11 onwards `curr` visits 12, 9, 10, 4, 5, 6 - none has a child, so each iteration just advances. The while loop ends at None.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "main list",
              nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6],
              states: { 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "active" },
              pointers: [{ name: "curr", index: 11 }],
            },
          ],
        },
        {
          title: "Return head",
          body:
            "`head` was never moved - it is still node 1, now the head of the fully flattened list. Each node is visited a constant number of times: O(n) time, O(1) extra space.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "list", label: "flattened", nodes: [1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6] },
            { kind: "answer", label: "return", value: "[1, 2, 3, 7, 8, 11, 12, 9, 10, 4, 5, 6]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
