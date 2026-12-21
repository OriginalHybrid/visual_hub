import type { Lesson } from "../../lib/types";

export const partitionList: Lesson = {
  question: 86,
  statement:
    "Given the `head` of a linked list and a value `x`, partition the list so that every node with value less than `x` comes before every node with value greater than or equal to `x`. The original relative order must be preserved inside each of the two groups.",
  example: {
    input: "head = [1, 4, 3, 2, 5, 2], x = 3",
    output: "[1, 2, 2, 4, 3, 5]",
    explanation: "Values below 3 keep their order (1, 2, 2) and so do values 3 and above (4, 3, 5).",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "collect-and-rewrite",
      name: "Collect values, rewrite",
      tagline: "Copy every value into an array, stable-partition it, then write the values back into the same nodes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "cur = head",
        "while cur:",
        "    values.append(cur.val)",
        "    cur = cur.next",
        "small = [v for v in values if v < x]",
        "large = [v for v in values if v >= x]",
        "ordered = small + large",
        "cur = head",
        "for v in ordered:",
        "    cur.val = v",
        "    cur = cur.next",
        "return head",
      ],
      code: `def partition(head, x):
    values = []
    cur = head
    while cur:
        values.append(cur.val)
        cur = cur.next
    small = [v for v in values if v < x]
    large = [v for v in values if v >= x]
    ordered = small + large
    cur = head
    for v in ordered:
        cur.val = v
        cur = cur.next
    return head`,
      steps: [
        {
          title: "Walk once, collect the values",
          body:
            "The list only gets rearranged, never resized - so the simplest idea is to copy all values out, decide their order on a plain array, then write them back.\n\n`cur` walks node by node; here it already collected `[1, 4, 3]` and sits on the node holding 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "values",
              values: [1, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "appended so far",
            },
            { kind: "vars", items: [{ name: "collected", value: "3" }] },
          ],
        },
        {
          title: "Keep values < 3",
          body:
            "Filter the collected array: a value survives only when it is strictly smaller than `x`.\n\n`4 < 3` is False, so 4 is dropped; 1, 2 and 2 survive in their original order - a filter preserves order, it never reshuffles.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 4, 3, 2, 5, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "found" },
              caption: "green = kept · grey = dropped",
            },
            { kind: "calc", left: "4", op: "<", right: "3", result: "False" },
            {
              kind: "array",
              label: "small",
              values: [1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Keep values ≥ 3",
          body:
            "The second filter is the exact complement: keep what the first one dropped. Together the two lists contain every value exactly once.\n\n`3 >= 3` is True, so 3 joins 4 and 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 4, 3, 2, 5, 2],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "found", 5: "muted" },
              caption: "green = kept · grey = dropped",
            },
            { kind: "calc", left: "3", op: ">=", right: "3", result: "True" },
            {
              kind: "array",
              label: "large",
              values: [4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Concat: small then large",
          body:
            "Joining the two lists gives the final value order: the first three values are below `x`, the last three are at least `x`.\n\nThis single array is the whole answer, just not yet in the nodes.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "small", values: [1, 2, 2] },
            { kind: "array", label: "large", values: [4, 3, 5] },
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active", 5: "active" },
              caption: "small + large",
            },
          ],
        },
        {
          title: "Write the values back",
          body:
            "Reset `cur` to the head and copy `ordered[0]`, `ordered[1]`, ... into the nodes in place. The nodes themselves are never moved - only their `val` fields are overwritten.\n\nThree values are already written: the list starts `1 → 2 → 2`, and `cur` sits on the fourth node, which is about to receive 4.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head (mid-write)",
              nodes: [1, 2, 2, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted", 5: "muted" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 2, 4, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "written", value: "3 / 6" }] },
          ],
        },
        {
          title: "Return the same head",
          body:
            "The head node never changed identity - only values moved - so the original `head` is still the entry point.\n\nO(n) time, but the values array costs O(n) extra space. The next approaches rewire the nodes instead.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 2, 4, 3, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "node-array-relink",
      name: "Node array + relink",
      tagline: "Collect the nodes themselves, stable-partition the references, then stitch them together in the new order.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = []",
        "cur = head",
        "while cur:",
        "    nodes.append(cur)",
        "    cur = cur.next",
        "small = [node for node in nodes if node.val < x]",
        "large = [node for node in nodes if node.val >= x]",
        "ordered = small + large",
        "if not ordered: return None",
        "for i in range(len(ordered) - 1):",
        "    ordered[i].next = ordered[i + 1]",
        "ordered[-1].next = None",
        "return ordered[0]",
      ],
      code: `def partition(head, x):
    nodes = []
    cur = head
    while cur:
        nodes.append(cur)
        cur = cur.next
    small = [node for node in nodes if node.val < x]
    large = [node for node in nodes if node.val >= x]
    ordered = small + large
    if not ordered:
        return None
    for i in range(len(ordered) - 1):
        ordered[i].next = ordered[i + 1]
    ordered[-1].next = None
    return ordered[0]`,
      steps: [
        {
          title: "Collect node references",
          body:
            "Same walk as before, but this time the array stores the nodes themselves, not copies of their values.\n\nThat matters: once we have the references we can rewrite each node's `next` pointer and the list is genuinely reordered - no value copying.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 4, 3, 2, 5, 2],
              caption: "index i holds a reference to the i-th node, shown by value",
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "Stable-partition the references",
          body:
            "List comprehensions keep the relative order of whatever they keep, so the two groups come out already stable.\n\n`2 < 3` is True: 2 joins the small group, while 4, 3 and 5 are skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 4, 3, 2, 5, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "found" },
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
            { kind: "array", label: "small", values: [1, 2, 2], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "large", values: [4, 3, 5] },
          ],
        },
        {
          title: "Concat into one order",
          body:
            "`ordered` is the final node order: the three small nodes followed by the three large ones.\n\nFrom here on only pointers change - every element of `ordered` is a real node of the list.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active", 5: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
          ],
        },
        {
          title: "Relink neighbouring pairs",
          body:
            "The loop sets `ordered[i].next = ordered[i + 1]` for i = 0..4: 1 → 2 → 2 → 4 → 3 → 5.\n\nOld links are overwritten one by one, so the list now follows the ordered array.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "head (relinked)",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            { kind: "vars", items: [{ name: "pairs relinked", value: "5" }] },
          ],
        },
        {
          title: "Cut the old tail",
          body:
            "Node 5 still points at whatever followed it in the original list - without this line the result could loop forever.\n\nSetting the new tail's `next` to None closes the list cleanly.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head (relinked)",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 5: "active" },
              pointers: [{ name: "new tail", index: 5 }],
            },
            { kind: "vars", items: [{ name: "ordered[-1].next", value: "None" }] },
          ],
        },
        {
          title: "Return ordered[0]",
          body:
            "The first element of the ordered array is the new head: 1.\n\nSame O(n) time and O(n) space as the value-rewrite - the gain is that the node identities stay in place, which matters when nodes carry more than a value.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 2, 4, 3, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-dummy-lists",
      name: "Two dummy lists",
      tagline: "Build the small and large chains side by side with dummy heads, then splice them. One pass, no extra array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "small_dummy = ListNode(0)",
        "large_dummy = ListNode(0)",
        "small, large = small_dummy, large_dummy",
        "while head:",
        "    if head.val < x:",
        "        small.next = head",
        "        small = head",
        "    else:",
        "        large.next = head",
        "        large = head",
        "    head = head.next",
        "small.next = large_dummy.next",
        "large.next = None",
        "return small_dummy.next",
      ],
      code: `def partition(head, x):
    small_dummy, large_dummy = ListNode(0), ListNode(0)
    small, large = small_dummy, large_dummy
    while head:
        if head.val < x:
            small.next = head
            small = head
        else:
            large.next = head
            large = head
        head = head.next
    small.next = large_dummy.next
    large.next = None
    return small_dummy.next`,
      steps: [
        {
          title: "Two chains, two dummies",
          body:
            "Instead of collecting anything, grow two separate lists while walking: one for values below `x`, one for the rest. Dummy heads give both chains a fixed anchor even before their first real node.\n\n`small` and `large` are tail pointers, so appending is O(1).",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "small", value: "→ dummy" },
                { name: "large", value: "→ dummy" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → append to small",
          body:
            "Compute the test first: `1 < 3` is True. Only then does the node move.\n\n`small.next = head` links 1 after the dummy, and `small = head` makes 1 the new tail.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "goes to the small chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            {
              kind: "list",
              label: "small chain",
              nodes: [1],
              states: { 0: "active" },
              pointers: [{ name: "small", index: 0 }],
            },
          ],
        },
        {
          title: "4 < 3 → append to large",
          body:
            "`4 < 3` is False, so the else branch runs: 4 is linked after `large_dummy` and becomes the large tail.\n\nNothing is removed from the original nodes - they are simply threaded onto a new chain.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "3", result: "False" },
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            {
              kind: "list",
              label: "large chain",
              nodes: [4],
              states: { 0: "active" },
              pointers: [{ name: "large", index: 0 }],
            },
          ],
        },
        {
          title: "3 is not < 3 → large again",
          body:
            "The test is strict: `3 < 3` is False. A value equal to `x` belongs to the large chain - that is exactly what “greater than or equal” means.\n\nLarge becomes `4 → 3`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "3", result: "False" },
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
            {
              kind: "list",
              label: "large chain",
              nodes: [4, 3],
              pointers: [{ name: "large", index: 1 }],
            },
          ],
        },
        {
          title: "2 < 3 → small grows",
          body:
            "`2 < 3` is True, so 2 is appended after 1: the small chain is `1 → 2`.\n\nBoth chains grow independently - the input is consumed left to right exactly once.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "goes to the small chain" },
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "head", index: 4 }],
            },
            {
              kind: "list",
              label: "small chain",
              nodes: [1, 2],
              pointers: [{ name: "small", index: 1 }],
            },
          ],
        },
        {
          title: "5 → large",
          body: "`5 < 3` is False: the large chain becomes `4 → 3 → 5`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: "<", right: "3", result: "False" },
            {
              kind: "list",
              label: "input",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "head", index: 5 }],
            },
            {
              kind: "list",
              label: "large chain",
              nodes: [4, 3, 5],
              pointers: [{ name: "large", index: 2 }],
            },
          ],
        },
        {
          title: "Last node: 2 → small",
          body:
            "`2 < 3` is True, so the small chain ends as `1 → 2 → 2`. Then `head = head.next` moves to None and the while loop stops.\n\nBoth chains are complete and stable - duplicates stayed in encounter order.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "goes to the small chain" },
            {
              kind: "list",
              label: "input (consumed)",
              nodes: [1, 4, 3, 2, 5, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "list", label: "small chain", nodes: [1, 2, 2], pointers: [{ name: "small", index: 2 }] },
            { kind: "list", label: "large chain", nodes: [4, 3, 5], pointers: [{ name: "large", index: 2 }] },
          ],
        },
        {
          title: "Splice: small tail → large front",
          body:
            "`small.next = large_dummy.next` connects the two chains: the tail of the small chain (the last 2) now points at 4, the first large node.\n\nThe dummy on the small side is what makes this a one-liner - `small_dummy.next` is the real head.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "spliced",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "small.next", value: "→ 4" }] },
          ],
        },
        {
          title: "Cut the large tail",
          body:
            "The old tail of the large chain still points somewhere in the original list - cut it with `large.next = None`.\n\nWithout this line the spliced list could contain a cycle.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "spliced",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 5: "active" },
              pointers: [{ name: "large tail", index: 5 }],
            },
            { kind: "vars", items: [{ name: "large.next", value: "None" }] },
          ],
        },
        {
          title: "Return small_dummy.next",
          body:
            "Skipping the dummy gives the real head, 1. Every node was visited once and no array was allocated - O(n) time, O(1) space, the expected interview solution.",
          pseudoLine: 14,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 2, 4, 3, 5]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
