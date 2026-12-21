import type { Lesson } from "../../lib/types";

export const removeLinkedListElements: Lesson = {
  question: 203,
  statement:
    "Given the `head` of a linked list and an integer `val`, remove every node whose value equals `val` and return the new head. The list may be empty, and the nodes to remove may include the head itself.",
  example: {
    input: "head = [1,2,6,3,4,5,6], val = 6",
    output: "[1,2,3,4,5]",
    explanation: "Both nodes with value 6 are unlinked; the remaining nodes keep their order.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "rebuild",
      name: "Rebuild a new list",
      tagline: "Never touch the old links - copy every value that is not val into a brand-new list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = tail = node(0)",
        "cur = head",
        "while cur is not None:",
        "    if cur.val != val:",
        "        tail.next = node(cur.val)",
        "        tail = tail.next",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def remove_elements(head, val):
    dummy = tail = ListNode(0)
    cur = head
    while cur:
        if cur.val != val:
            tail.next = ListNode(cur.val)
            tail = tail.next
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Set up a fresh result list",
          body:
            "The most literal solution: build a new list from scratch. `tail` is the last node of the result, `cur` walks the original list.\n\nThe dummy node in front means the first copied value needs no special case.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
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
          ],
        },
        {
          title: "1 vs 6 → keep",
          body:
            "Compute the comparison first: `cur.val = 1` and `val = 6`, so `1 != 6` is True. This value deserves a node in the result.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "≠", right: "6", result: "True" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "Append 1 to the result",
          body:
            "Create a copy of the node and hang it after `tail`, then move `tail` onto it. The result is now `d → 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited" },
              pointers: [{ name: "cur", index: 0 }],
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
          title: "2 vs 6 → keep",
          body:
            "`cur` moves on to 2: `2 != 6` is True again, so a second copy is coming.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "≠", right: "6", result: "True" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "Append 2",
          body:
            "The result grows to `d → 1 → 2`, with `tail` on the 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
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
          title: "6 vs 6 → equal, skip",
          body:
            "Now `cur` is the first 6: `6 != 6` is False. Nothing is copied - this is the value we are here to remove.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "≠", right: "6", result: "False", verdict: "match", verdictText: "equal to val → skip" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "cur", index: 2 }],
            },
          ],
        },
        {
          title: "cur moves past the 6",
          body:
            "Because the `if` failed, only `cur = cur.next` runs. The 6 is simply never copied - the original list is left untouched.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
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
          title: "3, 4, 5 all differ → copied",
          body:
            "The same two lines repeat for 3, 4 and 5: each comparison is True, so each value is appended. The result becomes `d → 1 → 2 → 3 → 4 → 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "3 ≠ 6", value: "✓" }, { name: "4 ≠ 6", value: "✓" }, { name: "5 ≠ 6", value: "✓" }] },
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "tail", index: 5 }],
            },
          ],
        },
        {
          title: "Last 6 → skipped too",
          body:
            "The final node is another 6: `6 != 6` is False, so it is not copied and `cur` becomes `None`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "≠", right: "6", result: "False", verdict: "match", verdictText: "equal to val → skip" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "visited", 5: "visited", 6: "out" },
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The loop ends and `dummy.next` is the copied list `1 → 2 → 3 → 4 → 5`.\n\nCorrect and simple, but every kept node was duplicated: O(n) extra memory for a problem that can be solved in place.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["d", 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "clean-head",
      name: "Clean the head, then unlink",
      tagline: "Remove matching nodes at the front first, then let one pointer splice out matches deeper in.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "while head and head.val == val:",
        "    head = head.next",
        "cur = head",
        "while cur and cur.next:",
        "    if cur.next.val == val:",
        "        cur.next = cur.next.next",
        "    else:",
        "        cur = cur.next",
        "return head",
      ],
      code: `def remove_elements(head, val):
    while head and head.val == val:
        head = head.next
    cur = head
    while cur and cur.next:
        if cur.next.val == val:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return head`,
      steps: [
        {
          title: "Matching heads must go first",
          body:
            "If the head itself equals `val`, there is nothing in front of it to re-link - so the head is peeled off in its own loop before anything else.\n\nHere `1 == 6` is False, so the loop stops immediately and the head survives.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
          ],
        },
        {
          title: "cur = head = 1",
          body:
            "With the head safe, `cur` starts there. The second loop always looks at `cur.next`, because unlinking needs the node **before** the victim.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "cur.next = 2 vs 6 → not equal",
          body:
            "Compute the comparison: `2 == 6` is False. The neighbour of 1 is fine, so `cur` may move on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "Advance cur to 2",
          body:
            "In the `else` branch `cur` steps onto 2. Its neighbour is the 6 we are looking for.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "cur.next = 6 equals 6 → match",
          body:
            "This time `6 == 6` is True, so the neighbour must disappear.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "remove this node" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "2.next = 3",
          body:
            "`cur.next = cur.next.next` splices the 6 out: 2 now points at 3. `cur` deliberately stays on 2 - the new neighbour could also be a 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "active", 2: "out", 3: "visited" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "Next is 3 → move cur",
          body:
            "`3 == 6` is False, so `cur` advances to 3. From here 4 and 5 pass the same check and `cur` walks onto 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active", 4: "visited", 5: "visited" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "Cur is on 5, next is the last 6",
          body:
            "After 4 and 5 both failed the equality test, `cur` sits on 5 and its neighbour is the final 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "visited", 5: "active", 6: "compare" },
              pointers: [{ name: "cur", index: 5 }],
            },
          ],
        },
        {
          title: "Last 6 == 6 → match",
          body:
            "`6 == 6` is True again, so the tail node must disappear too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "remove the tail" },
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "visited", 5: "active", 6: "compare" },
              pointers: [{ name: "cur", index: 5 }],
            },
          ],
        },
        {
          title: "5.next = None",
          body:
            "`cur.next = cur.next.next` sets 5's next to `None`. `cur` then advances to `None` and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 6, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "visited", 4: "visited", 5: "active", 6: "out" },
              pointers: [{ name: "cur", index: 5 }],
            },
          ],
        },
        {
          title: "Return head = 1",
          body:
            "The original head was never removed, so it is still the answer: `1 → 2 → 3 → 4 → 5`.\n\nOne pass, no new nodes - but the head cleanup is a separate loop, and that special case is easy to get wrong.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "dummy",
      name: "Dummy node + prev/cur",
      tagline: "Put a fake node in front and the head stops being special - one uniform unlink loop.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = node(0)",
        "dummy.next = head",
        "prev, cur = dummy, head",
        "while cur is not None:",
        "    if cur.val == val:",
        "        prev.next = cur.next",
        "    else:",
        "        prev = cur",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def remove_elements(head, val):
    dummy = ListNode(0)
    dummy.next = head
    prev, cur = dummy, head
    while cur:
        if cur.val == val:
            prev.next = cur.next
        else:
            prev = cur
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "A dummy node in front",
          body:
            "`prev` always points at the last node that survives, `cur` at the node being tested. The dummy sits before the head, so `prev` exists even when `cur` is the head.\n\nThat single trick removes the separate head cleanup from the previous approach.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "prev", index: 0 }, { name: "cur", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "val", value: "6" }] },
          ],
        },
        {
          title: "1 vs 6 → prev follows cur",
          body:
            "Compute the comparison first: `1 == 6` is False, so the `else` branch runs - `prev` moves onto 1 and `cur` advances to 2.\n\nNo node was removed; both pointers just walk forward.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "prev", index: 1 }, { name: "cur", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "2 vs 6 → prev follows again",
          body:
            "`2 == 6` is False, so `prev` becomes 2 and `cur` moves onto the first 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "prev", index: 2 }, { name: "cur", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "6 == 6 → match",
          body:
            "This time the comparison is True: the node under `cur` has the value we are removing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "drop this node" },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "prev", index: 2 }, { name: "cur", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Splice it out",
          body:
            "`prev.next = cur.next` makes 2 point at 3, cutting the 6 out of the chain. `prev` stays on 2 - it is still the last surviving node.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "active", 3: "out", 4: "visited" },
              pointers: [{ name: "prev", index: 2 }, { name: "cur", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "cur advances to 3",
          body:
            "`cur = cur.next` moves onto 3 while `prev` stays on 2 - the survivor is always the node before the next candidate.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "active", 3: "out", 4: "visited" },
              pointers: [{ name: "prev", index: 2 }, { name: "cur", index: 4, tone: "mint" }],
            },
          ],
        },
        {
          title: "3 vs 6 → prev = 3",
          body:
            "`3 == 6` is False, so `prev` follows `cur` onto 3 and `cur` becomes 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "6", result: "False" },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "out", 4: "visited", 5: "active" },
              pointers: [{ name: "prev", index: 4 }, { name: "cur", index: 5, tone: "mint" }],
            },
          ],
        },
        {
          title: "4 and 5 also differ",
          body:
            "`4 == 6` and `5 == 6` are both False, so `prev` slides to 5 and `cur` reaches the last 6. Nothing is removed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "4 == 6", value: "False" }, { name: "5 == 6", value: "False" }] },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "out", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "prev", index: 6 }, { name: "cur", index: 7, tone: "mint" }],
            },
          ],
        },
        {
          title: "Last 6 == 6 → match",
          body:
            "`6 == 6` is True again, so the tail node is a victim too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "drop the tail" },
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "out", 4: "visited", 5: "active", 6: "compare" },
              pointers: [{ name: "prev", index: 6 }, { name: "cur", index: 7, tone: "mint" }],
            },
          ],
        },
        {
          title: "5.next = None",
          body:
            "`prev.next = cur.next` sets 5's next to `None`. `cur` becomes `None` and the loop ends.\n\nThe dummy made this tail removal identical to the middle removal - no edge cases.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["d", 1, 2, 6, 3, 4, 5, 6],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "out", 4: "visited", 5: "active", 6: "out" },
              pointers: [{ name: "prev", index: 6 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "`dummy.next` is the real head: `1 → 2 → 3 → 4 → 5`. One pass, O(1) extra space, and every node - head and tail included - was removed by the same three lines.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,3,4,5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
