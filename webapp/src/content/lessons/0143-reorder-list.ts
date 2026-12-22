import type { Lesson } from "../../lib/types";

export const reorderList: Lesson = {
  question: 143,
  statement:
    "Given the `head` of a singly linked list `L0 → L1 → … → Ln`, reorder it in place to `L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …`. You may not change node values - only the links between nodes.",
  example: {
    input: "head = [1,2,3,4]",
    output: "[1,4,2,3]",
    explanation: "Take the first node, then the last, then the second, then the second-to-last: 1 → 4 → 2 → 3.",
  },
  tags: ["Linked List", "Two Pointers", "Stack"],
  approaches: [
    {
      id: "nodes-array",
      name: "Array of nodes",
      tagline: "Walking a linked list backward is slow - copy the nodes into an array and index both ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if head is None: return",
        "nodes = every node, in order",
        "i, j = 0, len(nodes) - 1",
        "while i < j:",
        "    nodes[i].next = nodes[j]",
        "    i += 1",
        "    if i == j: break",
        "    nodes[j].next = nodes[i]",
        "    j -= 1",
        "nodes[i].next = None",
      ],
      code: `def reorder_list(head):
    if not head:
        return
    nodes = []
    cur = head
    while cur:
        nodes.append(cur)
        cur = cur.next
    i, j = 0, len(nodes) - 1
    while i < j:
        nodes[i].next = nodes[j]
        i += 1
        if i == j:
            break
        nodes[j].next = nodes[i]
        j -= 1
    nodes[i].next = None`,
      steps: [
        {
          title: "Collect the nodes in an array",
          body:
            "A linked list only walks forward, but the reordered list needs the back half in reverse. The trick: copy the nodes into an array, where both ends are indexable.\n\nAfter the walk, `nodes = [1, 2, 3, 4]`, `i = 0` and `j = 3`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Link front to back: 1 → 4",
          body:
            "`nodes[0].next = nodes[3]` rewires 1 to point at 4. The array keeps every node reachable even after links are overwritten - that is why this approach is safe.\n\nThe merged order starts `[1, 4]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "list",
              label: "merged order",
              nodes: [1, 4],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Advance i: 1, still not j",
          body:
            "`i += 1` gives 1. The guard `i == j` is false (1 ≠ 3), so no break - the two ends still have nodes to splice.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "list",
              label: "merged order",
              nodes: [1, 4],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "3" },
                { name: "i == j", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link back to front: 4 → 2",
          body:
            "`nodes[3].next = nodes[1]` puts 2 right after 4. Then `j -= 1` makes `j = 2`.\n\nMerged order: `[1, 4, 2]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "list",
              label: "merged order",
              nodes: [1, 4, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Loop again: 2 → 3",
          body:
            "The condition is re-checked first: `i = 1 < j = 2`, so the loop runs again. `nodes[1].next = nodes[2]` links 2 to 3.\n\nMerged order: `[1, 4, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "list",
              label: "merged order",
              nodes: [1, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "i becomes 2 = j → break",
          body:
            "`i += 1` gives 2, which now equals `j = 2`. The middle node has no partner left, so `break` exits before it could be linked to itself.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4],
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "j", value: "2" },
                { name: "i == j", value: "yes → break", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Close the tail: 3.next = None",
          body:
            "The last write `nodes[i].next = None` terminates the chain at 3. Without it, 3 would still point at 4 and the list would loop forever: 3 → 4 → 2 → 3.\n\nFinal order: `1 → 4 → 2 → 3`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "result",
              value: "[1, 4, 2, 3]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "second-half-stack",
      name: "Stack the second half",
      tagline: "Find the middle, stack the back half, then interleave - the stack hands you nodes in reverse.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next",
        "    fast = fast.next.next",
        "stack = []",
        "node = slow.next",
        "slow.next = None",
        "while node:",
        "    stack.append(node)",
        "    node = node.next",
        "left = head",
        "while stack:",
        "    right = stack.pop()",
        "    right.next = left.next",
        "    left.next = right",
        "    left = right.next",
      ],
      code: `def reorder_list(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    stack = []
    node = slow.next
    slow.next = None
    while node:
        stack.append(node)
        node = node.next
    left = head
    while stack:
        right = stack.pop()
        right.next = left.next
        left.next = right
        left = right.next`,
      steps: [
        {
          title: "Find the middle: slow stops at 3",
          body:
            "`fast` moves two nodes per round, `slow` one. After two rounds `fast` sits on 5 and cannot jump two more, so the loop ends with `slow` on 3 (index 2) - the middle.\n\n`fast` covered 4 hops, `slow` 2 - exactly half. (We trace `[1, 2, 3, 4, 5]` here: the odd length makes the split visible.)",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Cut after 3: two lists",
          body:
            "`node = slow.next` is 4, and `slow.next = None` closes the first half. Now `[1, 2, 3]` and `[4, 5]` are separate lists - the front half and the back half.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "list", label: "first half", nodes: [1, 2, 3], states: { 2: "active" } },
            { kind: "list", label: "second half", nodes: [4, 5], states: { 0: "active" } },
          ],
        },
        {
          title: "Push the back half: [4, 5]",
          body:
            "Walk the second half and push each node: 4, then 5. A stack returns them in the opposite order - 5 first, then 4 - which is exactly the reversed back half we need.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "list", label: "second half", nodes: [4, 5], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Pop 5, splice after 1",
          body:
            "`right = stack.pop()` is 5 and `left = 1`. Compute first: `left.next` is 2, so `right.next = 2` (5 → 2). Then `left.next = 5` (1 → 5), and `left` advances to 2.\n\nMerged so far: `1 → 5 → 2 → 3`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [1, 5, 2, 3],
              states: { 0: "visited", 1: "found", 2: "active", 3: "muted" },
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "right", value: "5" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pop 4, splice after 2",
          body:
            "`right = 4`, `left = 2`. Compute: `left.next` is 3, so `4.next = 3`. Then `2.next = 4`, and `left` moves to 3.\n\nThe stack is empty, so the loop ends. Merged: `1 → 5 → 2 → 4 → 3`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [1, 5, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "right", value: "4" },
                { name: "left", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Done: [1, 5, 2, 4, 3]",
          body:
            "Every pop spliced one back-half node between two front-half nodes, so the list is fully reordered in place.\n\nEach node was pushed and popped once: O(n) time, O(n) extra space for the stack.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 5, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "result",
              value: "[1, 5, 2, 4, 3]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "split-reverse-merge",
      name: "Split, reverse, merge",
      tagline: "Cut the list in half, reverse the back half, then weave the two halves together.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if head is None or head.next is None: return",
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next",
        "    fast = fast.next.next",
        "second = slow.next",
        "slow.next = None",
        "prev = None",
        "while second:",
        "    nxt = second.next",
        "    second.next = prev",
        "    prev = second",
        "    second = nxt",
        "first, second = head, prev",
        "while second:",
        "    nxt1, nxt2 = first.next, second.next",
        "    first.next = second",
        "    second.next = nxt1",
        "    first, second = nxt1, nxt2",
      ],
      code: `def reorder_list(head):
    if not head or not head.next:
        return
    slow, fast = head, head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    second = slow.next
    slow.next = None
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    first, second = head, prev
    while second:
        nxt1, nxt2 = first.next, second.next
        first.next = second
        second.next = nxt1
        first, second = nxt1, nxt2`,
      steps: [
        {
          title: "Find the middle: slow stops at 3",
          body:
            "`slow` and `fast` start together; `fast` takes two hops per round. It reaches 5 and stops (no two more nodes), leaving `slow` on 3 at index 2.\n\nEverything from 4 on is the back half. (We trace `[1, 2, 3, 4, 5]` here, where the split is uneven.)",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 2: "active", 4: "compare" },
              pointers: [
                { name: "slow", index: 2 },
                { name: "fast", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Split: second = [4, 5]",
          body:
            "`second = slow.next` is 4, and `slow.next = None` cuts the chain. `first` is now `[1, 2, 3]` and `second` is `[4, 5]` - two independent lists.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "list", label: "first", nodes: [1, 2, 3], states: { 2: "active" } },
            { kind: "list", label: "second", nodes: [4, 5], states: { 0: "active" } },
          ],
        },
        {
          title: "Reverse step 1: take 4",
          body:
            "`prev = None`, `second = 4`. Save `nxt = 5`, then flip the link: `4.next = prev` (None), `prev = 4`, `second = 5`.\n\nThe back half is rebuilt backwards, one node at a time.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "list", label: "reversed", nodes: [4], states: { 0: "found" } },
            { kind: "list", label: "remaining", nodes: [5], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4" },
                { name: "second", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Reverse step 2: 5 → 4",
          body:
            "`nxt = None`, then `5.next = prev` (4), `prev = 5`, `second = None`. The loop ends with `prev = 5` at the head of the reversed half `5 → 4`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "list", label: "reversed", nodes: [5, 4], states: { 0: "found", 1: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "5" },
                { name: "second", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Merge: 5 after 1",
          body:
            "`first = 1`, `second = 5`. Save both nexts first: `nxt1 = 2`, `nxt2 = 4`. Then splice: `1.next = 5` and `5.next = 2`, and advance `first = 2`, `second = 4`.\n\nChain so far: `1 → 5 → 2 → 3`.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [1, 5, 2, 3],
              states: { 0: "visited", 1: "found", 2: "active", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2" },
                { name: "second", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Merge: 4 after 2",
          body:
            "`first = 2`, `second = 4`: `nxt1 = 3`, `nxt2 = None`. Splice: `2.next = 4` and `4.next = 3`, then advance both. `second` is None, so the weaving is complete.\n\nFinal order: `1 → 5 → 2 → 4 → 3`.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [1, 5, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Done: [1, 5, 2, 4, 3]",
          body:
            "`second` is None, so the merge loop ends. The list is reordered in place using only a few pointers - no array or stack.\n\nFinding the middle, reversing and merging each touch every node once: O(n) time, O(1) extra space.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 5, 2, 4, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "result",
              value: "[1, 5, 2, 4, 3]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
