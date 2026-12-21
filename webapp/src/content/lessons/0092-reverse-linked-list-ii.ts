import type { Lesson } from "../../lib/types";

export const reverseLinkedListII: Lesson = {
  question: 92,
  statement:
    "Given the head of a singly linked list and two integers `left` and `right` with `left <= right`, reverse the nodes from position `left` to position `right` (1-based, inclusive) and return the list. Only the links may change - the values stay where they are.",
  example: {
    input: "head = [1, 2, 3, 4, 5], left = 2, right = 4",
    output: "[1, 4, 3, 2, 5]",
    explanation: "The window 2 → 3 → 4 is reversed to 4 → 3 → 2; nodes 1 and 5 keep their places.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect values + rebuild",
      tagline: "Copy the values into an array, reverse the slice left-1 … right-1, then build a fresh list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "node = head",
        "while node:",
        "    values.append(node.val)",
        "    node = node.next",
        "values[left-1:right] = values[left-1:right][::-1]",
        "dummy = tail = ListNode(0)",
        "for v in values:",
        "    tail.next = ListNode(v)",
        "    tail = tail.next",
        "return dummy.next",
      ],
      code: `def reverse_between(head, left, right):
    values = []
    node = head
    while node:
        values.append(node.val)
        node = node.next
    values[left - 1:right] = values[left - 1:right][::-1]
    dummy = tail = ListNode(0)
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "Read the list into values",
          body:
            "A linked list has no indexes, so the simplest plan is to copy every value into an array - then `left` and `right` become ordinary slice indexes.\n\nWalking `node` from the head to `None` gives `values = [1, 2, 3, 4, 5]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "node", index: 4, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[1, 2, 3, 4, 5]" },
                { name: "left", value: "2" },
                { name: "right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "The window is values[1:4]",
          body:
            "Positions are 1-based on the list but 0-based in the array: position `left = 2` is index 1, and the slice stops **before** index `right = 4`. So the window is `values[1:4]`.\n\nIt is `right - (left - 1) = 4 - 1 = 3` entries long.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              label: "window length",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "right − (left − 1) = 3 nodes",
            },
          ],
        },
        {
          title: "Slice before: [2, 3, 4]",
          body:
            "Read the slice out before touching it: `values[1:4]` is `[2, 3, 4]`.\n\nNothing has changed yet - the next step reverses exactly these three entries.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "array", label: "slice (before)", values: [2, 3, 4], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "Reverse: [2, 3, 4] → [4, 3, 2]",
          body:
            "`[::-1]` flips the slice, and the slice assignment writes it back into the same three slots: `values` becomes `[1, 4, 3, 2, 5]`.\n\nEvery index outside the window is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 4, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found" },
              window: { from: 1, to: 3 },
            },
            { kind: "array", label: "slice (after)", values: [4, 3, 2], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Rebuild the list",
          body:
            "Build fresh nodes in array order: `tail` chases each new node so it is appended after the previous one, and `dummy.next` is the finished chain.\n\nCorrect and short - but it copies every value, so it costs O(n) extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 4, 3, 2, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 4, 3, 2, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "move-to-front",
      name: "Move-to-front insertion",
      tagline: "Anchor prev before the window, then repeatedly cut the next node and splice it right after prev.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = Node(0), dummy.next = head",
        "prev = dummy",
        "for _ in range(left - 1):",
        "    prev = prev.next",
        "tail = prev.next",
        "for _ in range(right - left):",
        "    move = tail.next",
        "    tail.next = move.next",
        "    move.next = prev.next",
        "    prev.next = move",
        "return dummy.next",
      ],
      code: `def reverse_between(head, left, right):
    dummy = ListNode(0)
    dummy.next = head
    prev = dummy
    for _ in range(left - 1):
        prev = prev.next
    tail = prev.next
    for _ in range(right - left):
        move = tail.next
        tail.next = move.next
        move.next = prev.next
        prev.next = move
    return dummy.next`,
      steps: [
        {
          title: "Park prev just before the window",
          body:
            "A dummy node in front makes the window start at a normal node even when `left = 1` - then `prev` simply walks `left - 1` steps.\n\nHere `2 - 1 = 1` hop: `prev` lands on node 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "prev", index: 1 }],
            },
            { kind: "calc", label: "hops", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "tail = first node of the window",
          body:
            "`tail = prev.next` is node 2 - the first node we will reverse, and therefore the **last** one afterwards.\n\nEvery other node of the window gets inserted in front of it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "tail", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "right", value: "4" }, { name: "rounds", value: "right − left = 2" }] },
          ],
        },
        {
          title: "Round 1: move = tail.next = 3",
          body: "The node right after the window's tail is the next one to move to the front: `move = 3`.\n\nNothing is relinked yet - just read the pointer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              pointers: [
                { name: "prev", index: 1 },
                { name: "tail", index: 2, tone: "mint" },
                { name: "move", index: 3, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "move", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Splice 3 in front: 1 → 3 → 2 → 4",
          body:
            "Three pointer writes do the splice:\n\n- `tail.next = move.next` → `2 → 4`\n- `move.next = prev.next` → `3 → 2`\n- `prev.next = move` → `1 → 3`\n\nThe window now reads `3 → 2` and the rest of the list is still attached.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 3, 2, 4, 5],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "tail", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "the three writes",
              items: [
                { name: "tail.next", value: "4" },
                { name: "move.next", value: "2" },
                { name: "prev.next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Round 2: move = tail.next = 4",
          body: "`tail` is still node 2, so the next node after it is 4. One more round remains (`right - left = 2` rounds in total).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 3, 2, 4, 5],
              pointers: [
                { name: "prev", index: 1 },
                { name: "tail", index: 3, tone: "mint" },
                { name: "move", index: 4, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "move", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Splice 4: 1 → 4 → 3 → 2 → 5",
          body:
            "Same three writes: `2 → 5`, `4 → 3`, `1 → 4`.\n\nThe window is fully reversed and `tail = 2` is now its last node.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 4, 3, 2, 5],
              states: { 2: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "tail", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              label: "the three writes",
              items: [
                { name: "tail.next", value: "5" },
                { name: "move.next", value: "3" },
                { name: "prev.next", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Two rounds done → return",
          body:
            "The loop ran `right - left = 2` times, so it stops. Every moved node was inserted right after `prev`, which reverses the window in place.\n\n`dummy.next` is `[1, 4, 3, 2, 5]` - O(n) time, O(1) extra space.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "rounds", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "list",
              label: "result",
              nodes: [1, 4, 3, 2, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 4, 3, 2, 5]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "three-pointer-window",
      name: "Reverse the window with three pointers",
      tagline: "Keep the window as a separate reversed chain, then stitch it back between its neighbours.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = Node(0), dummy.next = head",
        "before = dummy",
        "for _ in range(left - 1):",
        "    before = before.next",
        "prev, cur = None, before.next",
        "for _ in range(right - left + 1):",
        "    nxt = cur.next",
        "    cur.next = prev",
        "    prev, cur = cur, nxt",
        "before.next.next = cur",
        "before.next = prev",
        "return dummy.next",
      ],
      code: `def reverse_between(head, left, right):
    dummy = ListNode(0)
    dummy.next = head
    before = dummy
    for _ in range(left - 1):
        before = before.next
    prev, cur = None, before.next
    for _ in range(right - left + 1):
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    before.next.next = cur
    before.next = prev
    return dummy.next`,
      steps: [
        {
          title: "Walk before to left − 1",
          body:
            "Same dummy trick, but now `before` marks the node in front of the window and the reversal happens on a standalone chain.\n\n`left - 1 = 1` hop: `before` is node 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "before", index: 1 }],
            },
            { kind: "calc", label: "hops", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "prev = None, cur = 2",
          body:
            "`prev` is the already-reversed chain - empty at the start. `cur` is the node being flipped.\n\nInside the loop `cur.next` points backwards, so the window becomes a separate reversed chain that is stitched back at the end.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [
                { name: "before", index: 1 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }, { name: "cur", value: "2" }] },
          ],
        },
        {
          title: "Round 1: nxt = cur.next = 3",
          body: "Save the rest of the list before overwriting `cur.next`: `nxt = 3`.\n\nWithout this saved pointer the chain after 2 would be lost.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "cur", index: 1, tone: "mint" },
                { name: "nxt", index: 2, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }, { name: "nxt", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Round 1 flip: 2.next = None",
          body:
            "`cur.next = prev` turns 2's arrow around - and `prev` was `None`, so 2 becomes the end of the reversed chain. Then both pointers advance: `prev = 2`, `cur = 3`.\n\nReversed part: `[2]`; untouched rest: `3 → 4 → 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [2],
              states: { 0: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining (from cur)",
              nodes: [3, 4, 5],
              pointers: [{ name: "cur", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "3" }] },
          ],
        },
        {
          title: "Round 2: nxt = cur.next = 4",
          body: "Same first read in the next iteration: `nxt = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "reversed",
              nodes: [2],
              states: { 0: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining",
              nodes: [3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "cur", index: 0, tone: "mint" },
                { name: "nxt", index: 1, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Round 2 flip: 3.next = 2",
          body: "`3.next = 2` and the pointers advance again: `prev = 3`, `cur = 4`.\n\nReversed part: `[3, 2]`; rest: `4 → 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [3, 2],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining (from cur)",
              nodes: [4, 5],
              pointers: [{ name: "cur", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "prev", value: "3" }, { name: "cur", value: "4" }] },
          ],
        },
        {
          title: "Round 3: nxt = cur.next = 5",
          body: "Last saved pointer: `nxt = 5`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "reversed",
              nodes: [3, 2],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining",
              nodes: [4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "cur", index: 0, tone: "mint" },
                { name: "nxt", index: 1, tone: "accent" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Round 3 flip: 4.next = 3 → window done",
          body:
            "`4.next = 3`, `prev = 4`, `cur = 5`. The loop has run `right - (left - 1) = 4 - 1 = 3` times, so it stops with the window fully reversed: `4 → 3 → 2`.\n\n`cur = 5` is the node right after the window.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "reversed (from prev)",
              nodes: [4, 3, 2],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "list",
              label: "remaining (from cur)",
              nodes: [5],
              pointers: [{ name: "cur", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "iterations", left: "4", op: "−", right: "1", result: "3", verdictText: "right − (left − 1) = 3" },
          ],
        },
        {
          title: "Stitch the window back",
          body:
            "Two writes reconnect everything:\n\n- `before.next.next = cur` → the old first node (2) now points at 5\n- `before.next = prev` → 1 points at the new window head 4\n\nThe list is `1 → 4 → 3 → 2 → 5`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 4, 3, 2, 5],
              states: { 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              label: "the two writes",
              items: [
                { name: "before.next", value: "4" },
                { name: "2.next", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "`dummy.next` is the head `1`, and the window was reversed in one pass with a constant number of pointers.\n\nO(n) time, O(1) extra space.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "[1, 4, 3, 2, 5]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
