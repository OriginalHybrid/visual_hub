import type { Lesson } from "../../lib/types";

export const swappingNodesInALinkedList: Lesson = {
  question: 1721,
  statement:
    "You are given the `head` of a linked list and an integer `k`. Return the head after swapping the values of the `k`th node from the beginning and the `k`th node from the end (the list is 1-indexed). The list has `n` nodes and `1 ≤ k ≤ n`.",
  example: {
    input: "head = [1, 2, 3, 4, 5], k = 2",
    output: "[1, 4, 3, 2, 5]",
    explanation:
      "The 2nd node from the front is 2 and the 2nd from the end is 4. Swapping their values gives [1, 4, 3, 2, 5].",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "array-copy",
      name: "Copy into an array",
      tagline: "A linked list cannot be indexed - copy the values into a Python list, swap there, and write them back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "curr = head",
        "while curr:",
        "    values.append(curr.val)",
        "    curr = curr.next",
        "swap values[k-1] and values[-k]",
        "curr = head",
        "for value in values:",
        "    curr.val = value",
        "    curr = curr.next",
        "return head",
      ],
      code: `def swap_nodes(head, k):
    values = []
    curr = head
    while curr:
        values.append(curr.val)
        curr = curr.next
    values[k - 1], values[-k] = values[-k], values[k - 1]
    curr = head
    for value in values:
        curr.val = value
        curr = curr.next
    return head`,
      steps: [
        {
          title: "Copy values out of the list",
          body:
            "A linked list has no indexing, so the easy route is to copy its values into a Python list. `curr` walks the nodes and `values` grows one entry per node.\n\nHere three values are already copied and `curr` sits on node 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "array", label: "values", values: [1, 2, 3], states: { 2: "active" } },
          ],
        },
        {
          title: "All five values copied",
          body:
            "`curr` is `None`, so the loop stops: `values = [1, 2, 3, 4, 5]`.\n\nFrom here on this is a plain array question - the links do not matter again until we write the values back.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "values", values: [1, 2, 3, 4, 5] },
            { kind: "vars", items: [{ name: "curr", value: "None" }] },
          ],
        },
        {
          title: "Locate both nodes",
          body:
            "The kth node from the front sits at index `k - 1 = 1`. The kth node from the end sits at index `n - k = 5 - 2 = 3` - exactly what Python's negative index `-k = -2` means.\n\nCompute both positions before swapping anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "k-1", index: 1 },
                { name: "-k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "from the front", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "from the end", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "Swap values[1] and values[3]",
          body:
            "Python swaps both entries in one statement: 2 and 4 trade places, so the array becomes `[1, 4, 3, 2, 5]`.\n\nNo node has been touched yet - the linked list still holds the old values.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 4, 3, 2, 5],
              states: { 1: "found", 3: "found" },
              connectors: [{ from: 1, to: 3, label: "2 ↔ 4", tone: "mint" }],
            },
          ],
        },
        {
          title: "Write the values back",
          body:
            "Walk the nodes again and overwrite each `val` with the array entry at the same position. Only values change - every `next` link stays exactly as it was, so the head is still node 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 3, 2, 5],
              states: { 1: "found", 3: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "array", label: "values", values: [1, 4, 3, 2, 5], states: { 1: "found", 3: "found" } },
          ],
        },
        {
          title: "Return the head",
          body:
            "The values are swapped and the structure is untouched: O(n) time, O(n) extra space for the copied array.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 5]",
              sub: "2nd from the front (2) ↔ 2nd from the end (4)",
            },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Count, then walk twice",
      tagline: "Measure the length first, then jump straight to index k-1 and index n-k.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "length = 0; curr = head",
        "while curr:",
        "    length += 1; curr = curr.next",
        "first = head",
        "for _ in range(k - 1): first = first.next",
        "second = head",
        "for _ in range(length - k): second = second.next",
        "first.val, second.val = second.val, first.val",
        "return head",
      ],
      code: `def swap_nodes(head, k):
    length = 0
    curr = head
    while curr:
        length += 1
        curr = curr.next
    first = head
    for _ in range(k - 1):
        first = first.next
    second = head
    for _ in range(length - k):
        second = second.next
    first.val, second.val = second.val, first.val
    return head`,
      steps: [
        {
          title: "Pass 1: count the nodes",
          body:
            "`curr` walks the whole list once and `length` counts what it sees - we need the length to know where the kth-from-end node is.\n\nStart with `length = 0` and `curr` on the head.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "0" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "length = 5",
          body:
            "Every node was visited once and `curr` is now `None`. From the length we get both positions: `k - 1 = 1` and `length - k = 3`.",
          pseudoLine: 3,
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
                { name: "curr", value: "None" },
              ],
            },
          ],
        },
        {
          title: "first starts at the head",
          body:
            "The kth node from the front is `k - 1 = 1` step after the head. Set `first = head` and prepare to walk that many links.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "calc", label: "steps = k − 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "first → node 2",
          body:
            "One step lands `first` on the 2nd node, value 2. This is the node from the beginning.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "first", index: 1 }],
            },
          ],
        },
        {
          title: "second starts at the head",
          body:
            "For the node from the end, reset a second pointer to the head. It must walk `length - k = 5 - 2 = 3` links.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "steps = length − k", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "second → node 4",
          body:
            "Three steps from the head land on index 3, value 4 - the 2nd node from the end (the tail 5 is the 1st).\n\nBoth targets are now pinned; only their values need swapping.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "found", 4: "muted" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap the two values",
          body:
            "`first.val, second.val = second.val, first.val` exchanges 2 and 4. The nodes stay exactly where they are - only the payloads move.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 3, 2, 5],
              states: { 1: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "first.val", value: "4", state: "found" },
                { name: "second.val", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the head",
          body:
            "Two passes but no extra storage: O(n) time and O(1) space. Can we do it in a single pass? That is the next approach.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 5]",
              sub: "two passes · O(n) time, O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass-two-pointers",
      name: "One pass, kth from both ends",
      tagline: "Find the kth node from the front, then let a lagging pointer ride k nodes behind it to the end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = right = None; curr = head",
        "while curr:",
        "    k -= 1",
        "    if right is not None: right = right.next",
        "    if k == 0:",
        "        left = curr          # kth from the front",
        "        right = head         # start the lagging pointer",
        "    curr = curr.next",
        "swap left.val and right.val",
        "return head",
      ],
      code: `def swap_nodes(head, k):
    left = right = None
    curr = head
    while curr:
        k -= 1
        if right:
            right = right.next
        if k == 0:
            left = curr
            right = head
        curr = curr.next
    left.val, right.val = right.val, left.val
    return head`,
      steps: [
        {
          title: "One walk, two targets",
          body:
            "The kth node from the end is the kth node from the front of the reversed list. Instead of measuring the length, `curr` counts down `k` as it walks: when `k` hits 0, `curr` is the kth from the front.\n\nAt that same moment a lagging pointer `right` starts at the head. From then on both advance one node per step, so when `curr` falls off the end, `right` is exactly the kth from the end.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "left", value: "None" },
                { name: "right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Node 1: k 2 → 1",
          body:
            "`k` counts down once per node: `2 - 1 = 1`. `right` is still `None`, so there is nothing to advance, and `k` is not 0 yet.\n\n`curr` moves on to node 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "calc", label: "k after node 1", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "left", value: "None" },
                { name: "right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Node 2: k hits 0 → pin left",
          body:
            "At node 2, `k` becomes `1 - 1 = 0`. That is the signal: `curr` is the kth node from the front, so pin it as `left`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [
                { name: "left", index: 1 },
                { name: "curr", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "k after node 2", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "left", value: "node 2", state: "found" },
                { name: "right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Start right at the head",
          body:
            "The same `if` also sets `right = head`. Both pointers now advance together, keeping a fixed gap of `k` nodes, so `right` stays exactly k nodes behind the moving frontier.\n\n`curr` moves on to node 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "found", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 0, tone: "mint" },
                { name: "curr", index: 2 },
              ],
            },
          ],
        },
        {
          title: "Node 3: right → node 2",
          body:
            "Two moves happen in this iteration: `right` slides to node 2 and `curr` slides to node 4. `k` is now -1 - it has done its job, but the loop keeps going.\n\nFor a moment `right` sits on the same node as `left`; they are independent pointers that happen to cross.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "active", 4: "muted" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
                { name: "curr", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "-1" },
                { name: "right", value: "node 2" },
                { name: "curr", value: "node 4" },
              ],
            },
          ],
        },
        {
          title: "Node 4: right → node 3",
          body:
            "Same slide: `right` moves to node 3 and `curr` to node 5. The gap is unchanged.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 1: "found", 2: "compare", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
                { name: "curr", index: 4 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "-2" },
                { name: "right", value: "node 3" },
              ],
            },
          ],
        },
        {
          title: "Node 5: right → node 4, curr = None",
          body:
            "The last node advances `right` to node 4, then `curr` becomes `None` and the `while` ends.\n\nCheck the landing spot: node 4 is at index 3, and `5 - 3 = 2` nodes remain from there to the end - exactly the original `k`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 1: "found", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "nodes from right to the end",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "= original k → right is the kth from the end",
            },
            { kind: "vars", items: [{ name: "curr", value: "None" }] },
          ],
        },
        {
          title: "Swap left and right",
          body:
            "`left` holds 2 and `right` holds 4. Swap the two values - the nodes themselves never move.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 3, 2, 5],
              states: { 1: "found", 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left.val", value: "4", state: "found" },
                { name: "right.val", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the head",
          body:
            "One pass, two pointers, no length variable: O(n) time and O(1) space - the optimal solution.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 4, 3, 2, 5]",
              sub: "one pass · O(n) time, O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
