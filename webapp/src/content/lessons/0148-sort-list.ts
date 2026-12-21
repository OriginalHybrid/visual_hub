import type { Lesson } from "../../lib/types";

export const sortList: Lesson = {
  question: 148,
  statement:
    "Given the head of a linked list, return the list after sorting it in ascending order. Rearrange the nodes themselves - do not just overwrite their values.",
  example: {
    input: "head = [4, 2, 1, 3]",
    output: "[1, 2, 3, 4]",
    explanation: "The four nodes are relinked from smallest to largest.",
  },
  tags: ["Linked List", "Two Pointers", "Sorting", "Merge Sort"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect + sort",
      tagline: "Copy every value into a Python list, sort it, and rebuild the linked list.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "node = head",
        "while node:",
        "    values.append(node.val)",
        "    node = node.next",
        "values.sort()",
        "dummy = cur = ListNode(0)",
        "for val in values:",
        "    cur.next = ListNode(val)",
        "    cur = cur.next",
        "return dummy.next",
      ],
      code: `def sort_list(head):
    values = []
    node = head
    while node:
        values.append(node.val)
        node = node.next
    values.sort()
    dummy = cur = ListNode(0)
    for val in values:
        cur.next = ListNode(val)
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Start the copy at the head",
          body:
            "Sorting a linked list is easiest if we stop treating it like one: copy every value into a Python list, sort that, and build a fresh linked list.\n\n`node` starts at the head `4` and `values` is empty - nothing has been read yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "values", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Append 4, advance to 2",
          body:
            "One turn of the loop does two things: append `node.val`, then move `node` forward. After it, `values = [4]` and `node` points at `2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 0: "visited" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[4]" },
                { name: "node", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Copy the rest: [4, 2, 1, 3]",
          body:
            "The same two lines consume `2`, `1`, `3`. Then `node` becomes `None` and the `while` loop stops.\n\nThe list keeps the values in visit order - nothing is sorted yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[4, 2, 1, 3]" },
                { name: "node", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Sort: [1, 2, 3, 4]",
          body:
            "`values.sort()` is the whole point of this shortcut: Timsort runs in O(n log n) and we never touch a pointer.\n\nCompare the two rows - same values, new order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [4, 2, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "after",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Rebuild: 1 → 2",
          body:
            "Create a dummy node and walk the sorted array, appending a fresh node per value. After two values the new list is `1 → 2` and `cur` sits on `2`.\n\nThe dummy keeps every append the same shape: `cur.next = ...`, then advance `cur`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "rebuilt so far",
              nodes: [1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "val", value: "2" },
                { name: "remaining", value: "3, 4" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The loop finishes and the dummy's next pointer is the real head: `1 → 2 → 3 → 4`.\n\nWe spent O(n) extra space on the values plus n new nodes - correct, but not what an interviewer wants from a linked-list problem.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Why this is the easy way",
            text: "Sorting an array ignores the list entirely and allocates a second list. The next approaches sort the existing nodes in place.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "a brand-new list" },
          ],
        },
      ],
    },
    {
      id: "merge-sort-top-down",
      name: "Merge sort (top-down)",
      tagline: "Split the list in half with fast/slow pointers, sort each half, then merge two sorted lists.",
      time: "O(n log n)",
      space: "O(log n)",
      pseudocode: [
        "if not head or not head.next: return head",
        "prev, slow, fast = None, head, head",
        "while fast and fast.next:",
        "    prev, slow, fast = slow, slow.next, fast.next.next",
        "prev.next = None          # cut: left = head, right = slow",
        "left = sort_list(head)",
        "right = sort_list(slow)",
        "return merge(left, right)",
        "",
        "def merge(a, b):",
        "    dummy = cur = ListNode(0)",
        "    while a and b:",
        "        if a.val <= b.val:",
        "            cur.next, a = a, a.next",
        "        else:",
        "            cur.next, b = b, b.next",
        "        cur = cur.next",
        "    cur.next = a or b",
        "    return dummy.next",
      ],
      code: `def sort_list(head):
    if not head or not head.next:
        return head
    prev, slow, fast = None, head, head
    while fast and fast.next:
        prev, slow, fast = slow, slow.next, fast.next.next
    prev.next = None
    left = sort_list(head)
    right = sort_list(slow)
    return merge(left, right)

def merge(a, b):
    dummy = cur = ListNode(0)
    while a and b:
        if a.val <= b.val:
            cur.next, a = a, a.next
        else:
            cur.next, b = b, b.next
        cur = cur.next
    cur.next = a or b
    return dummy.next`,
      steps: [
        {
          title: "Split: slow and fast start together",
          body:
            "Merge sort needs two halves, but a linked list has no indexes. Use the tortoise and hare trick: `slow` moves one node, `fast` moves two.\n\nBoth start at the head `4`, and `prev` trails `slow` so we can cut the list afterwards.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              pointers: [
                { name: "slow", index: 0 },
                { name: "fast", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }] },
          ],
        },
        {
          title: "First hop: slow → 2, fast → 1",
          body:
            "One iteration moves `slow` one node to `2` and `fast` two nodes to `1`. `prev` follows `slow` and now points at `4`.\n\n`fast` still has a next node, so the loop continues.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "slow", index: 1 },
                { name: "fast", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4" },
                { name: "slow", value: "2" },
                { name: "fast", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second hop: fast falls off the end",
          body:
            "One more iteration: `slow` moves to `1`, `fast` jumps two past `3` to `None`, and `prev` lands on `2`.\n\nThe `while fast and fast.next` condition is now false, so the middle has been found.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "prev", index: 1, tone: "muted" },
                { name: "slow", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "2" },
                { name: "slow", value: "1" },
                { name: "fast", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Cut: prev.next = None",
          body:
            "Severing the link behind `slow` turns one list into two independent lists: left `4 → 2` and right `1 → 3`.\n\nEach half can now be sorted by the very same function.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "left half",
              nodes: [4, 2],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "list",
              label: "right half",
              nodes: [1, 3],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "sizes", value: "2 + 2" }] },
          ],
        },
        {
          title: "Recurse left: [4, 2] splits again",
          body:
            "`sort_list([4, 2])` runs the same walk. One hop puts `slow` on `2`, so `prev.next = None` cuts it into `[4]` and `[2]`.\n\nSingle nodes are the base case - each returns itself, and the merge can start.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "left half",
              nodes: [4, 2],
              pointers: [
                { name: "prev", index: 0, tone: "muted" },
                { name: "slow", index: 1 },
              ],
            },
            { kind: "list", label: "left = [4]", nodes: [4] },
            { kind: "list", label: "right = [2]", nodes: [2] },
            { kind: "vars", items: [{ name: "base case", value: "size 1 → return head" }] },
          ],
        },
        {
          title: "Merge [4] and [2]: compare 4 ≤ 2",
          body:
            "Merging walks both sorted halves and always takes the smaller front. The comparison comes first: `4 ≤ 2` is false.\n\nSo the next node in the result comes from `b`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "list", label: "a", nodes: [4], pointers: [{ name: "a", index: 0 }] },
            { kind: "list", label: "b", nodes: [2], pointers: [{ name: "b", index: 0, tone: "mint" }] },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "2",
              result: "False",
              verdictText: "take from b",
            },
          ],
        },
        {
          title: "Take 2, then append 4 → [2, 4]",
          body:
            "`2` is linked into the result and `b` becomes empty. The leftover line `cur.next = a or b` appends the rest of `a`, which is `4`.\n\nFirst sorted half: `2 → 4`.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "None" },
                { name: "b", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Right half: compare 1 ≤ 3",
          body:
            "The right half `[1, 3]` splits into `[1]` and `[3]` the same way. Merging compares `1 ≤ 3` - true - so `1` is taken first and `3` follows.\n\nRight half sorted: `1 → 3`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "list", label: "a", nodes: [1], pointers: [{ name: "a", index: 0 }] },
            { kind: "list", label: "b", nodes: [3], pointers: [{ name: "b", index: 0, tone: "mint" }] },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "take from a",
            },
            { kind: "list", label: "merged", nodes: [1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Final merge: compare 2 ≤ 1",
          body:
            "Now merge the two sorted halves `2 → 4` and `1 → 3`. The fronts are `2` and `1`: `2 ≤ 1` is false, so `1` is taken.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "list", label: "a", nodes: [2, 4], pointers: [{ name: "a", index: 0 }] },
            { kind: "list", label: "b", nodes: [1, 3], pointers: [{ name: "b", index: 0, tone: "mint" }] },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "1",
              result: "False",
              verdictText: "take from b",
            },
            { kind: "list", label: "result so far", nodes: [1], pointers: [{ name: "cur", index: 0 }] },
          ],
        },
        {
          title: "Compare 2 ≤ 3 → take 2",
          body:
            "Fronts are now `2` and `3`. `2 ≤ 3` is true, so `2` is appended: `1 → 2`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "list", label: "a", nodes: [2, 4], pointers: [{ name: "a", index: 0 }] },
            { kind: "list", label: "b", nodes: [1, 3], pointers: [{ name: "b", index: 1, tone: "mint" }] },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "take from a",
            },
            { kind: "list", label: "result so far", nodes: [1, 2], pointers: [{ name: "cur", index: 1 }] },
          ],
        },
        {
          title: "Compare 4 ≤ 3 → take 3",
          body:
            "The left front is `4`, the right front `3`: `4 ≤ 3` is false, so `3` is appended. The right half is empty now, and the leftover `4` will be attached next.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "list", label: "a", nodes: [2, 4], pointers: [{ name: "a", index: 1 }] },
            { kind: "list", label: "b", nodes: [1, 3], pointers: [{ name: "b", index: 1, tone: "mint" }] },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdictText: "take from b",
            },
            { kind: "list", label: "result so far", nodes: [1, 2, 3], pointers: [{ name: "cur", index: 2 }] },
          ],
        },
        {
          title: "Return the merged head",
          body:
            "The leftover line appends `4`, and the outermost call returns `1 → 2 → 3 → 4`.\n\nEvery level splits the list in half, so there are log₂ n levels with O(n) merge work each: O(n log n).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4]",
              sub: "O(n log n) time · O(log n) stack",
            },
          ],
        },
      ],
    },
    {
      id: "merge-sort-bottom-up",
      name: "Bottom-up merge sort",
      tagline: "Skip recursion: merge runs of width 1, then 2, then 4, using only a handful of pointers.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "n = length of the list",
        "dummy = ListNode(0, head)",
        "step = 1",
        "while step < n:",
        "    prev, cur = dummy, dummy.next",
        "    while cur:",
        "        left, lsize = cur, 0",
        "        while lsize < step and cur:",
        "            cur, lsize = cur.next, lsize + 1",
        "        right, rsize = cur, 0",
        "        while rsize < step and cur:",
        "            cur, rsize = cur.next, rsize + 1",
        "        while lsize or rsize:",
        "            if rsize == 0 or (lsize and left.val <= right.val):",
        "                prev.next, left, lsize = left, left.next, lsize - 1",
        "            else:",
        "                prev.next, right, rsize = right, right.next, rsize - 1",
        "            prev = prev.next",
        "        prev.next = cur",
        "    step *= 2",
        "return dummy.next",
      ],
      code: `def sort_list(head):
    n, node = 0, head
    while node:
        n, node = n + 1, node.next
    dummy = ListNode(0, head)
    step = 1
    while step < n:
        prev, cur = dummy, dummy.next
        while cur:
            left, lsize = cur, 0
            while lsize < step and cur:
                cur, lsize = cur.next, lsize + 1
            right, rsize = cur, 0
            while rsize < step and cur:
                cur, rsize = cur.next, rsize + 1
            while lsize or rsize:
                if rsize == 0 or (lsize and left.val <= right.val):
                    prev.next, left, lsize = left, left.next, lsize - 1
                else:
                    prev.next, right, rsize = right, right.next, rsize - 1
                prev = prev.next
            prev.next = cur
        step *= 2
    return dummy.next`,
      steps: [
        {
          title: "Count the nodes: n = 4",
          body:
            "Bottom-up merge sort never recurses. It first needs the length so it knows when the run width stops doubling.\n\nWalking `4 → 2 → 1 → 3` increments `n` four times; then `node` is `None`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "node", value: "None" },
              ],
            },
          ],
        },
        {
          title: "step = 1: merge runs of size 1",
          body:
            "`dummy` sits before the head so every splice has a predecessor. With `step = 1`, each pair of neighbouring single nodes is merged - starting with `[4]` and `[2]`.\n\nThe outer loop runs while `step < n`, so 1 and 2 for n = 4.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "step", value: "1" },
                { name: "n", value: "4" },
                { name: "dummy", value: "before 4" },
              ],
            },
          ],
        },
        {
          title: "Cut the left run: left = 4",
          body:
            "`left` marks the start of the run and `cur` walks `step = 1` nodes forward, counting them in `lsize`.\n\nAfter one advance, `left = 4` and `cur` is on `2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "cur", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lsize", value: "1" },
                { name: "step", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cut the right run: right = 2",
          body:
            "The same walk again, now for the second run: `right` becomes `2` and `cur` moves to `1`, which is the start of the next pair.\n\nTwo runs of one node are ready to merge.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [4, 2, 1, 3],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "right", index: 1 },
                { name: "cur", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rsize", value: "1" },
                { name: "lsize", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge: compare 4 ≤ 2",
          body:
            "The merge loop always picks the smaller front. `4 ≤ 2` is false, so the right run wins this round and `2` is linked behind `prev`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "list", label: "left", nodes: [4], pointers: [{ name: "left", index: 0 }] },
            { kind: "list", label: "right", nodes: [2], pointers: [{ name: "right", index: 0, tone: "mint" }] },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "2",
              result: "False",
              verdictText: "take from the right run",
            },
            { kind: "list", label: "output", nodes: [2], pointers: [{ name: "prev", index: 0 }] },
          ],
        },
        {
          title: "Take the leftover 4 → [2, 4]",
          body:
            "The right run is empty, so the `rsize == 0` branch takes whatever remains of the left run: `4`.\n\nThe merged run is `2 → 4` and `prev` points at its tail.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "output",
              nodes: [2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "prev", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lsize", value: "0" },
                { name: "rsize", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Splice: prev.next = cur",
          body:
            "The tail of the merged run must point at the rest of the list, `1 → 3`. This single line reconnects everything so no node is lost.\n\nThe next pair starts at `cur = 1`.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "list",
              label: "list so far",
              nodes: [2, 4, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              pointers: [
                { name: "prev", index: 1, tone: "muted" },
                { name: "cur", index: 2 },
              ],
            },
          ],
        },
        {
          title: "step = 2: cut [2, 4] and [1, 3]",
          body:
            "The first pass sorted every adjacent pair, so the list is `[2, 4, 1, 3]` and `step` doubles to 2.\n\nNow a run may hold two nodes: `left` starts at `2` and `cur` advances twice to `1`; then `right` starts at `1` and `cur` advances twice to `None`. `lsize = rsize = 2`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [2, 4, 1, 3],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "step", value: "2" },
                { name: "lsize", value: "2" },
                { name: "rsize", value: "2" },
                { name: "cur", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Compare 2 ≤ 1 → take 1",
          body:
            "Merge the two runs. `2 ≤ 1` is false, so `1` from the right run is linked first: the result starts `1`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "list", label: "left", nodes: [2, 4], pointers: [{ name: "left", index: 0 }] },
            { kind: "list", label: "right", nodes: [1, 3], pointers: [{ name: "right", index: 0, tone: "mint" }] },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "1",
              result: "False",
              verdictText: "take from the right run",
            },
            { kind: "list", label: "output", nodes: [1], pointers: [{ name: "prev", index: 0 }] },
          ],
        },
        {
          title: "Compare 2 ≤ 3 → take 2",
          body:
            "The right front is now `3`, the left front is still `2`. `2 ≤ 3` is true, so `2` is linked: `1 → 2`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            { kind: "list", label: "left", nodes: [2, 4], pointers: [{ name: "left", index: 0 }] },
            { kind: "list", label: "right", nodes: [1, 3], pointers: [{ name: "right", index: 1, tone: "mint" }] },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "take from the left run",
            },
            { kind: "list", label: "output", nodes: [1, 2], pointers: [{ name: "prev", index: 1 }] },
          ],
        },
        {
          title: "Compare 4 ≤ 3 → take 3",
          body:
            "`4 ≤ 3` is false, so `3` is linked. The right run is empty afterwards, and the next turn takes the leftover `4` through the `rsize == 0` branch.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            { kind: "list", label: "left", nodes: [2, 4], pointers: [{ name: "left", index: 1 }] },
            { kind: "list", label: "right", nodes: [1, 3], pointers: [{ name: "right", index: 1, tone: "mint" }] },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdictText: "take from the right run",
            },
            { kind: "list", label: "output", nodes: [1, 2, 3], pointers: [{ name: "prev", index: 2 }] },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The leftover `4` is linked, `prev.next = None` closes the list, and `step` becomes 4 = n, so the outer loop ends.\n\n`dummy.next` is `1 → 2 → 3 → 4`. No recursion, no arrays - only a handful of pointers.",
          pseudoLine: 21,
          codeLine: 24,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4]",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
