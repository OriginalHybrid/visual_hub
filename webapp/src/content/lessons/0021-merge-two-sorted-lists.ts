import type { Lesson } from "../../lib/types";

export const mergeTwoSortedLists: Lesson = {
  question: 21,
  statement:
    "You are given the heads of two sorted linked lists `list1` and `list2`. Splice their nodes into one sorted linked list and return its head - the nodes should be reused, not copied into a brand-new list.",
  example: {
    input: "list1 = [1, 2, 4], list2 = [1, 3, 4]",
    output: "[1, 1, 2, 3, 4, 4]",
    explanation: "Both lists are already sorted, so we only need to interleave their nodes in order.",
  },
  tags: ["Linked List", "Recursion"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect + sort",
      tagline: "Copy every value into an array, sort it, then build a fresh list.",
      time: "O((n + m) log(n + m))",
      space: "O(n + m)",
      pseudocode: [
        "values = []",
        "while list1:",
        "    values.append(list1.val)",
        "    list1 = list1.next",
        "while list2:",
        "    values.append(list2.val)",
        "    list2 = list2.next",
        "values.sort()",
        "build a new list from values",
        "return its head",
      ],
      code: `def merge_two_lists(list1, list2):
    values = []
    while list1:
        values.append(list1.val)
        list1 = list1.next
    while list2:
        values.append(list2.val)
        list2 = list2.next
    values.sort()
    dummy = curr = ListNode(0)
    for val in values:
        curr.next = ListNode(val)
        curr = curr.next
    return dummy.next`,
      steps: [
        {
          title: "Two sorted lists, one empty array",
          body:
            "The simplest plan ignores the linked structure: copy every value into an array, sort it, and build a brand-new list. No pointer gymnastics at all.\n\n`values` starts empty and both heads are at their first node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              pointers: [{ name: "list1", index: 0 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              pointers: [{ name: "list2", index: 0 }],
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "Copy list1: 1, 2, 4",
          body:
            "Walk `list1` from head to tail, appending each value. The pointer advances one node per iteration until the list is exhausted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "list1", index: 2 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              pointers: [{ name: "list2", index: 0 }],
            },
            { kind: "vars", items: [{ name: "values", value: "[1, 2, 4]" }] },
          ],
        },
        {
          title: "Copy list2: 1, 3, 4",
          body:
            "Same walk on the second list. The array is now `[1, 2, 4, 1, 3, 4]` - in visit order, not sorted order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "list2", index: 2 }],
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 4, 1, 3, 4],
            },
          ],
        },
        {
          title: "Sort: 1, 1, 2, 3, 4, 4",
          body:
            "`values.sort()` puts everything in order - O(k log k) for k = n + m elements. Compare the two rows: the same values, only rearranged.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 2, 4, 1, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "array",
              label: "after",
              values: [1, 1, 2, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Rebuild fresh nodes",
          body:
            "One pass over the sorted array creates a new node per value, chained behind a dummy head. `curr` always points at the last node built, so appending is O(1).\n\nThree nodes exist so far - the loop still has 3, 4, 4 to go.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "new list being built",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "Skipping the fake head gives `1 → 1 → 2 → 3 → 4 → 4`. Correct - but we allocated a whole second list and sorted values that arrived already sorted.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why not stop here",
            text: "Sorting throws away the one free fact: both inputs are already sorted. The next approaches merge instead of sorting.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 2, 3, 4, 4]",
              sub: "dummy.next",
            },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursive merge",
      tagline: "The smaller head is the answer's head; recurse on the rest.",
      time: "O(n + m)",
      space: "O(n + m) for the call stack",
      pseudocode: [
        "def merge(l1, l2):",
        "    if not l1: return l2",
        "    if not l2: return l1",
        "    if l1.val <= l2.val:",
        "        l1.next = merge(l1.next, l2)",
        "        return l1",
        "    else:",
        "        l2.next = merge(l1, l2.next)",
        "        return l2",
      ],
      code: `def merge_two_lists(list1, list2):
    if not list1:
        return list2
    if not list2:
        return list1
    if list1.val <= list2.val:
        list1.next = merge_two_lists(list1.next, list2)
        return list1
    else:
        list2.next = merge_two_lists(list1, list2.next)
        return list2`,
      steps: [
        {
          title: "Call 1: compare 1 with 1",
          body:
            "The recursive idea: the smaller head must be the head of the answer, and the rest is the same problem on shorter lists.\n\nCall 1 receives `1→2→4` and `1→3→4`. Compute the comparison first: `1 <= 1` → **True**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "merge", args: "1→2→4 · 1→3→4", state: "active" }],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "l1", index: 0 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<=", right: "1", result: "True" },
          ],
        },
        {
          title: "Take 1, recurse on the rest",
          body:
            "True selects the `if` branch: node 1 from `list1` will be returned, and its `next` will be whatever `merge(2→4, 1→3→4)` returns. That call is pushed on top - the current frame now waits for it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "2→4 · 1→3→4", state: "active" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "chosen so far (links attach on unwind)",
              nodes: [1],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "Call 2: compare 2 with 1",
          body:
            "The new frame has heads 2 and 1. Compute `2 <= 1` → **False**: this time the first list's head is bigger.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "2→4 · 1→3→4", state: "active" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False" },
          ],
        },
        {
          title: "Take 1 from list2",
          body:
            "False means the `else` branch: node 1 from `list2` is returned, and `merge(2→4, 3→4)` is called for the rest. `list2` advances to its next node.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "2→4 · 3→4", state: "active" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            {
              kind: "list",
              label: "chosen so far (links attach on unwind)",
              nodes: [1, 1],
              states: { 0: "visited", 1: "visited" },
            },
          ],
        },
        {
          title: "Call 3: compare 2 with 3",
          body: "Heads are 2 and 3 now: `2 <= 3` → **True**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "2→4 · 3→4", state: "active" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "3", result: "True" },
          ],
        },
        {
          title: "Take 2, recurse",
          body:
            "The `if` branch returns node 2 and calls `merge(4, 3→4)`. The frames pile up: each waiting frame holds a node whose `next` is not known yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "4 · 3→4", state: "active" },
                { name: "merge", args: "2→4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "l1", index: 2 }],
            },
            {
              kind: "list",
              label: "chosen so far (links attach on unwind)",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Call 4: compare 4 with 3",
          body: "`4 <= 3` → **False** - so the next node comes from `list2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "4 · 3→4", state: "active" },
                { name: "merge", args: "2→4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: "<=", right: "3", result: "False" },
          ],
        },
        {
          title: "Take 3, recurse",
          body: "The `else` branch returns node 3 and calls `merge(4, 4)`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "4 · 4", state: "active" },
                { name: "merge", args: "4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "l2", index: 2 }],
            },
            {
              kind: "list",
              label: "chosen so far (links attach on unwind)",
              nodes: [1, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Call 5: compare 4 with 4",
          body: "`4 <= 4` → **True** - the tie goes to `list1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "4 · 4", state: "active" },
                { name: "merge", args: "4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: "<=", right: "4", result: "True" },
          ],
        },
        {
          title: "Take 4, then hit the base case",
          body:
            "Node 4 from `list1` is returned, and `merge(None, 4)` is called. That call hits `if not list1: return list2` and hands back `4` immediately - the recursion finally stops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge", args: "None · 4", state: "returning" },
                { name: "merge", args: "4 · 4", state: "waiting" },
                { name: "merge", args: "4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 3→4", state: "waiting" },
                { name: "merge", args: "2→4 · 1→3→4", state: "waiting" },
                { name: "merge", args: "1→2→4 · 1→3→4", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "list",
              label: "chosen so far (links attach on unwind)",
              nodes: [1, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
          ],
        },
        {
          title: "Unwind: links attach from the bottom",
          body:
            "The base case returned `4`. Each waiting frame now attaches its node in front: `4→4`, then `3→4→4`, `2→...`, until the top frame returns the full merged list `1→1→2→3→4→4`.\n\nEvery node was visited once, but the call stack is as deep as the combined list length.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "merge", args: "call 1 returns 1→1→2→3→4→4", state: "done" },
                { name: "merge", args: "call 2 returns 1→2→3→4→4", state: "done" },
                { name: "merge", args: "call 3 returns 2→3→4→4", state: "done" },
              ],
            },
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 2, 3, 4, 4]",
              sub: "O(n + m) time · O(n + m) stack space",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-dummy",
      name: "Iterative merge with dummy",
      tagline: "Splice nodes one comparison at a time behind a dummy head. No recursion, no new nodes.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "dummy = ListNode(0)",
        "curr = dummy",
        "while list1 and list2:",
        "    if list1.val <= list2.val:",
        "        curr.next = list1",
        "        list1 = list1.next",
        "    else:",
        "        curr.next = list2",
        "        list2 = list2.next",
        "    curr = curr.next",
        "curr.next = list1 or list2",
        "return dummy.next",
      ],
      code: `def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    curr = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            curr.next = list1
            list1 = list1.next
        else:
            curr.next = list2
            list2 = list2.next
        curr = curr.next
    curr.next = list1 or list2
    return dummy.next`,
      steps: [
        {
          title: "Set up dummy and curr",
          body:
            "`dummy` is a fake node in front of the result - it removes every “is this the first node?” special case. `curr` always points at the last node already spliced in.\n\nThe two pointers start at the heads of the input lists.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              pointers: [{ name: "list1", index: 0 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              pointers: [{ name: "list2", index: 0 }],
            },
            {
              kind: "list",
              label: "merged (behind dummy)",
              nodes: [0],
              states: { 0: "visited" },
              pointers: [{ name: "curr", index: 0 }],
            },
          ],
        },
        {
          title: "Compare heads: 1 vs 1",
          body:
            "The loop takes one node per round: the smaller head. Compute the comparison before touching anything: `1 <= 1` → **True**.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "list1", index: 0 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "list2", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<=", right: "1", result: "True" },
          ],
        },
        {
          title: "Link list1's 1",
          body:
            "True → `curr.next = list1` attaches node 1, then `list1` moves on. `curr` follows to the node just attached, ready for the next splice.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              pointers: [{ name: "list2", index: 0 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
          ],
        },
        {
          title: "Compare heads: 2 vs 1",
          body: "New heads: `2 <= 1` → **False**. The second list holds the smaller node now.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "list2", index: 0 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False" },
          ],
        },
        {
          title: "Link list2's 1",
          body:
            "The `else` branch attaches `list2`'s node instead, then advances `list2`. The merged list is now `1 → 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list2", index: 1 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "curr", index: 1 }],
            },
          ],
        },
        {
          title: "Compare heads: 2 vs 3",
          body: "`2 <= 3` → **True**, so the next splice comes from `list1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list1", index: 1 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list2", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<=", right: "3", result: "True" },
          ],
        },
        {
          title: "Link list1's 2",
          body: "Attach node 2 and advance `list1` to 4. The merged list grows to `1 → 1 → 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list1", index: 2 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list2", index: 1 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
          ],
        },
        {
          title: "Compare heads: 4 vs 3",
          body: "`4 <= 3` → **False**: this node comes from `list2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list1", index: 2 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "list2", index: 1 }],
            },
            { kind: "calc", left: "4", op: "<=", right: "3", result: "False" },
          ],
        },
        {
          title: "Link list2's 3",
          body: "Attach 3 and advance `list2` to its last node. Merged: `1 → 1 → 2 → 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list1", index: 2 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list2", index: 2 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
          ],
        },
        {
          title: "Compare heads: 4 vs 4",
          body: "`4 <= 4` → **True** - on a tie the `if` branch wins, so `list1`'s node goes first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list1", index: 2 }],
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list2", index: 2 }],
            },
            { kind: "calc", left: "4", op: "<=", right: "4", result: "True" },
          ],
        },
        {
          title: "Link 4 → list1 is empty",
          body:
            "Attach `list1`'s last node. `list1` becomes `None`, so the while condition `list1 and list2` fails and the loop exits - no more comparisons are needed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "list1",
              nodes: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "list",
              label: "list2",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list2", index: 2 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "curr", index: 4 }],
            },
          ],
        },
        {
          title: "Attach the rest and return",
          body:
            "One list is exhausted, so everything left in the other is already sorted and bigger: `curr.next = list1 or list2` appends `4` in one move.\n\nFinally `return dummy.next` drops the fake head → `1 → 1 → 2 → 3 → 4 → 4`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "list2 (remaining)",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "list2", index: 2 }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "found" },
              pointers: [{ name: "curr", index: 4 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 1, 2, 3, 4, 4]",
              sub: "O(n + m) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
