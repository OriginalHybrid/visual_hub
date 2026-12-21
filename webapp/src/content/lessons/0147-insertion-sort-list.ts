import type { Lesson } from "../../lib/types";

export const insertionSortList: Lesson = {
  question: 147,
  statement:
    "Given the head of a singly linked list, sort it using insertion sort and return the sorted list's head. Insertion sort keeps a sorted prefix and inserts each next node into its correct position - here by relinking nodes, not by shifting values.",
  example: {
    input: "head = [4, 2, 1, 3]",
    output: "[1, 2, 3, 4]",
    explanation:
      "Insert 2 before 4 → [2, 4]; insert 1 at the front → [1, 2, 4]; insert 3 between 2 and 4 → [1, 2, 3, 4].",
  },
  tags: ["Linked List", "Sorting"],
  approaches: [
    {
      id: "insert-into-sorted",
      name: "Insert into a sorted list",
      tagline: "Grow a sorted list one node at a time - with a special case for the head.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "sorted_head = None",
        "cur = head",
        "while cur:",
        "    nxt = cur.next              # save the rest",
        "    if sorted_head is None or cur.val < sorted_head.val:",
        "        cur.next = sorted_head",
        "        sorted_head = cur",
        "    else:",
        "        prev = sorted_head",
        "        while prev.next and prev.next.val < cur.val:",
        "            prev = prev.next",
        "        cur.next = prev.next",
        "        prev.next = cur",
        "    cur = nxt",
        "return sorted_head",
      ],
      code: `def insertion_sort_list(head):
    sorted_head = None
    cur = head
    while cur:
        nxt = cur.next
        if sorted_head is None or cur.val < sorted_head.val:
            cur.next = sorted_head
            sorted_head = cur
        else:
            prev = sorted_head
            while prev.next and prev.next.val < cur.val:
                prev = prev.next
            cur.next = prev.next
            prev.next = cur
        cur = nxt
    return sorted_head`,
      steps: [
        {
          title: "Start: empty sorted list",
          body:
            "Insertion sort builds the answer incrementally: keep a sorted list `sorted_head` and move input nodes into it one by one.\n\nNothing is sorted yet and `cur` starts at the head, 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [4, 2, 1, 3],
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sorted_head", value: "None" }] },
          ],
        },
        {
          title: "Insert 4: the list is empty",
          body:
            "`sorted_head is None` is true, so the first branch runs: 4 points at the old head (None) and becomes the new head.\n\nThe sorted list is [4]; `cur` advances to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [4, 2, 1, 3],
              states: { 0: "out" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "list",
              label: "sorted",
              nodes: [4],
              pointers: [{ name: "sorted_head", index: 0 }],
            },
          ],
        },
        {
          title: "Insert 2: smaller than the head",
          body:
            "Compare `cur.val = 2` with `sorted_head.val = 4`: 2 < 4, so 2 must come before everything. `cur.next = 4` and `sorted_head = 2` give [2, 4].\n\nOnly the head can be beaten this way - and that special case is exactly what the dummy node removes later.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [4, 2, 1, 3],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "list",
              label: "sorted",
              nodes: [2, 4],
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "sorted_head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "inserted", value: "2" },
                { name: "old head", value: "4" },
                { name: "2 < 4", value: "true → new head", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Insert 1: new head again",
          body:
            "1 < 2, so 1 becomes the head: [1, 2, 4]. `cur` moves to 3.\n\nSo far the sorted list only grew at the front - the interesting case starts now.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [4, 2, 1, 3],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 4],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "sorted_head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "inserted", value: "1" },
                { name: "old head", value: "2" },
                { name: "1 < 2", value: "true → new head", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Insert 3: not smaller than the head",
          body:
            "3 < 1 is false, so this insertion has to scan. `prev` starts at the head (1) and we inspect `prev.next` to find the first node that is not smaller than 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 4],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "cur.val", value: "3" }] },
          ],
        },
        {
          title: "Scan: 2 < 3 → step forward",
          body:
            "`prev.next.val = 2`, and 2 < 3, so the insertion point is further right. `prev` moves onto 2.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 4],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "prev.next", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "2" },
                { name: "2 < 3", value: "true → advance", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Scan: 4 < 3 → stop",
          body:
            "`prev.next.val = 4`, and 4 < 3 is false. The loop stops: 3 belongs right before 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 4],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "prev.next", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "4" },
                { name: "4 < 3", value: "false → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Splice 3 between 2 and 4",
          body:
            "Two assignments do the splice: `cur.next = prev.next` makes 3 point at 4, then `prev.next = cur` makes 2 point at 3. The sorted list is [1, 2, 3, 4].\n\n`cur = nxt` moves on - but the input is exhausted.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 3, 4],
              states: { 0: "muted", 1: "visited", 2: "found", 3: "muted" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "inserted", index: 2 },
              ],
            },
          ],
        },
        {
          title: "Return the sorted head",
          body:
            "`cur` is None, the loop ends, and `sorted_head` points at the whole sorted list.\n\nCorrect - but every node may rescan the entire sorted prefix, so this is O(n²).",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "sorted",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "dummy-head",
      name: "Dummy head + splice",
      tagline: "A fake node before the list removes every head special case - scan, splice, advance.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "if head is None or head.next is None: return head",
        "dummy = Node(0); dummy.next = head",
        "cur, sorted_tail = head.next, head",
        "while cur:",
        "    prev = dummy",
        "    while prev.next.val < cur.val:",
        "        prev = prev.next",
        "    if prev == sorted_tail:",
        "        sorted_tail = cur            # already in place",
        "    else:",
        "        nxt = cur.next",
        "        cur.next = prev.next",
        "        prev.next = cur",
        "        sorted_tail.next = nxt",
        "    cur = sorted_tail.next",
        "return dummy.next",
      ],
      code: `def insertion_sort_list(head):
    if not head or not head.next:
        return head
    dummy = ListNode(0)
    dummy.next = head
    cur, sorted_tail = head.next, head
    while cur:
        prev = dummy
        while prev.next.val < cur.val:
            prev = prev.next
        if prev == sorted_tail:          # already in place
            sorted_tail = cur
        else:                           # splice cur after prev
            nxt = cur.next
            cur.next = prev.next
            prev.next = cur
            sorted_tail.next = nxt
        cur = sorted_tail.next
    return dummy.next`,
      steps: [
        {
          title: "Dummy head, sorted tail",
          body:
            "The trick: put a fake node `dummy` before the list. Every real node - including the head - now has a predecessor, so insertion never needs a special case.\n\n`cur` is the first unsorted node (2) and `sorted_tail` is the last sorted one (4).",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 4, 2, 1, 3],
              states: { 1: "found", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "cur", index: 2 },
                { name: "sorted_tail", index: 1 },
              ],
            },
          ],
        },
        {
          title: "cur = 2: compare 4 < 2",
          body:
            "Scan from `prev = dummy`: the loop asks whether `prev.next.val` is smaller than `cur.val` - 4 < 2 is false, so `prev` stays at dummy.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 4, 2, 1, 3],
              states: { 1: "found", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 2 },
                { name: "sorted_tail", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "4" },
                { name: "cur.val", value: "2" },
                { name: "4 < 2", value: "false → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Splice 2 right after dummy",
          body:
            "`prev` (dummy) is not `sorted_tail` (4), so the node must move: save `nxt = 1`, point 2 at 4, point dummy at 2, and reconnect the old tail 4 to 1. The list becomes dummy → 2 → 4 → 1 → 3.",
          pseudoLine: 12,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "The fast path",
            text: "If prev had stopped on sorted_tail, cur would already be in place - then the code skips the splice and just advances.",
          },
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 4, 1, 3],
              states: { 1: "found", 2: "found", 3: "active", 4: "muted" },
              pointers: [
                { name: "cur", index: 3 },
                { name: "sorted_tail", index: 2 },
              ],
            },
          ],
        },
        {
          title: "cur = 1: compare 2 < 1",
          body: "`prev = dummy` again, and 2 < 1 is false - so `prev` stays at the front.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 2, 4, 1, 3],
              states: { 1: "found", 2: "found", 3: "active", 4: "muted" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "cur", index: 3 },
                { name: "sorted_tail", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "2" },
                { name: "cur.val", value: "1" },
                { name: "2 < 1", value: "false → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Splice 1 at the front",
          body:
            "Same splice: 1 → 2 → 4 → 3. `sorted_tail` is still 4 and `cur` becomes 3.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 4, 3],
              states: { 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "cur", index: 4 },
                { name: "sorted_tail", index: 3 },
              ],
            },
          ],
        },
        {
          title: "cur = 3: compare 1 < 3 → advance",
          body:
            "Now the scan actually moves: 1 < 3 is true, so `prev` moves from dummy onto 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 4, 3],
              states: { 1: "visited", 2: "muted", 3: "found", 4: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "cur", index: 4 },
                { name: "sorted_tail", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "1" },
                { name: "cur.val", value: "3" },
                { name: "1 < 3", value: "true → advance", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare 2 < 3 → advance",
          body: "`prev.next` is 2, and 2 < 3, so `prev` moves again - now onto 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 4, 3],
              states: { 1: "visited", 2: "visited", 3: "found", 4: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 4 },
                { name: "sorted_tail", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "2" },
                { name: "cur.val", value: "3" },
                { name: "2 < 3", value: "true → advance", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare 4 < 3 → stop",
          body:
            "4 < 3 is false: the loop ends with `prev` on 2, and 3 belongs between 2 and 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 4, 3],
              states: { 1: "visited", 2: "active", 3: "compare", 4: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "cur", index: 4 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev.next.val", value: "4" },
                { name: "cur.val", value: "3" },
                { name: "4 < 3", value: "false → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Splice 3 between 2 and 4",
          body:
            "`nxt = None`; 3.next = 4; 2.next = 3; 4.next = None. The list is [1, 2, 3, 4] and `cur` becomes None.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "list",
              nodes: ["dummy", 1, 2, 3, 4],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "inserted", index: 3 }],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The dummy is discarded and its next is the sorted head. Each node scans at most the sorted prefix: O(n²) time, O(1) space - the expected interview answer.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "dummy.next" },
          ],
        },
      ],
    },
    {
      id: "merge-sort",
      name: "Merge sort (bonus)",
      tagline: "If the output only needs to be sorted, divide and conquer beats insertion sort: O(n log n).",
      time: "O(n log n)",
      space: "O(log n) recursion depth",
      pseudocode: [
        "if head is None or head.next is None: return head",
        "slow, fast = head, head",
        "while fast.next and fast.next.next:",
        "    slow, fast = slow.next, fast.next.next",
        "mid = slow.next; slow.next = None     # cut the list",
        "left = merge_sort(head)",
        "right = merge_sort(mid)",
        "dummy = tail = Node(0)",
        "while left and right:",
        "    if left.val <= right.val: tail.next, left = left, left.next",
        "    else: tail.next, right = right, right.next",
        "    tail = tail.next",
        "tail.next = left or right",
        "return dummy.next",
      ],
      code: `def merge_sort(head):
    if not head or not head.next:
        return head
    slow, fast = head, head
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    mid = slow.next
    slow.next = None                   # cut into two halves
    left = merge_sort(head)
    right = merge_sort(mid)
    dummy = tail = ListNode(0)
    while left and right:
        if left.val <= right.val:
            tail.next, left = left, left.next
        else:
            tail.next, right = right, right.next
        tail = tail.next
    tail.next = left or right
    return dummy.next`,
      steps: [
        {
          title: "Split [4, 2, 1, 3] in half",
          body:
            "Merge sort divides first. `slow` walks one node while `fast` walks two, so when `fast` reaches the end, `slow` sits just before the middle. `mid = slow.next` starts the right half; `slow.next = None` cuts the list.\n\nResult: [4, 2] and [1, 3].",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "merge_sort", args: "[4, 2, 1, 3]", state: "active" }],
            },
            {
              kind: "list",
              label: "left",
              nodes: [4, 2],
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "list",
              label: "right",
              nodes: [1, 3],
              pointers: [{ name: "mid", index: 0 }],
            },
          ],
        },
        {
          title: "Sort the left half [4, 2]",
          body:
            "Recursion: split [4, 2] - `slow` stops on 4, `mid = 2`, cut → [4] and [2]. Single nodes are sorted by definition, so the next job is merging them.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_sort", args: "[4, 2]", state: "active" },
                { name: "merge_sort", args: "[4, 2, 1, 3]", state: "waiting" },
              ],
            },
            { kind: "list", label: "left", nodes: [4] },
            { kind: "list", label: "right", nodes: [2] },
          ],
        },
        {
          title: "Merge [4] and [2]",
          body:
            "Merging two sorted runs: repeatedly take the smaller front value. Compute first - `4 <= 2` is false - so take 2 from the right run. The right run is then empty, and the rest of the left run (4) is appended.\n\nResult [2, 4], returned to the parent.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_sort", args: "[4, 2]", state: "returning" },
                { name: "merge_sort", args: "[4, 2, 1, 3]", state: "waiting" },
              ],
            },
            { kind: "list", label: "left run", nodes: [4] },
            { kind: "list", label: "right run", nodes: [2], states: { 0: "out" } },
            { kind: "list", label: "merged", nodes: [2, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Sort the right half [1, 3] → [1, 3]",
          body:
            "The parent now recurses on [1, 3]: it splits into [1] and [3], then merges them - `1 <= 3` takes 1, then 3 follows. Both halves are sorted: [2, 4] and [1, 3].",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_sort", args: "[1, 3]", state: "returning" },
                { name: "merge_sort", args: "[4, 2, 1, 3]", state: "active" },
              ],
            },
            { kind: "list", label: "left result", nodes: [2, 4], states: { 0: "found", 1: "found" } },
            { kind: "list", label: "right result", nodes: [1, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Final merge: 2 vs 1",
          body:
            "Back in the top call: left = [2, 4], right = [1, 3]. Compare the fronts - `2 <= 1` is false - so 1 is taken and `tail` advances.\n\nMerged so far: [1].",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "merge_sort", args: "[4, 2, 1, 3]", state: "active" }],
            },
            { kind: "list", label: "left", nodes: [2, 4], pointers: [{ name: "left", index: 0 }] },
            { kind: "list", label: "right", nodes: [1, 3], pointers: [{ name: "right", index: 0 }] },
            { kind: "list", label: "merged", nodes: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "2 vs 3 → take 2",
          body: "`2 <= 3` is true → take 2 from the left run. Merged: [1, 2].",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "list", label: "left", nodes: [2, 4], pointers: [{ name: "left", index: 1 }] },
            { kind: "list", label: "right", nodes: [1, 3], states: { 0: "out" }, pointers: [{ name: "right", index: 1 }] },
            { kind: "list", label: "merged", nodes: [1, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "4 vs 3 → take 3",
          body: "`4 <= 3` is false → take 3 from the right run. Merged: [1, 2, 3].",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "list", label: "left", nodes: [2, 4], states: { 0: "out" }, pointers: [{ name: "left", index: 1 }] },
            { kind: "list", label: "right", nodes: [1, 3], states: { 0: "out", 1: "out" }, pointers: [{ name: "right (done)", index: 1 }] },
            { kind: "list", label: "merged", nodes: [1, 2, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Append the rest → [1, 2, 3, 4]",
          body:
            "The right run is empty, so `tail.next = left or right` attaches the remaining 4. Return `dummy.next`.\n\nO(n log n) time and only O(log n) stack space - much better than insertion sort when the output only needs to be sorted.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "merged",
              nodes: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "O(n log n) time · O(log n) space" },
          ],
        },
      ],
    },
  ],
};
