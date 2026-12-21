import type { Lesson } from "../../lib/types";

export const mergeKSortedLists: Lesson = {
  question: 23,
  statement:
    "You are given an array of `k` linked lists, each sorted in ascending order. Merge all of them into one sorted linked list and return its head.",
  example: {
    input: "lists = [[1,4,5],[1,3,4],[2,6]]",
    output: "[1,1,2,3,4,4,5,6]",
    explanation: "Each list is already sorted, so the merge only has to interleave the 8 nodes.",
  },
  tags: ["Linked List", "Divide and Conquer", "Heap (Priority Queue)", "Merge Sort"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect + sort",
      tagline: "Throw every value into one array, sort it, rebuild a fresh list.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "values = []",
        "for head in lists:",
        "    while head: values.append(head.val); head = head.next",
        "values.sort()",
        "dummy = Node(0); cur = dummy",
        "for v in values:",
        "    cur.next = Node(v); cur = cur.next",
        "return dummy.next",
      ],
      code: `def merge_k_lists(lists):
    values = []
    for head in lists:
        while head:
            values.append(head.val)
            head = head.next
    values.sort()
    dummy = ListNode(0)
    cur = dummy
    for v in values:
        cur.next = ListNode(v)
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Three sorted lists, 8 nodes",
          body:
            "Every list is already sorted. The simplest solution ignores that fact completely: walk all lists, collect the values, sort once, and build a new list.\n\nFirst look at what we have - 3 lists holding 8 nodes in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], pointers: [{ name: "head", index: 0 }] },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4], pointers: [{ name: "head", index: 0 }] },
            { kind: "list", label: "lists[2]", nodes: [2, 6], pointers: [{ name: "head", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "values", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Walk list 1: 1, 4, 5",
          body:
            "For each list, follow `next` until it ends and append every value. The first list contributes `[1, 4, 5]`.\n\nThe nodes are only read - nothing is relinked yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "head", index: 2 }] },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4] },
            { kind: "list", label: "lists[2]", nodes: [2, 6] },
            { kind: "array", label: "values", values: [1, 4, 5], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Walk list 2: 1, 3, 4",
          body: "The second list appends `[1, 3, 4]` - note that the order inside `values` is not sorted at all any more.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "head", index: 2 }] },
            { kind: "list", label: "lists[2]", nodes: [2, 6] },
            { kind: "array", label: "values", values: [1, 4, 5, 1, 3, 4], states: { 3: "found", 4: "found", 5: "found" } },
          ],
        },
        {
          title: "Walk list 3: 2, 6 → 8 values",
          body:
            "All three lists visited: `values = [1, 4, 5, 1, 3, 4, 2, 6]`. The collection step is O(N) - every node exactly once.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "list", label: "lists[2]", nodes: [2, 6], states: { 0: "visited", 1: "active" }, pointers: [{ name: "head", index: 1 }] },
            {
              kind: "array",
              label: "values",
              values: [1, 4, 5, 1, 3, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Sort: [1, 1, 2, 3, 4, 4, 5, 6]",
          body:
            "One `sort()` puts everything in order. The sorted order of the values is exactly the order of the merged list we want.\n\nThis is where the O(N log N) cost lives - it never compares lists, only values.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [1, 4, 5, 1, 3, 4, 2, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "after sort",
              values: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
          ],
        },
        {
          title: "Rebuild a fresh list",
          body:
            "Walk the sorted array and allocate one node per value, linking them through `cur`. The dummy head removes the “is this the first node?” special case.\n\nHalfway through: `1 → 1 → 2 → 3`, with `cur` on the last node.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "muted", 6: "muted", 7: "muted" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "list",
              label: "merged so far",
              nodes: [1, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "Return the head",
          body:
            "After the loop `dummy.next` is the real head: `1 → 1 → 2 → 3 → 4 → 4 → 5 → 6`.\n\nShort and correct - but O(N log N) time and O(N) extra memory, and it throws away the sortedness of the input lists.",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "The trade-off",
            text: "This is a great 5-line answer in an interview warm-up, but it copies every node instead of reusing them, and ignores that each list already arrives sorted.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[1,1,2,3,4,4,5,6]", sub: "O(N log N) time · O(N) space" },
          ],
        },
      ],
    },
    {
      id: "sequential-merge",
      name: "Merge one list at a time",
      tagline: "Keep a running result and merge the next list into it, two heads at a time.",
      time: "O(N · k)",
      space: "O(1) extra",
      pseudocode: [
        "def merge_two(a, b):",
        "    dummy = cur = Node(0)",
        "    while a and b:",
        "        if a.val <= b.val: cur.next = a; a = a.next",
        "        else: cur.next = b; b = b.next",
        "        cur = cur.next",
        "    cur.next = a or b",
        "    return dummy.next",
        "",
        "result = lists[0] if lists else None",
        "for lst in lists[1:]:",
        "    result = merge_two(result, lst)",
        "return result",
      ],
      code: `def merge_k_lists(lists):
    def merge_two(a, b):
        dummy = cur = ListNode(0)
        while a and b:
            if a.val <= b.val:
                cur.next = a
                a = a.next
            else:
                cur.next = b
                b = b.next
            cur = cur.next
        cur.next = a or b
        return dummy.next

    result = lists[0] if lists else None
    for lst in lists[1:]:
        result = merge_two(result, lst)
    return result`,
      steps: [
        {
          title: "Start: result = lists[0]",
          body:
            "Reuse the nodes instead of copying them. `result` holds the merged prefix - initially just the first list - and absorbs one more list per round.\n\nFirst round: merge `1 → 4 → 5` with `1 → 3 → 4`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "list", label: "result = lists[0]", nodes: [1, 4, 5], states: { 0: "active" }, pointers: [{ name: "result", index: 0 }] },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4], states: { 0: "active" }, pointers: [{ name: "lst", index: 0 }] },
            { kind: "list", label: "lists[2]", nodes: [2, 6], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "round", value: "1 of 2" }] },
          ],
        },
        {
          title: "1 ≤ 1 → take 1 from a",
          body:
            "Merge two sorted lists exactly like the classic problem: compare the two heads, link the smaller one, advance that pointer.\n\n`1 ≤ 1` is true, so the node from `a` is linked first and `a` moves on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a",
              nodes: [1, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "list",
              label: "b",
              nodes: [1, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True", verdict: "match", verdictText: "tie → take from a (≤)" },
            { kind: "list", label: "merged", nodes: [1], states: { 0: "found" }, pointers: [{ name: "cur", index: 0 }] },
          ],
        },
        {
          title: "4 ≤ 1 is False → take 1 from b",
          body:
            "Now the heads are 4 and 1. `4 ≤ 1` is false, so the smaller node is on the `b` side: link it and advance `b`.\n\nExactly one comparison decides which pointer moves.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a",
              nodes: [1, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "list",
              label: "b",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "1", result: "False", verdictText: "take from b instead" },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "cur", index: 1 }],
            },
          ],
        },
        {
          title: "4 ≤ 3 is False → take 3",
          body: "Heads 4 and 3: false again, so `b` gives another node. `b` now points at 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a",
              nodes: [1, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "list",
              label: "b",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "3", result: "False", verdictText: "take from b instead" },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "cur", index: 2 }],
            },
          ],
        },
        {
          title: "4 ≤ 4 → tie, take 4 from a",
          body:
            "Equal heads: the `≤` sends the node from `a` first. Order among equal values does not matter for correctness - the `≤` just makes the choice deterministic.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a",
              nodes: [1, 4, 5],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "list",
              label: "b",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "tie → take from a" },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "cur", index: 3 }],
            },
          ],
        },
        {
          title: "5 ≤ 4 is False → take the last 4",
          body:
            "Heads 5 and 4: false, so `b`'s last node is linked. After this step `b` is `None` - one side is exhausted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a",
              nodes: [1, 4, 5],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "a", index: 2 }],
            },
            {
              kind: "list",
              label: "b (exhausted)",
              nodes: [1, 3, 4],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "5", op: "≤", right: "4", result: "False", verdictText: "take from b instead" },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 3, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "cur", index: 4 }],
            },
          ],
        },
        {
          title: "Attach the rest: 5",
          body:
            "When one side runs out, the other is already sorted - splice the whole remainder in one assignment instead of looping node by node.\n\nFirst round done: `1 → 1 → 3 → 4 → 4 → 5`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "list", label: "a", nodes: [1, 4, 5], states: { 0: "out", 1: "out", 2: "found" }, pointers: [{ name: "a", index: 2 }] },
            {
              kind: "list",
              label: "result after round 1",
              nodes: [1, 1, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              pointers: [{ name: "cur", index: 5 }],
            },
            { kind: "vars", items: [{ name: "round", value: "2 of 2" }] },
          ],
        },
        {
          title: "Next round: 1 ≤ 2 → take 1",
          body:
            "Now merge the 6-node result with `2 → 6`. First comparison: `1 ≤ 2` is true, so 1 is linked and `a` advances.\n\nThe same loop keeps running - each comparison consumes exactly one node - until `2 → 6` is empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "a = result",
              nodes: [1, 1, 3, 4, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "list",
              label: "b = lists[2]",
              nodes: [2, 6],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "2", result: "True", verdict: "match", verdictText: "take from a" },
          ],
        },
        {
          title: "Return [1,1,2,3,4,4,5,6]",
          body:
            "Both rounds finish with the same loop, so the final result is the fully merged list.\n\nEach merge walks both lists once. The running result grows every round, so in the worst case the same nodes are re-walked k − 1 times - that is the O(N · k) weakness the next approach fixes.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[1,1,2,3,4,4,5,6]", sub: "O(N · k) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "divide-conquer",
      name: "Divide and conquer",
      tagline: "Merge pairs of lists, then pairs of pairs - every node is merged only log k times.",
      time: "O(N log k)",
      space: "O(log k)",
      pseudocode: [
        "def merge_two(a, b):",
        "    dummy = cur = Node(0)",
        "    while a and b:",
        "        if a.val <= b.val: cur.next = a; a = a.next",
        "        else: cur.next = b; b = b.next",
        "        cur = cur.next",
        "    cur.next = a or b",
        "    return dummy.next",
        "",
        "def merge_range(begin, end):",
        "    if begin > end: return None",
        "    if begin == end: return lists[begin]",
        "    mid = (begin + end) // 2",
        "    left = merge_range(begin, mid)",
        "    right = merge_range(mid + 1, end)",
        "    return merge_two(left, right)",
        "",
        "return merge_range(0, len(lists) - 1)",
      ],
      code: `def merge_k_lists(lists):
    def merge_two(a, b):
        dummy = cur = ListNode(0)
        while a and b:
            if a.val <= b.val:
                cur.next, a = a, a.next
            else:
                cur.next, b = b, b.next
            cur = cur.next
        cur.next = a or b
        return dummy.next

    def merge_range(begin, end):
        if begin > end:
            return None
        if begin == end:
            return lists[begin]
        mid = (begin + end) // 2
        left = merge_range(begin, mid)
        right = merge_range(mid + 1, end)
        return merge_two(left, right)

    return merge_range(0, len(lists) - 1)`,
      steps: [
        {
          title: "Split [0, 2] at mid = 1",
          body:
            "Instead of merging into one growing result, split the range of lists in half and let recursion merge each half. The depth is only log₂ k.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "merge_range", args: "begin=0 · end=2", state: "active" }] },
            { kind: "calc", label: "mid", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left range", value: "[0..1]" },
                { name: "right range", value: "[2..2]" },
              ],
            },
          ],
        },
        {
          title: "Left half [0, 1] splits at mid = 0",
          body:
            "`merge_range(0, 2)` calls `merge_range(0, 1)` first; it splits again into `[0..0]` and `[1..1]` - two single lists.\n\nEach nested call is a frame on the stack.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_range", args: "begin=0 · end=1", state: "active" },
                { name: "merge_range", args: "begin=0 · end=2", state: "waiting" },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 1)", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Base case: [0, 0] returns list 1",
          body:
            "A range with one list needs no merging at all - `begin == end` returns that list directly. The frame pops and `[1, 1]` is next.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_range", args: "begin=0 · end=0", state: "active" },
                { name: "merge_range", args: "begin=0 · end=1", state: "waiting" },
                { name: "merge_range", args: "begin=0 · end=2", state: "waiting" },
              ],
            },
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "returns", value: "1→4→5", state: "found" }] },
          ],
        },
        {
          title: "[1, 1] returns list 2 → merge them",
          body:
            "Both halves of `[0, 1]` are single lists, so `merge_two(1→4→5, 1→3→4)` runs. First comparison: `1 ≤ 1` is true, take from `a`.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_two", args: "a=1→4→5 · b=1→3→4", state: "active" },
                { name: "merge_range", args: "begin=0 · end=1", state: "waiting" },
                { name: "merge_range", args: "begin=0 · end=2", state: "waiting" },
              ],
            },
            { kind: "list", label: "a = lists[0]", nodes: [1, 4, 5], states: { 0: "active" }, pointers: [{ name: "a", index: 0 }] },
            { kind: "list", label: "b = lists[1]", nodes: [1, 3, 4], states: { 0: "active" }, pointers: [{ name: "b", index: 0 }] },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "True", verdict: "match", verdictText: "take from a" },
          ],
        },
        {
          title: "Left half merged: [1,1,3,4,4,5]",
          body:
            "The merge finishes and `merge_range(0, 1)` returns `1 → 1 → 3 → 4 → 4 → 5` to its parent.\n\nNow the right half `[2, 2]` still has to be resolved before the final merge.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_range", args: "begin=0 · end=2 · left = 1→1→3→4→4→5", state: "active" },
              ],
            },
            {
              kind: "list",
              label: "left half",
              nodes: [1, 1, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
          ],
        },
        {
          title: "Right half [2, 2] returns [2, 6]",
          body: "The other child is a base case too: one list, returned as is.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_range", args: "begin=2 · end=2", state: "active" },
                { name: "merge_range", args: "begin=0 · end=2", state: "waiting" },
              ],
            },
            { kind: "list", label: "lists[2]", nodes: [2, 6], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "returns", value: "2→6", state: "found" }] },
          ],
        },
        {
          title: "Final merge: 1 ≤ 2 → take 1",
          body:
            "Now `merge_two(1→1→3→4→4→5, 2→6)` combines the two halves. First comparison `1 ≤ 2` is true.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge_two", args: "a=1→1→3→4→4→5 · b=2→6", state: "active" },
                { name: "merge_range", args: "begin=0 · end=2", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "a",
              nodes: [1, 1, 3, 4, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "list",
              label: "b",
              nodes: [2, 6],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", left: "1", op: "≤", right: "2", result: "True", verdict: "match", verdictText: "take from a" },
          ],
        },
        {
          title: "Return [1,1,2,3,4,4,5,6]",
          body:
            "The last merge finishes and the root frame returns the final head.\n\nEvery node travels through log₂ k merges instead of k − 1: for k = 100 that is 7 rounds instead of 99.",
          pseudoLine: 18,
          codeLine: 23,
          note: {
            kind: "tip",
            title: "Why log k",
            text: "Round 1 merges pairs of lists, round 2 merges pairs of those results, and so on - the number of lists halves each round.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[1,1,2,3,4,4,5,6]", sub: "O(N log k) time · O(log k) stack" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of heads",
      tagline: "Keep the k current heads in a heap - the next node of the merged list is always the heap top.",
      time: "O(N log k)",
      space: "O(k)",
      pseudocode: [
        "heap = []",
        "tie = counter()",
        "for head in lists:",
        "    if head: push (head.val, next(tie), head)",
        "dummy = Node(0); cur = dummy",
        "while heap:",
        "    _, _, node = pop smallest",
        "    cur.next = node; cur = cur.next",
        "    if node.next: push (node.next.val, next(tie), node.next)",
        "return dummy.next",
      ],
      code: `import heapq
from itertools import count

def merge_k_lists(lists):
    heap = []
    tie = count()
    for head in lists:
        if head:
            heapq.heappush(heap, (head.val, next(tie), head))
    dummy = cur = ListNode(0)
    while heap:
        _, _, node = heapq.heappop(heap)
        cur.next = node
        cur = cur.next
        if node.next:
            heapq.heappush(heap, (node.next.val, next(tie), node.next))
    return dummy.next`,
      steps: [
        {
          title: "Push every head",
          body:
            "A min-heap always gives back the smallest element in O(log k). Push the head of each non-empty list - then the smallest of the k heads is one pop away.",
          pseudoLine: 4,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the middle number?",
            text: "Python compares tuples element by element. When two values are equal it would compare ListNode objects, which have no order - the counter makes every heap entry unique so ties never crash.",
          },
          visual: [
            { kind: "list", label: "lists[0]", nodes: [1, 4, 5], states: { 0: "active" }, pointers: [{ name: "head", index: 0 }] },
            { kind: "list", label: "lists[1]", nodes: [1, 3, 4], states: { 0: "active" }, pointers: [{ name: "head", index: 0 }] },
            { kind: "list", label: "lists[2]", nodes: [2, 6], states: { 0: "active" }, pointers: [{ name: "head", index: 0 }] },
            {
              kind: "hash",
              label: "heap (min on top)",
              entries: [
                { key: "1 (L1)", value: "1→4→5", state: "active" },
                { key: "1 (L2)", value: "1→3→4" },
                { key: "2 (L3)", value: "2→6" },
              ],
            },
            { kind: "vars", items: [{ name: "heap size", value: "3" }] },
          ],
        },
        {
          title: "Pop 1 from list 1, push 4",
          body:
            "The heap top is the globally smallest head - no comparisons against the other lists needed, the heap already did them on the way in.\n\nLink that node into the result and push its successor 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "1 (L2)", value: "1→3→4", state: "active" },
                { key: "2 (L3)", value: "2→6" },
                { key: "4 (L1)", value: "4→5", state: "new" },
              ],
            },
            { kind: "list", label: "merged", nodes: [1], states: { 0: "found" }, pointers: [{ name: "cur", index: 0 }] },
            { kind: "vars", items: [{ name: "popped", value: "1" }, { name: "pushed", value: "4" }] },
          ],
        },
        {
          title: "Pop 1 from list 2, push 3",
          body: "Next smallest is the other 1. Pop it, link it, push 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "2 (L3)", value: "2→6", state: "active" },
                { key: "3 (L2)", value: "3→4", state: "new" },
                { key: "4 (L1)", value: "4→5" },
              ],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "1" }, { name: "pushed", value: "3" }] },
          ],
        },
        {
          title: "Pop 2 from list 3, push 6",
          body: "The heap top is now 2 - the head of the third list. Its successor 6 enters the heap.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "3 (L2)", value: "3→4", state: "active" },
                { key: "4 (L1)", value: "4→5" },
                { key: "6 (L3)", value: "6", state: "new" },
              ],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "2" }, { name: "pushed", value: "6" }] },
          ],
        },
        {
          title: "Pop 3 from list 2, push 4",
          body: "Pop 3, link it, and list 2 offers its next value 4.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "4 (L1)", value: "4→5", state: "active" },
                { key: "4 (L2)", value: "4", state: "new" },
                { key: "6 (L3)", value: "6" },
              ],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "cur", index: 3 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "3" }, { name: "pushed", value: "4" }] },
          ],
        },
        {
          title: "Pop 4 from list 1, push 5",
          body:
            "Two 4s sit in the heap. The tie-breaker decides which entry comes out first - either order is correct, since both values are 4.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "4 (L2)", value: "4", state: "active" },
                { key: "5 (L1)", value: "5", state: "new" },
                { key: "6 (L3)", value: "6" },
              ],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "cur", index: 4 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "4" }, { name: "pushed", value: "5" }] },
          ],
        },
        {
          title: "Pop 4 from list 2 - nothing to push",
          body:
            "List 2 is exhausted, so `node.next` is `None` and the push is skipped. The heap shrinks by one entry.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "heap after pop",
              entries: [
                { key: "5 (L1)", value: "5", state: "active" },
                { key: "6 (L3)", value: "6" },
              ],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3, 4, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
              pointers: [{ name: "cur", index: 5 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "4" }, { name: "pushed", value: "-" }] },
          ],
        },
        {
          title: "Pop 5 from list 1",
          body: "One entry left from the first list. Pop 5 - its successor is `None` too.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "heap after pop",
              entries: [{ key: "6 (L3)", value: "6", state: "active" }],
            },
            {
              kind: "list",
              label: "merged",
              nodes: [1, 1, 2, 3, 4, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
              pointers: [{ name: "cur", index: 6 }],
            },
            { kind: "vars", items: [{ name: "popped", value: "5" }, { name: "pushed", value: "-" }] },
          ],
        },
        {
          title: "Pop 6 → heap empty → return",
          body:
            "The last node is popped, the heap is empty, and the loop ends. `dummy.next` is the merged list.\n\nEvery node is pushed and popped once, each in O(log k): total O(N log k) time and only O(k) heap memory.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "heap", entries: [], emptyHint: "empty - all lists consumed" },
            {
              kind: "list",
              label: "result",
              nodes: [1, 1, 2, 3, 4, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: "[1,1,2,3,4,4,5,6]", sub: "O(N log k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
