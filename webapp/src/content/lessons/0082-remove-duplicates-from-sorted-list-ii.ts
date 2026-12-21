import type { Lesson } from "../../lib/types";

export const removeDuplicatesListII: Lesson = {
  question: 82,
  statement:
    "Given the `head` of a sorted linked list, delete all nodes that have duplicate numbers, leaving only the distinct numbers from the original list. Return the linked list sorted as well.",
  example: {
    input: "head = [1, 2, 3, 3, 4, 4, 5]",
    output: "[1, 2, 5]",
    explanation: "3 and 4 each appear twice, so every copy of them is removed.",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect + rebuild",
      tagline: "Copy the values out, count them, and build a fresh list from the values that appear once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "node = head",
        "while node:",
        "    values.append(node.val)",
        "    node = node.next",
        "counts = {}",
        "for v in values:",
        "    counts[v] = counts.get(v, 0) + 1",
        "dummy = tail = ListNode(0)",
        "for v in values:",
        "    if counts[v] == 1:",
        "        tail.next = ListNode(v)",
        "        tail = tail.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates(head):
    values = []
    node = head
    while node:
        values.append(node.val)
        node = node.next
    counts = {}
    for v in values:
        counts[v] = counts.get(v, 0) + 1
    dummy = tail = ListNode(0)
    for v in values:
        if counts[v] == 1:
            tail.next = ListNode(v)
            tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "Copy the first value",
          body:
            "This approach ignores the links entirely: copy every value into a plain array, then decide there.\n\n`node` starts on the first node, so append `1` and move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 3, 4, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "values", values: [1], states: { 0: "active" }, caption: "collected so far" },
          ],
        },
        {
          title: "The whole list is copied",
          body:
            "`node` walks 1 → 2 → 3 → 3 → 4 → 4 → 5 and lands on `None`. The array now holds every value, duplicates included - nothing has been removed yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Count every value",
          body:
            "A dictionary maps each value to how many times it appeared. For example the two 3s give `counts[3] = 1 + 1 = 2`.\n\nFinal counts: `1 → 1`, `2 → 1`, `3 → 2`, `4 → 2`, `5 → 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 3, 4, 4, 5],
              states: { 2: "active", 3: "active", 4: "active", 5: "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", label: "how often does 3 appear?", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Start an empty result list",
          body:
            "`dummy` is a fake node in front of the answer and `tail` always points at the last real node. Starting both on the dummy makes appending uniform - even when the very first value is a duplicate.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["d"],
              states: { 0: "muted" },
              pointers: [{ name: "tail", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dummy", value: "ListNode(0)" },
                { name: "tail", value: "→ dummy" },
              ],
            },
          ],
        },
        {
          title: "1 is unique → append it",
          body:
            "`counts[1] = 1`, so it survives. Create a new node with value 1, attach it after `tail`, then move `tail` onto it.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "counts[1] = 1 → keep",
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
          title: "2 is unique → append it",
          body:
            "Same check for 2: `counts[2] = 1`, so another node is appended. The result chain is now `1 → 2`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "counts[2] = 1 → keep",
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2],
              states: { 0: "muted", 1: "visited", 2: "found" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "3 repeats → skip it",
          body:
            "`counts[3] = 2`: not unique, so no node is created and `tail` stays put. The next value, 4, also has count 2 - exactly the same skip.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "1",
              result: "False",
              verdictText: "counts[3] = 2 → skip",
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 3, 4, 4, 5],
              states: { 2: "compare", 3: "compare", 4: "compare", 5: "compare" },
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2],
              states: { 0: "muted", 1: "visited", 2: "visited" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "5 survives → append it",
          body:
            "`counts[5] = 1`, so the last value becomes a node. The result is `1 → 2 → 5` - every repeated value gone.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "counts[5] = 1 → keep",
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "tail", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The dummy is thrown away and `dummy.next` is the rebuilt head. One full pass plus one rebuild - O(n) time, but a whole second list, so O(n) space.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 5]", sub: "rebuilt from the values with count 1" },
          ],
        },
      ],
    },
    {
      id: "count-unlink",
      name: "Count + unlink",
      tagline: "Count each value once, then walk with prev/cur and cut every node whose value repeats.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "cur = head",
        "while cur:",
        "    counts[cur.val] = counts.get(cur.val, 0) + 1",
        "    cur = cur.next",
        "dummy = ListNode(0)",
        "dummy.next = head",
        "prev, cur = dummy, head",
        "while cur:",
        "    if counts[cur.val] > 1:",
        "        prev.next = cur.next",
        "    else:",
        "        prev = cur",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates(head):
    counts = {}
    cur = head
    while cur:
        counts[cur.val] = counts.get(cur.val, 0) + 1
        cur = cur.next
    dummy = ListNode(0)
    dummy.next = head
    prev, cur = dummy, head
    while cur:
        if counts[cur.val] > 1:
            prev.next = cur.next
        else:
            prev = cur
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Count pass: bump 3",
          body:
            "First pass: walk the original list and tally each value. When the second 3 is reached its counter goes from 1 to 2.\n\n`counts[3] = counts.get(3, 0) + 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "second 3", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Counts are complete",
          body:
            "After the walk: `{1: 1, 2: 1, 3: 2, 4: 2, 5: 1}`. The values with count 2 are exactly the ones that must disappear entirely.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Second pass: dummy + prev/cur",
          body:
            "Now unlink in place. `dummy` sits before the head so `prev` always has a node to rewire - even when the head itself is a duplicate.\n\n`prev` starts on the dummy, `cur` on the first node.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "dummy" },
                { name: "cur", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 is unique → keep it",
          body:
            "`counts[1] = 1`, which is not greater than 1, so the node stays. The else branch advances both pointers: `prev` becomes the 1-node and `cur` becomes 2.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "2 is unique → keep it",
          body:
            "Same result for 2: `counts[2] = 1` is not greater than 1, so `prev` moves onto it and `cur` advances to the first 3.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "3 repeats → cut both 3s",
          body:
            "At the first 3: `counts[3] = 2 > 1`, so `prev.next = cur.next` jumps over it. `cur` then lands on the second 3 - same count, same cut - so both copies vanish while `prev` never moves.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdictText: "counts[3] = 2 → unlink",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "4 repeats → cut both 4s",
          body:
            "The first 4 also has count 2, so it is unlinked, then the second 4 gets the identical treatment. `prev` is still the 2-node; `cur` ends on 5.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdictText: "counts[4] = 2 → unlink",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out", 7: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 7, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "5 is unique → keep it",
          body:
            "`counts[5] = 1` is not greater than 1, so `prev` moves onto 5 and `cur` becomes `None`. The loop ends.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out", 7: "visited" },
              pointers: [{ name: "prev", index: 7 }],
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The surviving chain is `1 → 2 → 5`. The list was never copied - only rewired - so the extra space is just the counts dictionary: O(n).",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 5]", sub: "O(n) time · O(n) space for counts" },
          ],
        },
      ],
    },
    {
      id: "dummy-skip-runs",
      name: "Dummy + skip runs",
      tagline: "A sentinel before the head lets prev cut a whole run of equal values in one move - no extra memory.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = ListNode(0)",
        "dummy.next = head",
        "prev, cur = dummy, head",
        "while cur:",
        "    if cur.next and cur.next.val == cur.val:",
        "        val = cur.val",
        "        while cur and cur.val == val:",
        "            cur = cur.next",
        "        prev.next = cur",
        "    else:",
        "        prev = cur",
        "        cur = cur.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates(head):
    dummy = ListNode(0)
    dummy.next = head
    prev, cur = dummy, head
    while cur:
        if cur.next and cur.next.val == cur.val:
            val = cur.val
            while cur and cur.val == val:
                cur = cur.next
            prev.next = cur
        else:
            prev = cur
            cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "A sentinel in front of head",
          body:
            "`prev` is the last node we are sure to keep; `cur` scans ahead. The dummy guarantees `prev` exists even if the first values are duplicates.\n\nStart: `prev` on the dummy, `cur` on 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 0: "muted", 1: "active" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "1 and 2 differ → advance",
          body:
            "Compare `cur.val = 1` with `cur.next.val = 2`. They differ, so 1 is not part of a run: keep it and move both pointers.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "2 and 3 differ → advance",
          body:
            "`2 == 3` is false, so 2 is safe as well. `prev` moves to 2 and `cur` moves to the first 3.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "3 equals 3 → a run starts",
          body:
            "Now `cur.next.val == cur.val` is true: this value appears more than once, so **no** copy may survive. Remember the value before moving.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "duplicate run detected",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "compare", 4: "compare" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Skip the run and splice",
          body:
            "With `val = 3`, the inner loop walks `cur` past every 3 - from index 3 to index 4 and finally to 4. Then `prev.next = cur` makes the 2-node point straight at 4.\n\nBoth 3s are gone in a single splice.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "val", value: "3" }, { name: "run length", value: "2" }] },
          ],
        },
        {
          title: "4 equals 4 → another run",
          body:
            "`cur` is on the first 4 and its neighbour is also 4, so the same branch runs again: remember `val = 4` and skip.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "duplicate run detected",
            },
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "compare", 6: "compare" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Skip the 4s and splice",
          body:
            "The inner loop moves `cur` from the first 4 to 5, and `prev.next = cur` reconnects 2 to 5. Note that `prev` has not moved since node 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out", 7: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 7, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "val", value: "4" }, { name: "run length", value: "2" }] },
          ],
        },
        {
          title: "5 is last → keep and stop",
          body:
            "`cur.next` is `None`, so the else branch runs: `prev` moves to 5 and `cur` becomes `None`. The while loop ends.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 3, 4, 4, 5],
              states: { 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out", 7: "visited" },
              pointers: [{ name: "prev", index: 7 }],
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "`dummy.next` is the head of the cleaned list: `1 → 2 → 5`.\n\nEach node is visited once by `cur`, and nothing is allocated per value - O(n) time, O(1) space.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
