import type { Lesson } from "../../lib/types";

export const middleOfLinkedList: Lesson = {
  question: 876,
  statement:
    "Given the `head` of a singly linked list, return the middle node. If the list has an even number of nodes there are two middle nodes - return the second one.",
  example: {
    input: "head = [1, 2, 3, 4, 5]",
    output: "[3, 4, 5]",
    explanation: "Node 3 sits exactly in the middle, and returning it returns the whole tail 3 → 4 → 5.",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "list-to-array",
      name: "List to array",
      tagline: "Copy every node into a Python list, then index the middle directly.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = []",
        "cur = head",
        "while cur:",
        "    nodes.append(cur)",
        "    cur = cur.next",
        "mid = len(nodes) // 2",
        "return nodes[mid]",
      ],
      code: `def middle_node(head):
    nodes = []
    cur = head
    while cur:
        nodes.append(cur)
        cur = cur.next
    return nodes[len(nodes) // 2]`,
      steps: [
        {
          title: "cur = head, nodes = []",
          body:
            "A linked list has no indexing, so the easy trick is to copy its nodes into a Python list first. `cur` starts at the head and `nodes` is empty.\n\nOnce everything is copied, finding the middle is just `nodes[len(nodes) // 2]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "nodes", value: "[]" },
                { name: "collected", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Append node 1",
          body:
            "`nodes.append(cur)` stores node 1. The loop only moves on after the append, so no node is skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "array",
              label: "nodes",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "collected", value: "1" }] },
          ],
        },
        {
          title: "cur moves to node 2",
          body:
            "`cur = cur.next` follows the link to the next node. Then `while cur` is tested again - node 2 exists, so the loop repeats.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "array", label: "nodes", values: [1], states: { 0: "visited" } },
          ],
        },
        {
          title: "Append node 2",
          body:
            "Second append: `nodes = [1, 2]`. The same two lines repeat until the chain runs out.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "vars", items: [{ name: "collected", value: "2" }] },
          ],
        },
        {
          title: "The walk ends: 5 nodes",
          body:
            "After node 5, `cur = None`, so `while cur` is false and the loop stops. `nodes` now holds all five nodes in order: `[1, 2, 3, 4, 5]`.\n\nNothing was compared or searched - this is a pure copy of the chain.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "mid = 5 // 2 = 2",
          body:
            "The middle index is `len(nodes) // 2`. With five nodes: `5 // 2 = 2`, and index 2 is the third node.\n\nFloor division is why an even length returns the second middle: for 4 nodes it gives index 2, not 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "mid index", left: "5", op: "//", right: "2", result: "2" },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2 }],
            },
          ],
        },
        {
          title: "Return nodes[2] → [3, 4, 5]",
          body:
            "`nodes[2]` is the node holding 3, and a node carries the rest of the list with it: `[3, 4, 5]`.\n\nO(n) time but O(n) extra memory - the next approaches avoid the copy.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "mid", index: 2 }],
            },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "[3, 4, 5]", sub: "the middle node and its tail" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes (count, then walk)",
      tagline: "Measure the length first, then step exactly half of it from the head.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "length = 0",
        "cur = head",
        "while cur:",
        "    length += 1",
        "    cur = cur.next",
        "cur = head",
        "for _ in range(length // 2):",
        "    cur = cur.next",
        "return cur",
      ],
      code: `def middle_node(head):
    length = 0
    cur = head
    while cur:
        length += 1
        cur = cur.next
    cur = head
    for _ in range(length // 2):
        cur = cur.next
    return cur`,
      steps: [
        {
          title: "Pass 1: count the nodes",
          body:
            "Without a copy, the length must be measured. Walk `cur` from the head to the end, adding 1 per node.\n\nStart: `length = 0`, `cur` on node 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "vars", items: [{ name: "length", value: "0" }] },
          ],
        },
        {
          title: "Walk ends: length = 5",
          body:
            "Node 5 is the last: after it `cur = None` and the loop stops. Five nodes were counted, one increment each.",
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
              kind: "vars",
              items: [
                { name: "length", value: "5", state: "found" },
                { name: "cur", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: cur = head again",
          body:
            "Rewind `cur` to the head. The second pass will stop exactly `length // 2` nodes later.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "vars", items: [{ name: "length", value: "5" }] },
          ],
        },
        {
          title: "Half = 5 // 2 = 2",
          body:
            "The middle sits at offset `length // 2`: `5 // 2 = 2` moves. For even lengths this floor lands on the second middle node - exactly what the problem asks for.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "steps", left: "5", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "5" }] },
          ],
        },
        {
          title: "Step 1 of 2: cur → node 2",
          body: "First iteration of the for loop: `cur = cur.next` moves from node 1 to node 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "vars", items: [{ name: "steps", value: "1 / 2" }] },
          ],
        },
        {
          title: "Step 2 of 2: cur → node 3",
          body:
            "Second iteration: `cur` lands on node 3. The range is exhausted, so the loop ends.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "vars", items: [{ name: "steps", value: "2 / 2" }] },
          ],
        },
        {
          title: "Return cur → [3, 4, 5]",
          body:
            "`cur` is the middle node: two full passes, O(n) time, O(1) extra space.\n\nThe next approach finds the same node in a single pass.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "visited", 4: "visited" },
            },
            { kind: "answer", label: "return", value: "[3, 4, 5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "slow-fast",
      name: "Slow & fast pointers",
      tagline: "One pointer moves two nodes per step, the other one - when fast reaches the end, slow is halfway.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next        # 1 step",
        "    fast = fast.next.next   # 2 steps",
        "return slow",
      ],
      code: `def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
      steps: [
        {
          title: "slow and fast start together",
          body:
            "Keep two pointers. `fast` moves two nodes per step while `slow` moves one, so `fast` always covers twice the distance.\n\nWhen `fast` reaches the end of the list, `slow` must be exactly halfway - that is the whole idea.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Check: fast = 1, fast.next = 2",
          body:
            "Before moving, evaluate the loop condition `fast and fast.next`. `fast` is node 1 (not None) and `fast.next` is node 2 (not None), so both parts are truthy.\n\nDecision: take a step.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "fast", value: "node 1" },
                { name: "fast.next", value: "node 2" },
                { name: "move?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "slow takes 1 step → node 2",
          body: "`slow = slow.next`: from node 1 to node 2. One node per iteration.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "fast takes 2 steps → node 3",
          body:
            "`fast = fast.next.next`: node 1 → node 2 → node 3. The gap between the pointers grows by exactly one node per iteration - that is why fast covers twice the distance.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Check: fast = 3, fast.next = 4",
          body: "Condition again: both `fast` (node 3) and `fast.next` (node 4) exist. Keep moving.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "fast", value: "node 3" },
                { name: "fast.next", value: "node 4" },
                { name: "move?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "slow → node 3",
          body: "One step for `slow`: node 2 → node 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "fast → node 5",
          body: "Two steps for `fast`: node 3 → node 4 → node 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 2: "active", 4: "active" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Check: fast.next = None → stop",
          body:
            "`fast` is node 5 but `fast.next` is `None`, so `fast and fast.next` is false. For an odd length `fast` lands on the last node - the loop ends.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 2: "active", 4: "active" },
              pointers: [{ name: "fast", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "fast", value: "node 5" },
                { name: "fast.next", value: "None" },
                { name: "move?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return slow → [3, 4, 5]",
          body:
            "`slow` took 2 steps while `fast` took 4 - exactly half the list. Return it: one pass, O(n) time, O(1) space.\n\nFor an even length `fast` ends on `None` and `slow` lands on the second middle node - the same rule as the problem statement.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "found", 3: "visited", 4: "visited" },
              pointers: [{ name: "slow", index: 2 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 5]",
              sub: "one pass · O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
