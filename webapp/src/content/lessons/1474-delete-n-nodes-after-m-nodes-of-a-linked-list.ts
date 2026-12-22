import type { Lesson } from "../../lib/types";

export const deleteNNodesAfterMNodes: Lesson = {
  question: 1474,
  statement:
    "Given the head of a linked list and two integers `m` and `n`, walk the list and keep the first `m` nodes, delete the next `n` nodes, then repeat until the end of the list. Return the head of the modified list.",
  example: {
    input: "head = [1,2,3,4,5,6,7,8,9,10,11,12,13], m = 2, n = 3",
    output: "[1,2,6,7,11,12]",
    explanation: "Keep 1,2 · delete 3,4,5 · keep 6,7 · delete 8,9,10 · keep 11,12 · delete 13.",
  },
  tags: ["Linked List"],
  approaches: [
    {
      id: "collect-filter-rebuild",
      name: "Collect + filter + rebuild",
      tagline: "Copy the values out, keep every index whose block position is < m, then build a fresh list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = every node value, in order",
        "block = m + n",
        "kept = []",
        "for i, v in enumerate(values):",
        "    if i % block < m:",
        "        kept.append(v)",
        "dummy = tail = Node(0)",
        "for v in kept:",
        "    tail.next = Node(v)",
        "    tail = tail.next",
        "return dummy.next",
      ],
      code: `def delete_nodes(head, m, n):
    values = []
    while head:
        values.append(head.val)
        head = head.next
    block = m + n
    kept = []
    for i, v in enumerate(values):
        if i % block < m:
            kept.append(v)
    dummy = tail = ListNode(0)
    for v in kept:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "Copy the values out",
          body:
            "A linked list has no random access, so the easiest plan is to read it once into a plain array.\n\n`values = [1, 2, ..., 13]` - now index arithmetic is available.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited" },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              caption: "copied in order",
            },
            { kind: "vars", items: [{ name: "m", value: "2" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Block size: 2 + 3 = 5",
          body:
            "Every round is `m` kept nodes followed by `n` deleted ones, so the pattern repeats every `m + n` positions.\n\nIndex `i` belongs to a keep-block exactly when `i % 5 < 2`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "block", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              caption: "keep · keep · drop · drop · drop · repeat",
            },
          ],
        },
        {
          title: "Block 0 · indices 0-4: keep 1, 2",
          body:
            "`0 % 5 = 0 < 2` → keep 1; `1 % 5 = 1 < 2` → keep 2. At index 2 the remainder hits 2, so 3, 4, 5 are deleted.\n\nOne round done: `kept = [1, 2]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              window: { from: 0, to: 4 },
              states: { 0: "found", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "calc", label: "i = 0", left: "0", op: "%", right: "5", result: "0", verdict: "match", verdictText: "0 < 2 → keep" },
            { kind: "calc", label: "i = 2", left: "2", op: "%", right: "5", result: "2", verdict: "too-big", verdictText: "2 ≥ 2 → delete" },
          ],
        },
        {
          title: "Block 1 · indices 5-9: keep 6, 7",
          body:
            "`5 % 5 = 0` restarts the pattern: 6 and 7 are kept, 8, 9, 10 are deleted.\n\n`kept = [1, 2, 6, 7]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              window: { from: 5, to: 9 },
              states: { 0: "found", 1: "found", 5: "found", 6: "found", 7: "out", 8: "out", 9: "out" },
            },
            { kind: "calc", label: "i = 5", left: "5", op: "%", right: "5", result: "0", verdict: "match", verdictText: "0 < 2 → keep" },
          ],
        },
        {
          title: "Block 2 · indices 10-12: keep 11, 12",
          body:
            "`10 % 5 = 0` again: keep 11 and 12, then delete 13 - the list ends mid-block, which is fine.\n\n`kept = [1, 2, 6, 7, 11, 12]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              window: { from: 10, to: 12 },
              states: { 0: "found", 1: "found", 5: "found", 6: "found", 10: "found", 11: "found", 12: "out" },
            },
            { kind: "calc", label: "i = 12", left: "12", op: "%", right: "5", result: "2", verdict: "too-big", verdictText: "drop 13 · end of list" },
          ],
        },
        {
          title: "Rebuild and return",
          body:
            "Allocate fresh nodes for the kept values and chain them with `tail`.\n\nThe result has the right shape, but we copied every value: O(n) extra space.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "rebuilt list",
              nodes: [1, 2, 6, 7, 11, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return dummy.next", value: "[1, 2, 6, 7, 11, 12]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "pointer-walk",
      name: "Skip and unlink in place",
      tagline: "Keep a pointer on the last kept node: advance m nodes, jump over n nodes, relink, repeat.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = Node(0, next=head)",
        "last = dummy",
        "while last.next:",
        "    for _ in 1..m:              # keep m nodes",
        "        if not last.next: return dummy.next",
        "        last = last.next",
        "    skip = last.next",
        "    for _ in 1..n:              # delete n nodes",
        "        if skip: skip = skip.next",
        "    last.next = skip",
        "return dummy.next",
      ],
      code: `def delete_nodes(head, m, n):
    dummy = ListNode(0)
    dummy.next = head
    last = dummy
    while last.next:
        for _ in range(m):
            if not last.next:
                return dummy.next
            last = last.next
        skip = last.next
        for _ in range(n):
            if skip:
                skip = skip.next
        last.next = skip
    return dummy.next`,
      steps: [
        {
          title: "Sentinel in front",
          body:
            "`dummy` is a fake node before the head, so even deleting the first real nodes needs no special case. `last` marks the end of the kept prefix - it starts on the dummy.\n\nThe list below is `d → 1 → 2 → ... → 13`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "active" },
              pointers: [{ name: "last", index: 0 }],
            },
          ],
        },
        {
          title: "Keep 2: last → 2",
          body:
            "The keep loop advances `last` exactly `m = 2` times: `d → 1 → 2`. Everything up to `last` is safe.\n\nNow `last.next` is the first node to delete.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "last", index: 2 }],
            },
            { kind: "vars", items: [{ name: "kept this round", value: "2" }] },
          ],
        },
        {
          title: "skip = 3, the first victim",
          body:
            "`skip` is the cursor that runs over the nodes to delete. It starts right after `last`.\n\nWe must move it `n = 3` nodes forward to find where keeping resumes.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "last", index: 2 },
                { name: "skip", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Advance 3: 3 → 6",
          body:
            "Each hop moves `skip` one node: 3 → 4 → 5 → 6. Those three nodes are now marked for deletion.\n\n`skip` stops on 6 - the first node of the next keep block.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "out", 4: "out", 5: "out", 6: "found" },
              pointers: [
                { name: "last", index: 2 },
                { name: "skip", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "3 hops from index 3", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "Link 2 → 6",
          body:
            "`last.next = skip` rewires the kept node 2 straight to 6. Nodes 3, 4, 5 are unreachable now.\n\nOne round complete.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "out", 4: "out", 5: "out", 6: "active" },
              pointers: [{ name: "last", index: 2 }],
            },
            { kind: "vars", items: [{ name: "2.next", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Next round: keep 6, 7",
          body:
            "The outer `while` continues because `last.next = 6` is not `None`. The keep loop moves `last` to 7.\n\nThen `skip = 8`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "active" },
              pointers: [{ name: "last", index: 7 }],
            },
          ],
        },
        {
          title: "Delete 8, 9, 10: skip → 11",
          body:
            "Three more hops: 8 → 9 → 10 → 11.\n\nNow relink 7 to 11.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "active", 8: "out", 9: "out", 10: "out", 11: "found" },
              pointers: [
                { name: "last", index: 7 },
                { name: "skip", index: 11, tone: "mint" },
              ],
            },
            { kind: "calc", label: "3 hops from index 8", left: "8", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "Link 7 → 11",
          body:
            "`last.next = skip` again. The list is now `d → 1 → 2 → 6 → 7 → 11 → 12 → 13`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "found", 8: "out", 9: "out", 10: "out", 11: "active" },
              pointers: [{ name: "last", index: 7 }],
            },
          ],
        },
        {
          title: "Final block: keep 11, 12",
          body:
            "The keep loop advances `last` twice more: 11, then 12. Only node 13 is left after it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "visited", 8: "out", 9: "out", 10: "out", 11: "visited", 12: "active" },
              pointers: [{ name: "last", index: 12 }],
            },
          ],
        },
        {
          title: "Delete 13: skip becomes None",
          body:
            "`skip = 13`; after one hop it is `None`, and the remaining hops do nothing.\n\n`last.next = None` ends the list cleanly.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: ["d", 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "visited", 8: "out", 9: "out", 10: "out", 11: "visited", 12: "active", 13: "out" },
              pointers: [{ name: "last", index: 12 }],
            },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "None", state: "muted" },
                { name: "12.next", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "`last.next` is `None`, so the loop stops. `dummy.next` is still node 1 - the head.\n\nOne pass, no copies: O(n) time, O(1) extra space.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 6, 7, 11, 12],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 6, 7, 11, 12]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
