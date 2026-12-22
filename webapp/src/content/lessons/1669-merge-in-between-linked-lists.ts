import type { Lesson } from "../../lib/types";

export const mergeInBetweenLinkedLists: Lesson = {
  question: 1669,
  statement:
    "You are given two linked lists `list1` and `list2`, and two integers `a` and `b`. Remove every node of `list1` from index `a` to index `b` (inclusive), splice the whole of `list2` into the gap, and return the head of the resulting list.",
  example: {
    input: "list1 = [0, 1, 2, 3, 4, 5], a = 3, b = 4, list2 = [1000000, 1000001, 1000002]",
    output: "[0, 1, 2, 1000000, 1000001, 1000002, 5]",
    explanation: "Nodes at indexes 3 and 4 are removed and list2 takes their place, between node 2 and node 5.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "rebuild-from-arrays",
      name: "Rebuild from arrays",
      tagline: "Flatten both lists into Python lists, splice the values, then build a brand-new list.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "copy list1 values into v1",
        "copy list2 values into v2",
        "merged = v1[:a] + v2 + v1[b + 1:]",
        "build a fresh list from merged",
        "return the new head",
      ],
      code: `def merge_in_between(list1, a, b, list2):
    v1, v2 = [], []
    cur = list1
    while cur:
        v1.append(cur.val)
        cur = cur.next
    cur = list2
    while cur:
        v2.append(cur.val)
        cur = cur.next
    merged = v1[:a] + v2 + v1[b + 1:]
    dummy = tail = ListNode(0)
    for v in merged:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "Walk list1 into v1",
          body:
            "The first loop only reads: `cur` visits list1 node by node and appends each value to `v1`.\n\nHere two values are copied and `cur` sits on the node holding 2. When the loop ends, `v1` will be `[0, 1, 2, 3, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "v1",
              values: [0, 1],
              caption: "copied so far",
            },
          ],
        },
        {
          title: "Walk list2 into v2",
          body:
            "The same loop runs on the second list. `v1` is already complete; `v2` is filling up - one value copied, `cur` sitting on 1000001.\n\nAfter this loop `v2 = [1000000, 1000001, 1000002]`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list2",
              nodes: [1000000, 1000001, 1000002],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "array",
              label: "v1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              caption: "complete",
            },
            {
              kind: "array",
              label: "v2",
              values: [1000000],
              caption: "copied so far",
            },
          ],
        },
        {
          title: "Keep the front: v1[:a]",
          body:
            "`v1[:a]` keeps indexes 0 through a − 1 - here 0, 1 and 2. Slicing copies values; `v1` itself is never changed.\n\nThe prefix becomes the start of `merged`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 2],
              caption: "prefix so far",
            },
          ],
        },
        {
          title: "Tail starts at b + 1",
          body:
            "Indexes a through b - 3 and 4 - must disappear. The tail slice therefore starts at `b + 1`.\n\nCompute it first: `4 + 1 = 5`, and `v1[5:]` is just `[5]`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "out", 4: "out", 5: "active" },
              pointers: [{ name: "b + 1", index: 5 }],
            },
            {
              kind: "calc",
              label: "tail start",
              left: "b + 1",
              op: "=",
              right: "4 + 1",
              result: "5",
            },
          ],
        },
        {
          title: "Splice in list2",
          body:
            "Concatenate the three pieces: prefix `[0, 1, 2]`, all of `v2`, tail `[5]`.\n\nThat is the final value sequence - seven values, in exactly the right order.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 2, 1000000, 1000001, 1000002, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active", 6: "visited" },
            },
          ],
        },
        {
          title: "Build fresh nodes",
          body:
            "`dummy` is a fake head and `tail` always points at the last node built. Each iteration creates one node and links it: `tail.next = ListNode(v)`.\n\nAfter four values, `tail` sits on the node holding 1000000.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [0, 1, 2, 1000000, 1000001, 1000002, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "tail", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dummy", value: "ListNode(0)" },
                { name: "built", value: "4 nodes" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "Skipping the fake head gives the real answer. The original lists were only read, never modified.\n\nEasy to write - but a whole new list is allocated, so this costs O(n + m) extra space.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 1000000, 1000001, 1000002, 5]",
              sub: "the rebuilt list, minus the fake head",
            },
          ],
        },
      ],
    },
    {
      id: "splice-in-place",
      name: "Splice in place",
      tagline: "Find the node before a and the node after b, then rewire two pointers - no copying at all.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "prev = list1",
        "move prev forward a - 1 times",
        "after = prev",
        "move after forward b - a + 2 times",
        "tail = last node of list2",
        "prev.next = list2",
        "tail.next = after",
        "return list1",
      ],
      code: `def merge_in_between(list1, a, b, list2):
    prev = list1
    for _ in range(a - 1):
        prev = prev.next
    after = prev
    for _ in range(b - a + 2):
        after = after.next
    tail = list2
    while tail.next:
        tail = tail.next
    prev.next = list2
    tail.next = after
    return list1`,
      steps: [
        {
          title: "Walk to node a − 1",
          body:
            "The cut starts at index a, so the node we must keep is its predecessor: index `a − 1`.\n\nCompute it first: `3 − 1 = 2`. Starting from the head, `prev` moves forward twice and stops on the node holding 2.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "prev", index: 2 }],
            },
            {
              kind: "calc",
              label: "stop index",
              left: "a − 1",
              op: "=",
              right: "3 − 1",
              result: "2",
            },
          ],
        },
        {
          title: "Walk to node b + 1",
          body:
            "`after` starts at `prev` (index 2) and must land on the first surviving node after the cut, index `b + 1 = 5`.\n\nHow many moves? `(b + 1) − (a − 1) = 5 − 2 = 3`, which is exactly `b − a + 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [0, 1, 2, 3, 4, 5],
              states: { 2: "active", 3: "compare", 4: "compare", 5: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "after", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "moves",
              left: "b + 1",
              op: "−",
              right: "(a − 1)",
              result: "3",
            },
          ],
        },
        {
          title: "Find list2's tail",
          body:
            "Before attaching list2, remember its last node: that node must later reconnect to the rest of list1.\n\n`tail` walks until `tail.next` is None.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list2",
              nodes: [1000000, 1000001, 1000002],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "Cut out nodes 3 and 4",
          body:
            "`prev.next = list2` overwrites the link that pointed at 3. Nodes 3 and 4 are now unreachable from the head - effectively deleted.\n\n`after` still holds node 5, so the rest of the list is not lost.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [0, 1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "out", 4: "out", 5: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "after", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1000000, 1000001, 1000002],
              states: { 2: "active" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "Join tail to node 5",
          body:
            "`tail.next = after` closes the chain: 0 → 1 → 2 → 1000000 → 1000001 → 1000002 → 5.\n\nOnly two pointers were rewritten - no node was copied.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [0, 1, 2, 1000000, 1000001, 1000002, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "after", index: 6, tone: "mint" }],
            },
          ],
        },
        {
          title: "Return list1",
          body:
            "The head never moved, so `list1` is already the head of the merged list. Every node is visited at most once.\n\nO(n + m) time - and O(1) extra space, the real win over the rebuild.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 1000000, 1000001, 1000002, 5]",
              sub: "O(n + m) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
