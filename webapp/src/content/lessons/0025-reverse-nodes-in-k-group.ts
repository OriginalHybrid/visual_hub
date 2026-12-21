import type { Lesson } from "../../lib/types";

export const reverseNodesInKGroup: Lesson = {
  question: 25,
  statement:
    "Given the head of a linked list and an integer `k`, reverse the nodes of the list `k` at a time and return the modified list. If the number of nodes is not a multiple of `k`, the leftover nodes at the end keep their original order. You may not alter the values in the nodes - only the links.",
  example: {
    input: "head = [1, 2, 3, 4, 5], k = 2",
    output: "[2, 1, 4, 3, 5]",
    explanation: "Each pair is reversed on its own: [1,2] → [2,1], [3,4] → [4,3]; the leftover [5] stays.",
  },
  tags: ["Linked List", "Recursion"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect values + rebuild",
      tagline: "Read the values into a list, reverse each full k-chunk there, then build a fresh list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = every node value, in order",
        "for start = 0, k, 2k, ... while start + k <= len(values):",
        "    reverse values[start : start + k]",
        "dummy = Node(0), tail = dummy",
        "for v in values:",
        "    tail.next = Node(v)",
        "    tail = tail.next",
        "return dummy.next",
      ],
      code: `def reverse_k_group(head, k):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    for start in range(0, len(values) - k + 1, k):
        values[start:start + k] = values[start:start + k][::-1]
    dummy = tail = ListNode(0)
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "Read the values: [1, 2, 3, 4, 5]",
          body:
            "Ignore the links first and copy the values out in order.\n\nOnce they are in a plain list, reversing a chunk is a slice operation instead of pointer surgery - the clearest way to see what the problem is really asking.",
          pseudoLine: 1,
          codeLine: 3,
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
                { name: "values", value: "[1, 2, 3, 4, 5]" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Full groups: 5 // 2 = 2",
          body:
            "The loop is `range(0, len(values) - k + 1, k)` = `range(0, 4, 2)`, so `start` is 0 and 2 - exactly the positions where a whole group of `k` fits.\n\nEquivalently: 2 full groups, with 1 node left over.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "5", op: "//", right: "2", result: "2", verdictText: "full groups" },
            { kind: "calc", left: "5", op: "mod", right: "2", result: "1", verdictText: "leftover nodes" },
          ],
        },
        {
          title: "Reverse group 1: [1, 2] → [2, 1]",
          body:
            "`values[0:2] = values[0:2][::-1]` reverses the first two entries in place.\n\nThe window shows the slice being rewritten; everything after it is untouched.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "slice", value: "[1, 2] → [2, 1]" },
              ],
            },
          ],
        },
        {
          title: "Reverse group 2: [3, 4] → [4, 3]",
          body:
            "`start` jumps by `k` to 2, and the next slice `[3, 4]` flips to `[4, 3]`.\n\n`values` is now `[2, 1, 4, 3, 5]`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 4, 3, 5],
              states: { 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "start", value: "2" }] },
          ],
        },
        {
          title: "start = 4: no full group left",
          body:
            "The next start is 4, but `4 + 2 = 6 > 5` - the range stops before it.\n\nNode 5 keeps its position, exactly what the problem asks for the leftover.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [2, 1, 4, 3, 5],
              states: { 4: "muted" },
              window: { from: 4, to: 4 },
            },
            {
              kind: "calc",
              left: "4 + 2",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "slice would run past the end → stop",
            },
          ],
        },
        {
          title: "Rebuild the list and return",
          body:
            "Build fresh nodes from the values and link them with a `tail` pointer: `2 → 1 → 4 → 3 → 5`, then return `dummy.next`.\n\nSimple and correct - but it copies every value, so it costs O(n) extra space.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [2, 1, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive groups",
      tagline: "Reverse one group, then hand the rest of the list to a smaller call.",
      time: "O(n)",
      space: "O(n/k) call stack",
      pseudocode: [
        "def reverse_k(head, k):",
        "    node, count = head, 0",
        "    while node and count < k:",
        "        node = node.next",
        "        count += 1",
        "    if count < k:",
        "        return head",
        "    prev, cur = None, head",
        "    for _ in range(k):",
        "        cur.next, prev, cur = prev, cur, cur.next",
        "    head.next = reverse_k(node, k)",
        "    return prev",
      ],
      code: `def reverse_k_group(head, k):
    node, count = head, 0
    while node and count < k:
        node = node.next
        count += 1
    if count < k:
        return head
    prev, cur = None, head
    for _ in range(k):
        cur.next, prev, cur = prev, cur, cur.next
    head.next = reverse_k_group(node, k)
    return prev`,
      steps: [
        {
          title: "Probe k = 2 nodes from 1",
          body:
            "Before reversing anything, test whether a full group exists: walk `node` forward at most `k` times.\n\nFrom 1 we reach 2, then 3 - so `node = 3` and `count = 2`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "count == k → the group is full",
          body:
            "`count < k` is false (2 is not less than 2), so we do **not** return early.\n\nNodes 1 and 2 will be reversed, and `node = 3` marks where the rest begins.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "muted" },
              pointers: [{ name: "node", index: 2, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "count < k", value: "False" },
                { name: "group", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "Reverse 1 and 2: 2 → 1",
          body:
            "The loop does the classic three-pointer reversal: `cur.next` flips to `prev`, then both pointers step forward.\n\nAfter two rounds: `prev = 2`, `cur = 3`, and the group reads `2 → 1 → None`.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "reversed group",
              nodes: [2, 1],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "2" },
                { name: "cur", value: "3" },
                { name: "next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Recurse on the rest: 3→4→5",
          body:
            "`head.next = reverse_k_group(node, k)` - node 1, the group's tail, must point at the reversed remainder. The frame pauses and calls with `node = 3`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse_k_group", args: "3 → 4 → 5 · k=2", state: "active" },
                { name: "reverse_k_group", args: "1 → 2 → 3 → 4 → 5 · k=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "head.next", value: "pending..." }] },
          ],
        },
        {
          title: "Inner: probe from 3 → node = 5",
          body:
            "In the new frame the probe walks 3 → 4 → 5: `count = 2` again, so another full group exists.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse_k_group", args: "3 → 4 → 5 · k=2", state: "active" },
                { name: "reverse_k_group", args: "1 → 2 → 3 → 4 → 5 · k=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "inner list",
              nodes: [3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Reverse 3 and 4: 4 → 3",
          body:
            "The same three-pointer loop runs on 3 and 4, leaving `prev = 4` and `cur = 5`.\n\nThen this frame also recurses on the remainder starting at 5.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse_k_group", args: "3 → 4 → 5 · k=2", state: "active" },
                { name: "reverse_k_group", args: "1 → 2 → 3 → 4 → 5 · k=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "reversed group",
              nodes: [4, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "5" },
                { name: "next", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Base case: 5 alone → return 5",
          body:
            "The next call gets just 5. The probe advances once (`node = None`), so `count = 1 < k = 2` - not enough for a group, and `head` is returned unchanged.\n\nThis is exactly why the leftover tail keeps its order.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse_k_group", args: "5 · k=2", state: "returning" },
                { name: "reverse_k_group", args: "3 → 4 → 5 · k=2", state: "waiting" },
                { name: "reverse_k_group", args: "1 → 2 → 3 → 4 → 5 · k=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "leftover",
              nodes: [5],
              states: { 0: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "count < k", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 3.next = 5, return 4",
          body:
            "The frame for `3 → 4` attaches the returned tail: `3.next = 5`. It returns `prev = 4`, so the remainder is `4 → 3 → 5`.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reverse_k_group", args: "3 → 4 → 5 · k=2", state: "returning" },
                { name: "reverse_k_group", args: "1 → 2 → 3 → 4 → 5 · k=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "remainder",
              nodes: [4, 3, 5],
              states: { 0: "found", 1: "found", 2: "visited" },
            },
          ],
        },
        {
          title: "Unwind: 1.next = 4→3→5, return 2",
          body:
            "The outer frame attaches the remainder to 1 and returns 2.\n\nFinal list: `2 → 1 → 4 → 3 → 5`. Each group is reversed once, so the total work is O(n) - but the call stack costs O(n/k).",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [2, 1, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3, 5]", sub: "O(n) time · O(n/k) call stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-in-place",
      name: "Iterative in place",
      tagline: "Find each group's k-th node first; only then reverse the group and reconnect it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = Node(0), dummy.next = head",
        "group_prev = dummy",
        "while group_prev.next:",
        "    kth = group_prev",
        "    for _ in range(k):",
        "        kth = kth.next",
        "        if not kth: break",
        "    if not kth: return dummy.next",
        "    group_next = kth.next",
        "    prev, cur = group_next, group_prev.next",
        "    while cur != group_next:",
        "        cur.next, prev, cur = prev, cur, cur.next",
        "    tail = group_prev.next",
        "    group_prev.next = kth",
        "    group_prev = tail",
        "return dummy.next",
      ],
      code: `def reverse_k_group(head, k):
    dummy = ListNode(0)
    dummy.next = head
    group_prev = dummy
    while group_prev.next:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:
                break
        if not kth:
            return dummy.next
        group_next = kth.next
        prev, cur = group_next, group_prev.next
        while cur != group_next:
            cur.next, prev, cur = prev, cur, cur.next
        tail = group_prev.next
        group_prev.next = kth
        group_prev = tail
    return dummy.next`,
      steps: [
        {
          title: "Set up: dummy → 1 → 2 → 3 → 4 → 5",
          body:
            "`group_prev` always sits on the node before the current group - the dummy makes that valid even for the very first group.\n\nNothing is reversed until a group is proven to be full.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 0: "visited" },
              pointers: [{ name: "group_prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Find the k-th node: hop 2 from dummy",
          body:
            "`kth` starts at `group_prev` and takes `k` hops: dummy → 1 → 2. It ends on the group's last node.\n\nThen `group_next = kth.next = 3` is where the group stops.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "group_prev", index: 0 },
                { name: "kth", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "kth", value: "2" },
                { name: "group_next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "kth exists → the group is full",
          body:
            "If the hop had run off the end, `kth` would be `None` and we would return immediately, leaving the tail untouched.\n\nHere `kth = 2`, so nodes 1 and 2 can be reversed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "found" },
              pointers: [{ name: "kth", index: 2 }],
            },
            { kind: "vars", items: [{ name: "kth is None", value: "False" }] },
          ],
        },
        {
          title: "Reverse: 2 → 1, prev lands on 2",
          body:
            "The reversal walks `cur` from 1 until it reaches `group_next = 3`. `prev` starts just past the group, so the first flip points 1 at 3.\n\nAfter two iterations: `1 → 3`, `2 → 1`, `prev = 2`, `cur = 3`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "chain from prev",
              nodes: [2, 1, 3, 4, 5],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "2" },
                { name: "cur", value: "3" },
                { name: "next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Re-hook: dummy → 2, anchor becomes 1",
          body:
            "`tail = group_prev.next` remembers the old first node - it is the group's tail now. `group_prev.next = kth` hooks the reversed group in, and `group_prev = tail` moves the anchor to 1 for the next round.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 3, 4, 5],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "group_prev", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "group_prev.next", value: "2" },
                { name: "new anchor", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second group: hop from 1 → kth = 4",
          body:
            "`group_prev = 1`, so `kth` hops 1 → 3 → 4 and `group_next = 5`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [
                { name: "group_prev", index: 2 },
                { name: "kth", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "kth", value: "4" },
                { name: "group_next", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Reverse 3 and 4: 4 → 3",
          body:
            "`prev = 5`, `cur = 3`. Two iterations give `4 → 3 → 5` with `prev = 4` and `cur = 5`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "chain from prev",
              nodes: [4, 3, 5],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4" },
                { name: "cur", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Re-hook: 1 → 4 → 3 → 5",
          body:
            "`group_prev.next = 4` and the anchor moves to 3.\n\nThe list is now `dummy → 2 → 1 → 4 → 3 → 5`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 4, 3, 5],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "group_prev", index: 4 }],
            },
            { kind: "vars", items: [{ name: "3.next", value: "5" }] },
          ],
        },
        {
          title: "Only 5 left → return",
          body:
            "From 3 the hop goes to 5, then to `None` - one node is not a full group of 2. Return `dummy.next`.\n\nThe leftover 5 was never touched, and every group was reversed with O(1) extra pointers.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 1, 4, 3, 5],
              states: { 5: "muted" },
              pointers: [{ name: "group_prev", index: 4 }],
            },
            { kind: "vars", items: [{ name: "kth", value: "None" }] },
            { kind: "answer", label: "return", value: "[2, 1, 4, 3, 5]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
