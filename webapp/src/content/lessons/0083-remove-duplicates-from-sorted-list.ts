import type { Lesson } from "../../lib/types";

export const removeDuplicatesList: Lesson = {
  question: 83,
  statement:
    "Given the `head` of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.",
  example: {
    input: "head = [1, 1, 2]",
    output: "[1, 2]",
    explanation: "The two 1s collapse into one node, and 2 stays as it is.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "rebuild-with-set",
      name: "Rebuild with a set",
      tagline: "Remember every value already copied, and append a new node only the first time you see it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "dummy = tail = ListNode(0)",
        "cur = head",
        "while cur:",
        "    if cur.val not in seen:",
        "        seen.add(cur.val)",
        "        tail.next = ListNode(cur.val)",
        "        tail = tail.next",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def delete_duplicates(head):
    seen = set()
    dummy = tail = ListNode(0)
    cur = head
    while cur:
        if cur.val not in seen:
            seen.add(cur.val)
            tail.next = ListNode(cur.val)
            tail = tail.next
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Set up the set and a fresh list",
          body:
            "The most literal solution: build a brand-new list, copying a value only the first time it appears. `seen` remembers what was copied, `tail` is the end of the new list.\n\n`cur` starts on the original head.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["d"],
              states: { 0: "muted" },
              pointers: [{ name: "tail", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing copied yet" },
          ],
        },
        {
          title: "Is 1 in seen?",
          body:
            "Before copying anything, ask whether the value was already handled. `seen` is empty, so the answer is no - 1 is new.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "1 not found" },
            { kind: "calc", left: "1", op: "in", right: "seen", result: "False" },
          ],
        },
        {
          title: "Copy 1 into the result",
          body:
            "Add 1 to `seen` and append a node with value 1. The result is now `d → 1`, with `tail` on the new node.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "new" }] },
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
          title: "The second 1 is already seen → skip",
          body:
            "`cur` moves to the next node, another 1. This time the lookup says it is already in `seen`, so no node is copied - the duplicate simply disappears from the result.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓", state: "found" }] },
            { kind: "calc", left: "1", op: "in", right: "seen", result: "True", verdictText: "already copied → skip" },
          ],
        },
        {
          title: "Is 2 in seen?",
          body:
            "`cur` advances to 2. The lookup returns False - 2 has never been copied, so it deserves a node.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }], emptyHint: "2 not found" },
            { kind: "calc", left: "2", op: "in", right: "seen", result: "False" },
          ],
        },
        {
          title: "Copy 2 into the result",
          body:
            "Append 2: `seen` becomes `{1, 2}` and the result chain is `1 → 2`. `cur` then reaches `None` and the loop ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "✓" }, { key: "2", value: "✓", state: "new" }] },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2],
              states: { 0: "muted", 1: "found", 2: "found" },
              pointers: [{ name: "tail", index: 2 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "Drop the dummy and return `1 → 2`. One pass, but a set plus a second list - O(n) time and O(n) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2],
              states: { 0: "muted", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "runner",
      name: "Runner over runs",
      tagline: "Fix cur at the start of a run and slide runner to the first different node, then splice.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cur = head",
        "while cur:",
        "    runner = cur.next",
        "    while runner and runner.val == cur.val:",
        "        runner = runner.next",
        "    cur.next = runner",
        "    cur = runner",
        "return head",
      ],
      code: `def delete_duplicates(head):
    cur = head
    while cur:
        runner = cur.next
        while runner and runner.val == cur.val:
            runner = runner.next
        cur.next = runner
        cur = runner
    return head`,
      steps: [
        {
          title: "Park cur on 1, runner on the next 1",
          body:
            "For each run of equal values, keep the **first** node and skip the rest. `cur` marks the run's start, `runner` searches for its end.\n\nBoth point at a 1 here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "cur", index: 0 },
                { name: "runner", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "runner 1 equals cur 1 → skip it",
          body:
            "`runner.val == cur.val` is true, so this node is a duplicate. Advance `runner` to the next node - the 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "duplicate" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [
                { name: "cur", index: 0 },
                { name: "runner", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "runner 2 differs → run is over",
          body:
            "`2 == 1` is false, so the inner loop stops. `runner` now sits on the first node that is **not** a 1 - exactly where the run ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [
                { name: "cur", index: 0 },
                { name: "runner", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Splice: 1 points to 2",
          body:
            "`cur.next = runner` unlinks the duplicate 1 in one assignment. Then `cur = runner` moves to 2 and the outer loop repeats.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "found", 1: "out", 2: "active" },
              pointers: [
                { name: "cur", index: 0 },
                { name: "runner", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "cur = 2 has no next → finish",
          body:
            "At 2, `runner = cur.next` is `None`, so the inner loop never runs. `cur.next = None` changes nothing and `cur` becomes `None`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "found", 1: "out", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "cur", value: "None" }, { name: "runner", value: "None" }] },
          ],
        },
        {
          title: "Return head",
          body:
            "The head never changed, only the links after it: `1 → 2`. Every node is visited once, so O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "neighbor-unlink",
      name: "Neighbor unlink",
      tagline: "One pointer, one comparison: whenever cur equals cur.next, drop cur.next and stay put.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "cur = head",
        "while cur and cur.next:",
        "    if cur.val == cur.next.val:",
        "        cur.next = cur.next.next",
        "    else:",
        "        cur = cur.next",
        "return head",
      ],
      code: `def delete_duplicates(head):
    cur = head
    while cur and cur.next:
        if cur.val == cur.next.val:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return head`,
      steps: [
        {
          title: "Start cur at the head",
          body:
            "A single pointer is enough. `cur` is the node we are checking against its right neighbour.\n\nAt `cur = 1`, the neighbour is also 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "1 equals 1 → duplicate",
          body:
            "Compute the comparison first: `cur.val = 1` and `cur.next.val = 1`, so they are equal. The node on the right must go.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "duplicate neighbour" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "Unlink the second 1",
          body:
            "`cur.next = cur.next.next` makes the first 1 point at 2. Note that `cur` does **not** move: the new neighbour could be another duplicate.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "out", 2: "visited" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "Now 1 vs 2 → different",
          body:
            "The new neighbour is 2: `1 == 2` is false. No duplicate here, so the pointer may finally move.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "active", 1: "out", 2: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "Advance cur to 2",
          body:
            "In the else branch `cur` moves one node right. Now `cur.next` is `None`, so the while condition fails.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
          ],
        },
        {
          title: "Return head",
          body:
            "Every node was checked once and no node was ever copied - O(n) time, O(1) space.\n\nOn `[1, 1, 2, 3, 3]` the same loop would drop the second 1 and the second 3, returning `1 → 2 → 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
