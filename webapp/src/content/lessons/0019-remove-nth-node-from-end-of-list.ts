import type { Lesson } from "../../lib/types";

export const removeNthFromEnd: Lesson = {
  question: 19,
  statement:
    "Given the `head` of a linked list, remove the `n`th node from the end of the list and return its head. The list has at least one node and `1 ≤ n ≤ length`.",
  example: {
    input: "head = [1, 2, 3, 4, 5], n = 2",
    output: "[1, 2, 3, 5]",
    explanation: "The 2nd node from the end is 4, so the list becomes 1 → 2 → 3 → 5.",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "two-passes",
      name: "Two passes (length first)",
      tagline: "Count the nodes, then walk to the node just before the one to delete.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "length = 0; node = head",
        "while node: length += 1; node = node.next",
        "dummy = ListNode(0, head)",
        "prev = dummy",
        "for _ in range(length - n):",
        "    prev = prev.next",
        "prev.next = prev.next.next",
        "return dummy.next",
      ],
      code: `def remove_nth_from_end(head, n):
    length = 0
    node = head
    while node:
        length += 1
        node = node.next
    dummy = ListNode(0, head)
    prev = dummy
    for _ in range(length - n):
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next`,
      steps: [
        {
          title: "Pass 1: count the nodes",
          body:
            "Removing the n-th from the end means knowing the length first. Walk `node` from the head, adding 1 per node.\n\nStart: `length = 0`, `node` on the first node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "0" },
                { name: "n", value: "2" },
              ],
            },
          ],
        },
        {
          title: "length = 5",
          body:
            "`node` visited all five nodes and is now `None`, so the loop stops. `length = 5` - the list ends exactly five nodes after the head.",
          pseudoLine: 2,
          codeLine: 5,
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
                { name: "node", value: "None" },
              ],
            },
          ],
        },
        {
          title: "5 − 2 = 3: walk from the dummy",
          body:
            "The node to remove is the 2nd from the end. With a dummy in front, the node **before** it sits at position `length - n = 3` counted from the dummy: dummy → 1 → 2 → 3.\n\nCreate `dummy = ListNode(0, head)` - labelled `d` below - and put `prev` on it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "prev", index: 0 }],
            },
          ],
        },
        {
          title: "prev = 3 after three moves",
          body:
            "The loop runs 3 times: `dummy → 1 → 2 → 3`. Now `prev.next` is exactly the node to delete (4).",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "prev", index: 3 }],
            },
            { kind: "vars", items: [{ name: "steps", value: "3" }] },
          ],
        },
        {
          title: "Unlink node 4",
          body:
            "`prev.next = prev.next.next` makes 3 point straight to 5. Node 4 is no longer reachable - in Python it is simply garbage-collected.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "out", 5: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next → [1, 2, 3, 5]",
          body:
            "`dummy.next` is the (possibly new) head - here it is still node 1.\n\nTwo passes over the list: O(n) time, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "node 4 removed · O(n) time, O(1) space" },
          ],
        },
      ],
    },
    {
      id: "stack-of-nodes",
      name: "Stack of nodes",
      tagline: "Push every node while walking; the n-th from the end is n pops from the top.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = ListNode(0, head)",
        "stack = []; node = dummy",
        "while node: stack.append(node); node = node.next",
        "for _ in range(n): stack.pop()",
        "prev = stack[-1]",
        "prev.next = prev.next.next",
        "return dummy.next",
      ],
      code: `def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    stack = []
    node = dummy
    while node:
        stack.append(node)
        node = node.next
    for _ in range(n):
        stack.pop()
    prev = stack[-1]
    prev.next = prev.next.next
    return dummy.next`,
      steps: [
        {
          title: "Push nodes while walking",
          body:
            "A stack of node references turns \"from the end\" into \"from the top\": the last node ends up on top. Include the dummy so that even removing the head works.\n\nWalking with `node`: push `d`, then 1, 2, 3...",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted", 5: "muted" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "All six nodes stacked",
          body: "The walk ends with `node = None`; the stack holds `d, 1, 2, 3, 4, 5` with 5 on top.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "d" },
                { value: "1" },
                { value: "2" },
                { value: "3" },
                { value: "4" },
                { value: "5", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
          ],
        },
        {
          title: "Pop 2 nodes: 5, then 4",
          body:
            "`n = 2` pops leave the stack topped by 3 - the node right before the one to remove. This replaces the length walk of the first approach.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "1" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "out", 5: "out" },
            },
            { kind: "vars", items: [{ name: "popped", value: "5, 4" }] },
          ],
        },
        {
          title: "prev = top of stack = 3",
          body: "The new top is the node whose `next` must be unlinked.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d" }, { value: "1" }, { value: "2" }, { value: "3", state: "found" }],
              topLabel: "prev",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 3: "active", 4: "out", 5: "out" },
              pointers: [{ name: "prev", index: 3 }],
            },
          ],
        },
        {
          title: "Unlink 4",
          body: "`prev.next = prev.next.next` - the same unlink as before, now driven by the stack top.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 3: "active", 4: "out", 5: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "If `n` equals the list length, the stack ends as `[d]`, `prev` is the dummy, and the head is removed correctly - the dummy is why no special case is needed.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "O(n) time · O(n) stack space" },
          ],
        },
      ],
    },
    {
      id: "gap-two-pointers",
      name: "One pass, gap pointers",
      tagline: "Keep fast exactly n nodes ahead of slow; when fast hits the tail, slow is right before the node to delete.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = ListNode(0, head)",
        "slow = fast = dummy",
        "for _ in range(n):",
        "    fast = fast.next",
        "while fast.next:",
        "    fast = fast.next",
        "    slow = slow.next",
        "slow.next = slow.next.next",
        "return dummy.next",
      ],
      code: `def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next`,
      steps: [
        {
          title: "Both pointers on the dummy",
          body:
            "One pass, no length: keep a fixed gap between `fast` and `slow`. When `fast` reaches the tail, `slow` is exactly `n` nodes behind - right before the node to remove.\n\nStart both on the dummy.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Advance fast n = 2 steps",
          body: "`fast` moves twice: `dummy → 1 → 2`. The gap between the two pointers is now 2 nodes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "visited", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "gap", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Slide: fast → 3, slow → 1",
          body:
            "Now move both until `fast.next` is `None`. The distance never changes: whatever `fast` gains, `slow` gains too.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "active", 4: "muted", 5: "muted" },
              pointers: [
                { name: "slow", index: 1 },
                { name: "fast", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "fast → 4, slow → 2",
          body: "One more move. Still 2 apart.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "active", 5: "muted" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "fast → 5, slow → 3 · stop",
          body:
            "`fast` is on the last node (5), so `fast.next` is `None` and the `while` ends. `slow` sits on 3 - the node right before the 2nd from the end (4).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare", 5: "found" },
              pointers: [
                { name: "slow", index: 3 },
                { name: "fast", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "fast.next", value: "None → stop" }] },
          ],
        },
        {
          title: "Unlink slow.next",
          body: "`slow.next = slow.next.next`: 3 now points to 5, and 4 is gone.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 3: "active", 4: "out", 5: "found" },
              pointers: [{ name: "slow", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next → [1, 2, 3, 5]",
          body:
            "Every node is visited once by `fast` and at most once by `slow`: O(n) time, O(1) space - the optimal one-pass solution.\n\nIf `n` equals the length, `fast` ends on the last node, the while loop never runs, `slow` is still on the dummy and the head is removed - no special case.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "one pass · O(n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
