import type { Lesson } from "../../lib/types";

export const swapNodesInPairs: Lesson = {
  question: 24,
  statement:
    "Given a linked list, swap every two adjacent nodes and return its head. You may not modify the values in the nodes - only the links between nodes may be changed.",
  example: {
    input: "head = [1, 2, 3, 4]",
    output: "[2, 1, 4, 3]",
    explanation: "The first two nodes swap, then the last two.",
  },
  tags: ["Linked List", "Recursion"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect + rebuild",
      tagline: "Dump the nodes into a list, swap neighbours there, then stitch the links back together.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = every node of the list, in order",
        "for i = 0, 2, 4, ... while i+1 < len(nodes):",
        "    swap nodes[i] and nodes[i+1]",
        "dummy = Node(0), tail = dummy",
        "for node in nodes:",
        "    tail.next = node",
        "    tail = node",
        "tail.next = None",
        "return dummy.next",
      ],
      code: `def swap_pairs(head):
    nodes = []
    while head:
        nodes.append(head)
        head = head.next
    for i in range(0, len(nodes) - 1, 2):
        nodes[i], nodes[i + 1] = nodes[i + 1], nodes[i]
    dummy = tail = ListNode(0)
    for node in nodes:
        tail.next = node
        tail = node
    tail.next = None
    return dummy.next`,
      steps: [
        {
          title: "Collect the nodes: [1, 2, 3, 4]",
          body:
            "Pointer surgery is the hard part, so start by ignoring it: walk `head` to the end and append every node to a plain Python list.\n\nOnce the nodes live in `nodes`, “adjacent” just means neighbouring list entries - trivial to swap.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "len(nodes)", value: "4" }] },
          ],
        },
        {
          title: "i = 0: pair 1 and 2",
          body:
            "`range(0, len(nodes) - 1, 2)` yields 0 and 2 - the first index of every pair. At `i = 0` the pair is `nodes[0] = 1` and `nodes[1] = 2`.\n\n`i + 1 = 1` is a valid index, so this pair will swap.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "nodes",
              nodes: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nodes[i]", value: "1" },
                { name: "nodes[i+1]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "After the swap: [2, 1, 3, 4]",
          body:
            "Python's tuple assignment `nodes[i], nodes[i+1] = nodes[i+1], nodes[i]` exchanges the two entries in one line.\n\nThe **nodes** did not move - only our list's references to them did. That is exactly why the links still need rebuilding at the end.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "nodes",
              nodes: [2, 1, 3, 4],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "i = 2: pair 3 and 4",
          body:
            "The loop's next (and last) start is 2: `i + 1 = 3` is still inside the list, so the pair `3, 4` swaps as well.\n\nAfter that `i` would be 4, with no partner left.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "nodes",
              nodes: [2, 1, 3, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i+1", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nodes[i]", value: "3" },
                { name: "nodes[i+1]", value: "4" },
              ],
            },
          ],
        },
        {
          title: "After the swap: [2, 1, 4, 3]",
          body:
            "Now the entries read `[2, 1, 4, 3]` - the pairwise order we want. But each node's `next` pointer still points at its old neighbour, so the real list is still `1 → 2 → 3 → 4`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "nodes",
              nodes: [2, 1, 4, 3],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Rebuild the links in the new order",
          body:
            "A fresh `dummy` head plus a `tail` pointer stitches the nodes back together following the list order: `dummy → 2 → 1 → 4 → 3`.\n\n`tail.next = None` closes the chain - without it the old tail would still point somewhere, leaving a stale link or a cycle.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "rebuilt",
              nodes: [2, 1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "tail", index: 3 }],
            },
            { kind: "vars", items: [{ name: "dummy.next", value: "2" }] },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The dummy is skipped and node 2 is returned - the head of `[2, 1, 4, 3]`.\n\nThis works, but it pays O(n) extra memory for a job that a handful of pointers can do.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [2, 1, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive swap",
      tagline: "Swap the first pair, then let a smaller call fix the rest of the list.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "def swap_pairs(head):",
        "    if not head or not head.next:",
        "        return head",
        "    second = head.next",
        "    head.next = swap_pairs(second.next)",
        "    second.next = head",
        "    return second",
      ],
      code: `def swap_pairs(head):
    if not head or not head.next:
        return head
    second = head.next
    head.next = swap_pairs(second.next)
    second.next = head
    return second`,
      steps: [
        {
          title: "Call swap_pairs(1→2→3→4)",
          body:
            "The base-case check comes first: `head = 1` and `head.next = 2`, so neither is missing - this pair can swap.\n\n`second` grabs the node after `head`; it will become the new head of this pair.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: "1" },
                { name: "head.next", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pause and recurse on 3→4",
          body:
            "`head.next` must point at the swapped rest of the list - but that result does not exist yet. So the frame calls `swap_pairs(second.next)` with `second.next = 3`, then **waits** for it.\n\nEvery waiting call stays on the stack until the smaller one returns.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "swap_pairs", args: "3 → 4", state: "active" },
                { name: "swap_pairs", args: "1 → 2 → 3 → 4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "second", value: "2" },
                { name: "call with", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Inner call: second = 4",
          body:
            "Inside `swap_pairs(3→4)` the check passes again, so `second = 4` and the frame recurses on `second.next = None`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "swap_pairs", args: "None", state: "active" },
                { name: "swap_pairs", args: "3 → 4", state: "waiting" },
                { name: "swap_pairs", args: "1 → 2 → 3 → 4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "inner list",
              nodes: [3, 4],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "second", value: "4" }] },
          ],
        },
        {
          title: "Base case: None returns None",
          body:
            "`swap_pairs(None)` fails `head and head.next`, so it returns `None` immediately.\n\nThat `None` is exactly what node 3's `next` should become - 3 will be the tail of the swapped pair.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "swap_pairs", args: "None", state: "returning" },
                { name: "swap_pairs", args: "3 → 4", state: "active" },
                { name: "swap_pairs", args: "1 → 2 → 3 → 4", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "None" }] },
          ],
        },
        {
          title: "Unwind inner: 4 → 3",
          body:
            "Back in the frame for `3 → 4`: `head.next = None` (the returned value), then `second.next = head` gives `4 → 3`.\n\nReturn `second = 4`: the inner pair is now `4 → 3 → None`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "swap_pairs", args: "3 → 4", state: "returning" },
                { name: "swap_pairs", args: "1 → 2 → 3 → 4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "inner result",
              nodes: [4, 3],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Outer: head.next = 4",
          body:
            "The outer frame receives 4 as the swapped rest, so `1.next = 4`. The chain starting at 1 is now `1 → 4 → 3`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "from head",
              nodes: [1, 4, 3],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "head.next", value: "4" }] },
          ],
        },
        {
          title: "Outer: 2 → 1, return 2",
          body:
            "`second.next = head` makes `2 → 1`, and returning `second = 2` completes the list `2 → 1 → 4 → 3`.\n\nEach frame did O(1) work; the cost is the O(n) call stack.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [2, 1, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3]", sub: "O(n) time · O(n) call stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-rewire",
      name: "Iterative rewire",
      tagline: "A dummy head and three pointers: rewire each pair in place with constant extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = Node(0)",
        "dummy.next = head",
        "prev = dummy",
        "while prev.next and prev.next.next:",
        "    first = prev.next",
        "    second = first.next",
        "    first.next = second.next",
        "    second.next = first",
        "    prev.next = second",
        "    prev = first",
        "return dummy.next",
      ],
      code: `def swap_pairs(head):
    dummy = ListNode(0)
    dummy.next = head
    prev = dummy
    while prev.next and prev.next.next:
        first = prev.next
        second = first.next
        first.next = second.next
        second.next = first
        prev.next = second
        prev = first
    return dummy.next`,
      steps: [
        {
          title: "Set up: dummy → 1 → 2 → 3 → 4",
          body:
            "The dummy removes the “what if the first pair is the head?” special case: every pair now has a node in front of it, and `dummy.next` is always the answer's head.\n\n`prev` starts on the dummy.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4],
              states: { 0: "visited" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "dummy.next", value: "1" }] },
          ],
        },
        {
          title: "Loop check: 1 and 2 both exist",
          body:
            "The condition needs **two** nodes after `prev`: `prev.next = 1` and `prev.next.next = 2`.\n\nBoth exist, so this pair can be swapped. With only one node left the loop would stop and leave it alone.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "prev.next", index: 1 },
                { name: "prev.next.next", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next", value: "1" },
                { name: "prev.next.next", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Name them: first = 1, second = 2",
          body:
            "`first = prev.next = 1` and `second = first.next = 2`.\n\nNow the three links to change are easy to name: `first.next`, `second.next` and `prev.next`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "first", index: 1 },
                { name: "second", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "second", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Point 1 past 2: first.next = 3",
          body:
            "`second.next` is 3, so `first.next = 3` - node 1 now skips over node 2.\n\nFrom the dummy the chain reads `dummy → 1 → 3 → 4`; node 2 is temporarily detached, but `second` still holds it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 3, 4],
              states: { 1: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "first", index: 1 },
              ],
            },
            { kind: "vars", items: [{ name: "second", value: "2 (detached)" }] },
          ],
        },
        {
          title: "Point 2 back at 1, dummy at 2",
          body:
            "`second.next = first` gives `2 → 1`, and `prev.next = second` hooks the pair back in: `dummy → 2 → 1 → 3 → 4`.\n\nTwo assignments, one rebuilt chain.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 3, 4],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2.next", value: "1" },
                { name: "dummy.next", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Advance the anchor: prev = 1",
          body:
            "`prev = first` moves the anchor to the tail of the swapped pair - the node right before the next pair.\n\nNow `prev.next = 3` and `prev.next.next = 4`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "prev", index: 2 }],
            },
          ],
        },
        {
          title: "Next pair: 3 and 4",
          body:
            "The check passes again: `prev.next = 3` and `prev.next.next = 4`.\n\nAnother pair is available, so the loop repeats with `first = 3`, `second = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 3, 4],
              states: { 3: "active", 4: "compare" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "prev.next", index: 3 },
                { name: "prev.next.next", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next", value: "3" },
                { name: "prev.next.next", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Swap them: 1 → 4 → 3",
          body:
            "Same three assignments: `3.next = None`, `4.next = 3`, `1.next = 4`.\n\nThe list becomes `dummy → 2 → 1 → 4 → 3`, and `prev` moves on to 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 4, 3],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "prev", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3.next", value: "None" },
                { name: "4.next", value: "3" },
                { name: "1.next", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Tail reached → return",
          body:
            "`prev` is now 3, the tail, so `prev.next = None` - the loop condition fails on its very first check and the loop ends.\n\nReturn `dummy.next = 2 → 1 → 4 → 3`. Every node was rewired once: O(n) time, O(1) extra space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 4, 3],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "prev", index: 4 }],
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
