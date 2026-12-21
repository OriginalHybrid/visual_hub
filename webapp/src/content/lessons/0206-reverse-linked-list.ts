import type { Lesson } from "../../lib/types";

export const reverseLinkedList: Lesson = {
  question: 206,
  statement:
    "Given the `head` of a singly linked list, reverse the list and return the new head. Node values never change - only the `next` links may be rewired.",
  example: {
    input: "head = [1, 2, 3, 4, 5]",
    output: "[5, 4, 3, 2, 1]",
    explanation: "The same five nodes are relinked back to front.",
  },
  tags: ["Linked List", "Recursion"],
  approaches: [
    {
      id: "copy-values",
      name: "Copy values, reverse, write back",
      tagline: "Flatten the list into an array, reverse it, then overwrite each node with its new value.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "node = head",
        "while node:",
        "    values.append(node.val)",
        "    node = node.next",
        "values.reverse()",
        "node = head",
        "for v in values:",
        "    node.val = v",
        "    node = node.next",
        "return head",
      ],
      code: `def reverse_list(head):
    values = []
    node = head
    while node:
        values.append(node.val)
        node = node.next
    values.reverse()
    node = head
    for v in values:
        node.val = v
        node = node.next
    return head`,
      steps: [
        {
          title: "Walk the list, collecting values",
          body:
            "A linked list has no indexes, so the first move is to flatten it: `node` starts at `head` and every value it passes is appended to a plain Python list.\n\n`values` starts empty - watch it grow as the walk proceeds.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Append the first value: 1",
          body:
            "`node.val` is 1, so `values` becomes `[1]`. Only after the append does `node = node.next` run - one node at a time, never skipping.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "values", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "The walk ends: values = [1, 2, 3, 4, 5]",
          body:
            "The same two lines repeat for 2, 3, 4 and 5, then `node` becomes `None` and the `while` stops.\n\nEvery value now sits in an array, indexed 0 to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "node", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Reverse the array: [5, 4, 3, 2, 1]",
          body:
            "`values.reverse()` flips the array in place. Now position `i` holds exactly the value node `i` should end up with - node 0 gets 5, node 1 gets 4, and so on.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [5, 4, 3, 2, 1],
              caption: "what each node should hold, in order",
            },
          ],
        },
        {
          title: "Point node back at the head",
          body:
            "The walk ended at `None`, so reset `node = head` before writing. Reading is done - from here on we only overwrite `node.val`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "values", values: [5, 4, 3, 2, 1] },
          ],
        },
        {
          title: "First write: node 0 gets 5",
          body:
            "`for v in values` hands over 5 first: `node.val = 5`, then `node` moves on. Next round writes 4, then 3 - the loop does the whole rewrite.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [5, 2, 3, 4, 5],
              states: { 0: "found" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "array",
              label: "values",
              values: [5, 4, 3, 2, 1],
              pointers: [{ name: "v", index: 0 }],
            },
          ],
        },
        {
          title: "Return head → [5, 4, 3, 2, 1]",
          body:
            "After the loop every node holds its reversed value: `[5, 4, 3, 2, 1]`. `head` never changed - same nodes, new contents.\n\nShort and easy, but the extra array costs O(n) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[5, 4, 3, 2, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive",
      tagline: "Follow the list to its end, then relink each node on the way back up the call stack.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "def reverse(node):",
        "    if node is None or node.next is None:",
        "        return node",
        "    new_head = reverse(node.next)",
        "    node.next.next = node",
        "    node.next = None",
        "    return new_head",
      ],
      code: `def reverse_list(head):
    if head is None or head.next is None:
        return head
    new_head = reverse_list(head.next)
    head.next.next = head
    head.next = None
    return new_head`,
      steps: [
        {
          title: "Descend until the base case",
          body:
            "Each call peels one node and asks the rest of the list to reverse itself: `reverse(1)` waits on `reverse(2)`, which waits on `reverse(3)`...\n\nFive nodes means five stacked frames. The deepest one, `reverse(5)`, sees `5.next is None` and stops descending.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse", args: "node=5", state: "active" },
                { name: "reverse", args: "node=4", state: "waiting" },
                { name: "reverse", args: "node=3", state: "waiting" },
                { name: "reverse", args: "node=2", state: "waiting" },
                { name: "reverse", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 4: "active" },
            },
            { kind: "vars", items: [{ name: "depth", value: "5" }] },
          ],
        },
        {
          title: "Base case returns 5",
          body:
            "`reverse(5)` returns node 5 itself: the last node is the head of the reversed list. Its caller receives it as `new_head`.\n\nNothing is relinked yet - we are at the bottom of the stack.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse", args: "node=5 → return 5", state: "returning" },
                { name: "reverse", args: "node=4", state: "active" },
                { name: "reverse", args: "node=3", state: "waiting" },
                { name: "reverse", args: "node=2", state: "waiting" },
                { name: "reverse", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 4: "found" },
            },
            { kind: "vars", items: [{ name: "new_head", value: "5" }] },
          ],
        },
        {
          title: "Back in 4: 5.next = 4",
          body:
            "The first write of the unwind is `head.next.next = head`, which here means `5.next = 4`.\n\nCareful: 4 still points at 5, so for a moment 4 and 5 form a two-node cycle - drawn as a return arrow. The next line breaks it.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 3: "active", 4: "found" },
              pointers: [
                { name: "head", index: 3 },
                { name: "new_head", index: 4, tone: "mint" },
              ],
              cycleTo: 3,
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: "4" },
                { name: "head.next", value: "5" },
                { name: "5.next", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Break the old link: 4.next = None",
          body:
            "`head.next = None` cuts 4's forward link. The tail is now fully reversed: `5 → 4 → None`.\n\nOnly the nodes before 4 are left, and every remaining frame repeats exactly this pair of writes.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "reversed tail (from new_head)",
              nodes: [5, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "new_head", index: 0, tone: "mint" }],
            },
            {
              kind: "list",
              label: "still to reverse (from head)",
              nodes: [1, 2, 3, 4],
              states: { 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse", args: "node=4 → return 5", state: "returning" },
                { name: "reverse", args: "node=3", state: "active" },
                { name: "reverse", args: "node=2", state: "waiting" },
                { name: "reverse", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Same pair at 3, then at 2",
          body:
            "At 3: `4.next = 3`, then `3.next = None` → `5 → 4 → 3`. At 2: `3.next = 2`, then `2.next = None` → `5 → 4 → 3 → 2`.\n\nEach frame hands the same `new_head = 5` upward - the reversed chain only grows.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "reversed (from new_head)",
              nodes: [5, 4, 3, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "new_head", index: 0, tone: "mint" }],
            },
            {
              kind: "list",
              label: "remaining (from head)",
              nodes: [1],
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse", args: "node=2", state: "active" },
                { name: "reverse", args: "node=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Last write: 1.next = None",
          body:
            "At the final frame: `2.next = 1`, then `1.next = None`. The original head 1 becomes the tail.\n\nThe whole list now reads `5 → 4 → 3 → 2 → 1`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "reversed (from new_head)",
              nodes: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "new_head", index: 0, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "reverse", args: "node=1", state: "active" }],
            },
          ],
        },
        {
          title: "Return new_head = 5",
          body:
            "Every frame returns the same `new_head`, so the original call answers with node 5.\n\nO(n) time, but the recursion holds n frames - O(n) stack space.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "[5, 4, 3, 2, 1]", sub: "O(n) time · O(n) stack space" },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative three pointers",
      tagline: "Walk once, flipping each arrow backwards. prev is the new list, curr is the rest.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev, curr = None, head",
        "while curr:",
        "    nxt = curr.next",
        "    curr.next = prev",
        "    prev, curr = curr, nxt",
        "return prev",
      ],
      code: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev`,
      steps: [
        {
          title: "prev = None, curr = head",
          body:
            "Two pointers split the list: `prev` is the already-reversed part (empty at the start), `curr` is the rest still to process.\n\nNo arrow has moved yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "prev", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Round 1: save nxt = 2",
          body:
            "Before any arrow moves, remember where the rest of the list starts: `nxt = curr.next = 2`.\n\nWithout this saved pointer, flipping `curr.next` would lose `2 → 3 → 4 → 5` forever.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "curr", index: 0 },
                { name: "nxt", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Round 1: flip 1.next = None",
          body:
            "`curr.next = prev` turns 1's arrow around - `prev` is `None`, so 1 becomes the tail of the reversed chain.\n\nThe rest of the list is untouched because `nxt` still holds it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "reversed chain",
              nodes: [1],
              states: { 0: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "saved rest (nxt)",
              nodes: [2, 3, 4, 5],
              pointers: [{ name: "nxt", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Advance: prev = 1, curr = 2",
          body:
            "One tuple assignment moves both pointers: `prev` takes the node we just flipped, `curr` takes the saved `nxt`.\n\nFrom now on `prev` is the front of the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [1],
              states: { 0: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining (from curr)",
              nodes: [2, 3, 4, 5],
              pointers: [{ name: "curr", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Round 2: save nxt = 3",
          body:
            "Same first move again: read `curr.next = 3` into `nxt` before flipping anything.\n\nThis save-then-flip order is the whole safety of the algorithm.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [1],
              states: { 0: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining (from curr)",
              nodes: [2, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "curr", index: 0, tone: "mint" },
                { name: "nxt", index: 1, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "3" }] },
          ],
        },
        {
          title: "Round 2: flip 2.next = 1",
          body:
            "`2.next = 1` extends the reversed chain to `2 → 1`, and the pointers advance again.\n\nAfter two rounds the reversed part is `[2, 1]` and the rest is `[3, 4, 5]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "reversed chain",
              nodes: [2, 1],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "saved rest (nxt)",
              nodes: [3, 4, 5],
              pointers: [{ name: "nxt", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Rounds 3-5 finish the chain",
          body:
            "The same save-flip-advance repeats for 3, 4 and 5. After the last flip `prev` is node 5 and `curr` is `None`, so the `while` stops.\n\nReversed: `5 → 4 → 3 → 2 → 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Return prev = 5",
          body:
            "When `curr` is `None` the old head is the tail and `prev` is the new head. One pass, constant extra pointers: O(n) time, O(1) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[5, 4, 3, 2, 1]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
