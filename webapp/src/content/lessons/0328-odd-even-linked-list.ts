import type { Lesson } from "../../lib/types";

export const oddEvenLinkedList: Lesson = {
  question: 328,
  statement:
    "Given the `head` of a singly linked list, group all the nodes at odd positions together followed by the nodes at even positions, and return the reordered list. The first node is position 1 (odd), the second is position 2 (even), and the relative order inside each group must be preserved.",
  example: {
    input: "head = [1, 2, 3, 4, 5]",
    output: "[1, 3, 5, 2, 4]",
    explanation: "Positions 1, 3, 5 hold 1, 3, 5 and positions 2, 4 hold 2, 4 - each group keeps its order.",
  },
  tags: ["Linked List", "Two Pointers"],
  approaches: [
    {
      id: "collect-values",
      name: "Collect values, rewrite",
      tagline: "Copy every value into an array, reorder the array, then write the values back into the same nodes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "cur = head",
        "while cur:",
        "    values.append(cur.val)",
        "    cur = cur.next",
        "odd = values[0::2]",
        "even = values[1::2]",
        "ordered = odd + even",
        "cur = head",
        "for v in ordered:",
        "    cur.val = v",
        "    cur = cur.next",
        "return head",
      ],
      code: `def odd_even_list(head):
    values = []
    cur = head
    while cur:
        values.append(cur.val)
        cur = cur.next
    odd = values[0::2]
    even = values[1::2]
    ordered = odd + even
    cur = head
    for v in ordered:
        cur.val = v
        cur = cur.next
    return head`,
      steps: [
        {
          title: "Walk once, collect every value",
          body:
            "A linked list has no indexes, so the simplest plan is to copy the values into an array where slicing is easy. `cur` starts at the head and appends `cur.val` until it falls off the end.\n\nThe walk is finished: `values` holds all five values in order and `cur` is `None`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "cur", index: 4, tone: "muted" }],
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Odd positions: values[0::2]",
          body:
            "A slice `start:stop:step` with step 2 keeps every second entry. Starting at index 0 grabs indexes 0, 2, 4 - positions 1, 3, 5 of the list.\n\n`odd = [1, 3, 5]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
              caption: "green = kept by the slice",
            },
            { kind: "array", label: "odd", values: [1, 3, 5], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Even positions: values[1::2]",
          body:
            "The same slice shifted by one: start at index 1 and step 2. These are positions 2 and 4.\n\n`even = [2, 4]` - together the two slices use every value exactly once.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "found", 4: "muted" },
              caption: "green = kept by the slice",
            },
            { kind: "array", label: "even", values: [2, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Concat: odd block then even block",
          body:
            "`ordered = odd + even` is the final layout: all odd-position values first, then all even-position ones, each block keeping its internal order.\n\n`[1, 3, 5] + [2, 4] = [1, 3, 5, 2, 4]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "odd", values: [1, 3, 5] },
            { kind: "array", label: "even", values: [2, 4] },
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 5, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active" },
              caption: "odd + even",
            },
          ],
        },
        {
          title: "Write the order back into the nodes",
          body:
            "Nodes are never moved - `cur` walks the list again and each node's `val` is overwritten with the next entry of `ordered`.\n\nThree values are already written (`1, 3, 5`) and `cur` sits on the fourth node, about to receive `ordered[3] = 2`. That node's old value 4 will be written to the last node.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head (mid-write)",
              nodes: [1, 3, 5, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "ordered",
              values: [1, 3, 5, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "written", value: "3 / 5" }] },
          ],
        },
        {
          title: "Return the same head",
          body:
            "All five values are written: the list is `1 → 3 → 5 → 2 → 4`. The head node never changed identity, so returning `head` is enough.\n\nCorrect - but the values array cost O(n) extra space. The next approaches rewire the nodes instead.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 3, 5, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 2, 4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-dummy-chains",
      name: "Two dummy chains",
      tagline: "Split the list into an odd chain and an even chain while walking, then splice them. One pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "odd_dummy, even_dummy = ListNode(0), ListNode(0)",
        "odd, even = odd_dummy, even_dummy",
        "i = 1",
        "while head:",
        "    if i % 2 == 1:",
        "        odd.next = head",
        "        odd = head",
        "    else:",
        "        even.next = head",
        "        even = head",
        "    head = head.next",
        "    i += 1",
        "even.next = None",
        "odd.next = even_dummy.next",
        "return odd_dummy.next",
      ],
      code: `def odd_even_list(head):
    odd_dummy, even_dummy = ListNode(0), ListNode(0)
    odd, even = odd_dummy, even_dummy
    i = 1
    while head:
        if i % 2 == 1:
            odd.next = head
            odd = head
        else:
            even.next = head
            even = head
        head = head.next
        i += 1
    even.next = None
    odd.next = even_dummy.next
    return odd_dummy.next`,
      steps: [
        {
          title: "Two chains, two dummies",
          body:
            "Instead of one list, grow two: an odd chain and an even chain. Dummy nodes anchor each chain before its first real node, so appending never needs a special case for an empty chain.\n\n`odd` and `even` are tail pointers, and `i` counts positions 1-based - it decides which chain gets the current node.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "odd", value: "→ dummy" },
                { name: "even", value: "→ dummy" },
              ],
            },
          ],
        },
        {
          title: "1 % 2 = 1 → 1 joins the odd chain",
          body:
            "Compute the parity first: `1 % 2 = 1`, so position 1 is odd. Only then append - `odd.next = head` links 1 after the dummy and `odd = head` makes it the new tail.\n\nNote that 1 used to point at 2; the odd chain now owns 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd position → odd chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "list", label: "odd chain", nodes: [1], states: { 0: "active" }, pointers: [{ name: "odd", index: 0 }] },
          ],
        },
        {
          title: "2 % 2 = 0 → 2 joins the even chain",
          body:
            "`i = 2`: `2 % 2 = 0`, an even position. Node 2 is appended after the even dummy and becomes the even tail.\n\nBoth chains now hold one node each.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even position → even chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "list", label: "even chain", nodes: [2], states: { 0: "active" }, pointers: [{ name: "even", index: 0 }] },
          ],
        },
        {
          title: "3 joins odd: 1 now points at 3",
          body:
            "`i = 3`: `3 % 2 = 1` → odd chain. The append rewrites `1.next` from 2 to 3, so the odd chain becomes `1 → 3`.\n\nThat is safe: node 2 is already the head of the even chain, so nothing is lost.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd position → odd chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "list", label: "odd chain", nodes: [1, 3], pointers: [{ name: "odd", index: 1 }] },
          ],
        },
        {
          title: "4 joins even: 2 now points at 4",
          body:
            "`i = 4`: `4 % 2 = 0` → even chain. `2.next` is rewritten from 3 to 4, so even becomes `2 → 4`.\n\nThe original list is being split apart, one node per step.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even position → even chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
            { kind: "list", label: "even chain", nodes: [2, 4], pointers: [{ name: "even", index: 1 }] },
          ],
        },
        {
          title: "5 completes the odd chain",
          body:
            "`i = 5`: `5 % 2 = 1` → `odd.next = 5`, giving `1 → 3 → 5`.\n\nAfterwards `head = head.next` is `None`, so the while loop is about to stop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd position → odd chain",
            },
            {
              kind: "list",
              label: "input",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "head", index: 4 }],
            },
            { kind: "list", label: "odd chain", nodes: [1, 3, 5], pointers: [{ name: "odd", index: 2 }] },
          ],
        },
        {
          title: "head = None → stop the loop",
          body:
            "The `while head:` condition is checked once more: `head` is `None` → falsy, so the split phase ends.\n\nOdd chain: `1 → 3 → 5`. Even chain: `2 → 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "input (consumed)",
              nodes: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "list", label: "odd chain", nodes: [1, 3, 5] },
            { kind: "list", label: "even chain", nodes: [2, 4] },
          ],
        },
        {
          title: "Cut the even tail: 4 → None",
          body:
            "The even tail still points at 5 from the original list. Left there, the splice would create the cycle `5 → 2 → 4 → 5`.\n\n`even.next = None` terminates the even chain cleanly.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "even chain",
              nodes: [2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "even", index: 1 }],
            },
            { kind: "vars", items: [{ name: "even.next", value: "None", state: "active" }] },
          ],
        },
        {
          title: "Splice: 5 → 2",
          body:
            "`odd.next = even_dummy.next` attaches the even chain after the odd tail: `5 → 2`.\n\nThe dummy's `next` is the real even head - that is exactly why we kept a dummy instead of a plain pointer.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "spliced",
              nodes: [1, 3, 5, 2, 4],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "odd tail", value: "5" },
                { name: "even_dummy.next", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return odd_dummy.next",
          body:
            "Skipping the dummy gives the real head, 1. Every node was appended once and no array was allocated: O(n) time, O(1) space.\n\nThe last approach weaves the chains in place without any dummy nodes.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 3, 5, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 2, 4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-weave",
      name: "In-place weave",
      tagline: "Keep odd and even tail pointers, relink four pointers per round, then attach the even chain at the end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if not head or not head.next: return head",
        "odd, even = head, head.next",
        "even_head = even",
        "while even and even.next:",
        "    odd.next = even.next",
        "    odd = odd.next",
        "    even.next = odd.next",
        "    even = even.next",
        "odd.next = even_head",
        "return head",
      ],
      code: `def odd_even_list(head):
    if not head or not head.next:
        return head
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = even_head
    return head`,
      steps: [
        {
          title: "odd = 1, even = 2, remember 2",
          body:
            "The in-place idea: `odd` points at the last odd node, `even` at the last even node, and we relink as we walk.\n\n`even_head = 2` is saved because the even chain gets detached and must be re-attached at the end. `even.next` is 3, so the while loop will run.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3, 4, 5],
              pointers: [
                { name: "odd", index: 0 },
                { name: "even", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "odd", value: "1" },
                { name: "even", value: "2", state: "active" },
                { name: "even_head", value: "2" },
                { name: "even.next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Save 3, then write 1 → 3",
          body:
            "First read `even.next` - it is 3. Then `odd.next = even.next` rewires 1's next from 2 to 3.\n\nWhy read first? This write replaces 1's old link to 2. Node 2 is not lost because `even` and `even_head` still point at it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "odd", index: 0 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 3, 4, 5],
              pointers: [{ name: "even", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "even.next (saved)", value: "3", state: "found" },
                { name: "1.next", value: "3" },
              ],
            },
          ],
        },
        {
          title: "odd advances to 3",
          body:
            "`odd = odd.next` moves the odd tail onto 3. The odd chain is now `1 → 3 → 4 → 5` - its tail still shares nodes with the even chain.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "odd", index: 1 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 3, 4, 5],
              pointers: [{ name: "even", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Save 4, then write 2 → 4",
          body:
            "`odd.next` is 4 right now. `even.next = odd.next` makes the even chain `2 → 4`, skipping 3 forever.\n\nAgain the read happens before the write: the value on the right (4) is captured before `even.next` is overwritten.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "odd", index: 1 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "even", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "odd.next (saved)", value: "4", state: "found" },
                { name: "2.next", value: "4" },
              ],
            },
          ],
        },
        {
          title: "even advances to 4",
          body:
            "`even = even.next` moves onto 4. Now odd points at 3 and even at 4 - the two chains are `1 → 3 → …` and `2 → 4 → …`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 4, 5],
              pointers: [{ name: "odd", index: 1 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "even", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Loop check: 4 has a next (5) → go",
          body:
            "`even` is 4 and `even.next` is 5 - both truthy, so a second iteration starts.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4, 5],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "even", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "even", value: "4" },
                { name: "even.next", value: "5" },
                { name: "condition", value: "True → continue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Save 5, then write 3 → 5",
          body:
            "`even.next` is 5, so `odd.next = even.next` links 3 to 5. The odd chain is now `1 → 3 → 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 5],
              states: { 1: "active" },
              pointers: [{ name: "odd", index: 1 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4, 5],
              pointers: [{ name: "even", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "even.next (saved)", value: "5", state: "found" },
                { name: "3.next", value: "5" },
              ],
            },
          ],
        },
        {
          title: "odd advances to 5",
          body: "`odd = odd.next` puts the odd tail on 5 - the last odd node.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "odd", index: 2 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4, 5],
              pointers: [{ name: "even", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "odd.next is None → write 4 → None",
          body:
            "Read `odd.next` first: 5 points at `None`. So `even.next = odd.next` sets 4's next to `None`, ending the even chain at `2 → 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "odd side",
              nodes: [1, 3, 5],
              pointers: [{ name: "odd", index: 2 }],
            },
            {
              kind: "list",
              label: "even side",
              nodes: [2, 4],
              states: { 1: "active" },
              pointers: [{ name: "even", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "odd.next (saved)", value: "None", state: "found" },
                { name: "4.next", value: "None" },
              ],
            },
          ],
        },
        {
          title: "even = None → loop ends",
          body:
            "`even = even.next` is `None`, so the while condition fails on the next check. Both chains are complete: `1 → 3 → 5` and `2 → 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "list", label: "odd chain", nodes: [1, 3, 5] },
            { kind: "list", label: "even chain", nodes: [2, 4] },
            { kind: "vars", items: [{ name: "even", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Splice: 5 → 2",
          body:
            "`odd.next = even_head` attaches the even chain after the odd tail. No dummy nodes were needed - `even_head` was saved at the very start.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 3, 5, 2, 4],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "odd tail", value: "5" },
                { name: "even_head", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return head",
          body:
            "The head is unchanged and now leads `1 → 3 → 5 → 2 → 4`. Every node is relinked at most once: O(n) time, O(1) space - the expected interview solution.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 3, 5, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 2, 4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
