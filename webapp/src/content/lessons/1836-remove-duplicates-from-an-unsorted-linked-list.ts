import type { Lesson } from "../../lib/types";

export const removeDuplicatesFromUnsortedLinkedList: Lesson = {
  question: 1836,
  statement:
    "Given the `head` of an unsorted linked list, delete every node whose value appears more than once, so only values that occur exactly once remain. Return the head of the resulting list.",
  example: {
    input: "head = [1, 2, 3, 2]",
    output: "[1, 3]",
    explanation: "2 appears twice, so both 2s are deleted; 1 and 3 each appear once and stay.",
  },
  tags: ["Linked List", "Hash Table"],
  approaches: [
    {
      id: "count-in-list",
      name: "Brute force with count",
      tagline: "Copy the values into a Python list and ask count() about every node.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "node = head",
        "while node:",
        "    vals.append(node.val)",
        "    node = node.next",
        "dummy = cur = ListNode(0, head)",
        "while cur.next:",
        "    if vals.count(cur.next.val) == 1:",
        "        cur = cur.next",
        "    else:",
        "        cur.next = cur.next.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates_unsorted(head):
    vals = []
    node = head
    while node:
        vals.append(node.val)
        node = node.next
    dummy = cur = ListNode(0, head)
    while cur.next:
        if vals.count(cur.next.val) == 1:
            cur = cur.next
        else:
            cur.next = cur.next.next
    return dummy.next`,
      steps: [
        {
          title: "Copy the values out",
          body:
            "A linked list has no indexes, so the literal solution first copies every value into a Python list, where `count` is a one-liner.\n\n`node` starts on the head and `vals` is empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "vars", items: [{ name: "vals", value: "[]" }] },
          ],
        },
        {
          title: "The whole list lands in vals",
          body:
            "The walk visits 1 → 2 → 3 → 2 and stops at `None`: `vals = [1, 2, 3, 2]`.\n\nNothing has been deleted yet - this list only exists for counting.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "array", label: "vals", values: [1, 2, 3, 2] },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Dummy in front of the head",
          body:
            "If the head itself has a duplicate, deleting it needs special care. A dummy node in front removes that edge case: `dummy = cur = ListNode(0, head)`.\n\n`cur` always stays one node before the node being tested.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "1 appears once → keep",
          body:
            "`cur.next` is the 1. `vals.count(1) = 1`, so the node is unique: the condition is true and `cur` moves onto it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "appears", right: "once", result: "keep", verdict: "match", verdictText: "unique → advance" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "2 appears twice → unlink it",
          body:
            "`cur.next` is the first 2 and `vals.count(2) = 2`. The condition fails, so the else branch runs: `cur.next = cur.next.next` skips the node.\n\n`cur` stays on 1 - the new neighbour might be a duplicate too.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "appears", right: "twice", result: "remove", verdictText: "not unique → skip" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "active", 2: "out", 3: "compare" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "3 appears once → keep",
          body:
            "After the splice, `cur.next` is 3. `vals.count(3) = 1`, so `cur` advances again.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "appears", right: "once", result: "keep", verdict: "match", verdictText: "unique → advance" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "The last 2 is unlinked too",
          body:
            "`cur.next` is the second 2, count 2 again, so it is skipped as well: `cur.next = None`. The while condition `cur.next` now fails.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "appears", right: "twice", result: "remove", verdictText: "not unique → skip" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "visited", 2: "out", 3: "active", 4: "out" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "Drop the dummy and the cleaned list is `1 → 3`.\n\n`vals.count` scans the whole list every time, so this costs O(n²) - fine for small inputs, but we can do better.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "list", label: "result", nodes: [1, 3], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[1, 3]", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "count-then-rebuild",
      name: "Count, then rebuild",
      tagline: "One counting pass into a dict, then build a fresh list from the values with count 1.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "node = head",
        "while node:",
        "    counts[node.val] += 1",
        "    node = node.next",
        "dummy = tail = ListNode(0)",
        "node = head",
        "while node:",
        "    if counts[node.val] == 1:",
        "        tail.next = ListNode(node.val)",
        "        tail = tail.next",
        "    node = node.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates_unsorted(head):
    counts = {}
    node = head
    while node:
        counts[node.val] = counts.get(node.val, 0) + 1
        node = node.next
    dummy = tail = ListNode(0)
    node = head
    while node:
        if counts[node.val] == 1:
            tail.next = ListNode(node.val)
            tail = tail.next
        node = node.next
    return dummy.next`,
      steps: [
        {
          title: "Count pass: 1 → 1",
          body:
            "Counting once in a dictionary makes every later check O(1) instead of O(n).\n\nFirst node is 1: `counts.get(1, 0)` is 0, so `counts[1] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "2 → 1",
          body: "Move to 2, a brand-new value: `counts[2] = 0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 → 1",
          body: "Same story for 3: it has never been seen, so `counts[3] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The second 2 → counts[2] = 2",
          body:
            "The last node is another 2. This time `counts.get(2, 0)` is 1, so the entry becomes 2 - the dictionary now records that 2 is a duplicate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", label: "counts[2]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Rebuild with a dummy",
          body:
            "The counts are final: `1 → 1`, `2 → 2`, `3 → 1`. Now walk the list again and copy only unique values into a fresh chain.\n\n`dummy` anchors the result and `tail` marks its end; `node` restarts at the head.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d"],
              states: { 0: "muted" },
              pointers: [{ name: "tail", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 is unique → append",
          body:
            "`counts[1] == 1`, so create a node and attach it: the result becomes `d → 1`, with `tail` on the new node.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "count", right: "1", result: "append", verdict: "match", verdictText: "unique → copy" },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "tail", index: 1 }],
            },
          ],
        },
        {
          title: "2 is duplicated → skip",
          body:
            "`counts[2] == 2`, not 1. No node is created, so both copies of 2 disappear from the result at once.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "count", right: "2", result: "skip", verdictText: "duplicate → no node" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1],
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "tail", index: 1 }],
            },
          ],
        },
        {
          title: "3 is unique → append",
          body: "Append 3: the result is now `d → 1 → 3`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "count", right: "1", result: "append", verdict: "match", verdictText: "unique → copy" },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 3],
              states: { 0: "muted", 1: "found", 2: "found" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "The last 2 is skipped → return",
          body:
            "The second 2 fails the check like the first, `node` becomes `None`, and the loop ends. Return `dummy.next = [1, 3]`.\n\nCounting is O(n) and the rebuild is O(n): linear time with O(n) extra memory.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 3],
              states: { 0: "muted", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "count-splice-in-place",
      name: "Count + splice in place",
      tagline: "Count once, then unlink bad nodes directly - no new nodes are allocated.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = {}",
        "node = head",
        "while node:",
        "    count[node.val] += 1",
        "    node = node.next",
        "dummy = cur = ListNode(0, head)",
        "while cur.next:",
        "    if count[cur.next.val] == 1:",
        "        cur = cur.next",
        "    else:",
        "        cur.next = cur.next.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates_unsorted(head):
    count = {}
    node = head
    while node:
        count[node.val] = count.get(node.val, 0) + 1
        node = node.next
    dummy = cur = ListNode(0, head)
    while cur.next:
        if count[cur.next.val] == 1:
            cur = cur.next
        else:
            cur.next = cur.next.next
    return dummy.next`,
      steps: [
        {
          title: "Count pass: 1 → 1",
          body:
            "The previous approach allocated a whole new list. Here we count first, then unlink nodes from the original chain - the same O(n) time with no copying.\n\n`count[1] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "2 → 1",
          body: "A new value again: `count[2] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 → 1",
          body: "And 3: `count[3] = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The second 2 → count[2] = 2",
          body:
            "The last 2 already has an entry, so it is incremented to 2. Now the map knows every duplicated value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            { kind: "calc", label: "count[2]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Anchor with a dummy",
          body:
            "`dummy = cur = ListNode(0, head)`: `cur` sits before the first real node, so even deleting the head is just another `cur.next` assignment.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "count[1] = 1 → keep",
          body:
            "`cur.next` holds 1 and its count is 1, so the node stays. `cur = cur.next` moves the cursor onto it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "count", right: "1", result: "keep", verdict: "match", verdictText: "unique → advance" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "count[2] = 2 → splice",
          body:
            "The next node is 2 with count 2. Take the else branch: `cur.next = cur.next.next` makes 1 point straight at 3. The 2 is unlinked, not copied - `cur` stays put.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "count", right: "2", result: "unlink", verdictText: "duplicate → bypass" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "active", 2: "out", 3: "compare" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "count[3] = 1 → keep",
          body:
            "Now `cur.next` is 3, count 1, so the cursor advances. The chain is already `1 → 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "count", right: "1", result: "keep", verdict: "match", verdictText: "unique → advance" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "count[2] = 2 → splice again",
          body:
            "The last 2 is bypassed too: `cur.next = cur.next.next` sets `3.next = None`. `cur.next` is now `None`, so the loop ends.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "count", right: "2", result: "unlink", verdictText: "duplicate → bypass" },
            {
              kind: "list",
              label: "chain",
              nodes: ["d", 1, 2, 3, 2],
              states: { 0: "muted", 1: "visited", 2: "out", 3: "active", 4: "out" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The dummy is dropped and the result is `1 → 3`.\n\nOne counting pass plus one splicing pass, each O(n): O(n) time and O(n) space for the count map - the expected interview solution.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "list", label: "result", nodes: [1, 3], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[1, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
