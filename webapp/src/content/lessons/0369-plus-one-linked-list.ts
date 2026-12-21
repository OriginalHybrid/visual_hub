import type { Lesson } from "../../lib/types";

export const plusOneLinkedList: Lesson = {
  question: 369,
  statement:
    "Given a non-negative integer represented as a singly linked list of digits - the most significant digit at the head - add one to the number and return the result as a linked list. Each node holds a single digit, e.g. `1 → 2 → 3` is the number 123.",
  example: {
    input: "head = [1, 2, 3]",
    output: "[1, 2, 4]",
    explanation: "123 + 1 = 124, stored as 1 → 2 → 4. The all-nines case [9, 9] becomes [1, 0, 0].",
  },
  tags: ["Linked List", "Math", "Two Pointers"],
  approaches: [
    {
      id: "digits-to-int",
      name: "Digits to int",
      tagline: "Copy every digit into a list, add one with Python's big integers, then build a brand-new list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = []",
        "node = head",
        "while node:",
        "    digits.append(node.val)",
        "    node = node.next",
        "number = 0",
        "for d in digits:",
        "    number = number * 10 + d",
        "number += 1",
        "rebuild a list from str(number)",
        "return it",
      ],
      code: `def plus_one(head):
    digits = []
    node = head
    while node:
        digits.append(node.val)
        node = node.next
    number = 0
    for d in digits:
        number = number * 10 + d
    number += 1
    dummy = cur = ListNode(0)
    for ch in str(number):
        cur.next = ListNode(int(ch))
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Start the walk at head",
          body:
            "The most literal solution: read the whole list into a plain digit array, let Python do the arithmetic, then build a fresh list from the answer.\n\n`node` starts at the head and `digits` is still empty - nothing has been copied yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "digits", value: "[]" },
                { name: "node.val", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Append 1, move to 2",
          body:
            "Copy the current value into `digits`, then follow `node.next`.\n\nAfter one round `digits = [1]` and `node` points at the 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "array", label: "digits", values: [1] },
          ],
        },
        {
          title: "Append 2, move to 3",
          body:
            "Same round again: `digits = [1, 2]`, and `node` now sits on the last node.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "array", label: "digits", values: [1, 2] },
          ],
        },
        {
          title: "Append 3 - node becomes None",
          body:
            "The last node is copied too, then `node = node.next` becomes `None` and the while loop stops.\n\nAll three digits are captured: `digits = [1, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "node", index: 2, tone: "muted" }],
            },
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Fold 1 and 2 in: 1 × 10 + 2",
          body:
            "Rebuild the number the way you read it: every new digit shifts the old value one decimal place left and adds on.\n\nFirst `1 × 10 = 10`, then `10 + 2 = 12`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "10", result: "10" },
            { kind: "calc", left: "10", op: "+", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "number", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Fold 3 in: 12 × 10 + 3",
          body:
            "One more round: `12 × 10 = 120`, then `120 + 3 = 123`.\n\n`number` is exactly the integer the list represented.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "12", op: "×", right: "10", result: "120" },
            { kind: "calc", left: "120", op: "+", right: "3", result: "123" },
            { kind: "vars", items: [{ name: "number", value: "123", state: "found" }] },
          ],
        },
        {
          title: "Add one: 123 + 1 = 124",
          body:
            "Now the actual plus-one is trivial: `123 + 1 = 124`.\n\nThere is no carry to think about - Python integers have no fixed width, so 999…9 + 1 simply becomes 1000…0.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "calc", left: "123", op: "+", right: "1", result: "124" }],
        },
        {
          title: "Build new nodes 1 → 2 → 4",
          body:
            "Turn `124` into the string `\"124\"` and create one node per character, chained behind a dummy head.\n\n`cur` always points at the node just created, so the next node is attached at `cur.next`.",
          pseudoLine: 10,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Why this is only the easy way",
            text: "It allocates a whole new list and relies on unbounded integers. In C++ or Java the number would overflow, and the interview version expects O(1) extra space.",
          },
          visual: [
            {
              kind: "list",
              label: "result so far",
              nodes: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "vars", items: [{ name: "number", value: "124" }] },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The dummy node is skipped and the real head is returned: `[1, 2, 4]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 4]", sub: "123 + 1 = 124" },
          ],
        },
      ],
    },
    {
      id: "reverse-twice",
      name: "Reverse twice",
      tagline: "Reverse so the ones digit leads, add one with a carry, then reverse back.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "head = reverse(head)        # 1->2->3 becomes 3->2->1",
        "cur, carry = head, 1",
        "while cur and carry:",
        "    total = cur.val + carry",
        "    cur.val = total % 10",
        "    carry = total // 10",
        "    if carry and cur.next is None:",
        "        cur.next = ListNode(0)",
        "    cur = cur.next",
        "return reverse(head)        # back to normal order",
      ],
      code: `def reverse(node):
    prev = None
    while node:
        node.next, prev, node = prev, node, node.next
    return prev

def plus_one(head):
    head = reverse(head)
    cur, carry = head, 1
    while cur and carry:
        total = cur.val + carry
        cur.val = total % 10
        carry = total // 10
        if carry and cur.next is None:
            cur.next = ListNode(0)
        cur = cur.next
    return reverse(head)`,
      steps: [
        {
          title: "Reverse: 1 → 2 → 3 becomes 3 → 2 → 1",
          body:
            "Adding one has to start at the ones digit, but here it lives at the tail. Reverse the list first so the ones digit is at the head.\n\nThe helper walks the list once, flipping every `next` pointer.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "before",
              nodes: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "list",
              label: "after reverse",
              nodes: [3, 2, 1],
              pointers: [{ name: "cur", index: 0 }],
            },
          ],
        },
        {
          title: "cur = 3, carry = 1",
          body:
            "The carry starts at 1 - that is the whole \"plus one\". `cur` points at the ones digit, the only digit we know we must touch.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "1", state: "active" },
                { name: "cur.val", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compute 3 + 1 = 4",
          body:
            "Add the carry to the current digit *before* touching the node: `3 + 1 = 4`.\n\nThis sum decides both the new digit and the next carry.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [3, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Write 4, carry becomes 0",
          body:
            "The digit is `4 % 10 = 4`, and the carry is `4 // 10 = 0`.\n\nA zero carry means no further node can change, so the loop will stop after this.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [4, 2, 1],
              states: { 0: "found" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", label: "digit", left: "4", op: "%", right: "10", result: "4" },
            { kind: "calc", label: "carry", left: "4", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "cur.val", value: "4" },
                { name: "carry", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Reverse back → [1, 2, 4]",
          body:
            "The loop condition `cur and carry` fails because carry is 0. Reverse once more to restore the original order.\n\nEvery node was visited a constant number of times, with no extra list allocated.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [4, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "list",
              label: "answer",
              nodes: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 4]", sub: "123 + 1 = 124" },
          ],
        },
        {
          title: "Now the hard case: 9 → 9",
          body:
            "Second example: `[9, 9]` is 99. Reversed it is still `9 → 9`, `cur` is on the first 9 and `carry = 1`.\n\nCompute the first addition: `9 + 1 = 10`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [9, 9],
              states: { 0: "compare" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
            {
              kind: "vars",
              items: [{ name: "carry", value: "1", state: "active" }],
            },
          ],
        },
        {
          title: "Write 0, carry 1 - no new node yet",
          body:
            "`10 % 10 = 0` is written, and `10 // 10 = 1` stays as carry.\n\n`cur.next` is not `None`, so there is already a node for the carry to flow into - nothing is appended.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [0, 9],
              states: { 0: "visited" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", label: "digit", left: "10", op: "%", right: "10", result: "0" },
            { kind: "calc", label: "carry", left: "10", op: "//", right: "10", result: "1" },
          ],
        },
        {
          title: "Move on: cur = second 9",
          body:
            "`cur = cur.next` lands on the last 9. The carry is still 1, so the loop continues.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [0, 9],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "1" },
                { name: "cur.val", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Compute 9 + 1 = 10 again",
          body:
            "The same addition on the last node: `9 + 1 = 10`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [0, 9],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "carry 1 and no next node → append",
          body:
            "Write `0`, keep `carry = 1` - and this time `cur.next` **is** `None`, so a fresh `0` node is appended to hold the overflow.\n\nThe list is now `0 → 0 → 0` with the carry waiting in the new node.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "0" },
                { name: "carry", value: "1" },
                { name: "appended", value: "ListNode(0)" },
              ],
            },
          ],
        },
        {
          title: "Final carry: 0 + 1 = 1",
          body:
            "The new node holds 0, so `0 + 1 = 1`; the digit becomes 1 and the carry becomes 0. The loop is finished.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "list",
              label: "rev",
              nodes: [0, 0, 1],
              states: { 2: "found" },
              pointers: [{ name: "cur", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Reverse back → [1, 0, 0]",
          body:
            "`0 → 0 → 1` reversed is `1 → 0 → 0`: the extra leading digit appears exactly when every digit was a 9.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "answer",
              nodes: [1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 0, 0]", sub: "99 + 1 = 100" },
          ],
        },
      ],
    },
    {
      id: "rightmost-non-nine",
      name: "Rightmost non-9",
      tagline: "One pass: remember the last node that is not a 9, then either bump the tail or bump it and zero the rest.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dummy = ListNode(0); dummy.next = head",
        "left, right = dummy, head",
        "while right.next:",
        "    if right.val != 9:",
        "        left = right",
        "    right = right.next",
        "if right.val != 9:",
        "    right.val += 1",
        "else:",
        "    left.val += 1",
        "    node = left.next",
        "    while node:",
        "        node.val = 0",
        "        node = node.next",
        "return dummy if dummy.val else dummy.next",
      ],
      code: `def plus_one(head):
    dummy = ListNode(0)
    dummy.next = head
    left, right = dummy, head
    while right.next:
        if right.val != 9:
            left = right
        right = right.next
    if right.val != 9:
        right.val += 1
    else:
        left.val += 1
        node = left.next
        while node:
            node.val = 0
            node = node.next
    return dummy if dummy.val else dummy.next`,
      steps: [
        {
          title: "Sentinel in front of the head",
          body:
            "The trick: the rightmost digit that is **not** a 9 is the only digit that can change in a useful way - everything after it becomes 0.\n\nA dummy node with value 0 sits before the head, so the all-nines case has a non-9 to bump too. `left` starts at the dummy, `right` at the head.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "dummy (index 0) + head",
              nodes: [0, 1, 2, 3],
              states: { 0: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Compare right 1 with 9",
          body:
            "The scan keeps `left` on the last non-9 seen so far. First comparison: is `1` a 9?",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 3],
              states: { 0: "muted", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "≠", right: "9", result: "true" },
          ],
        },
        {
          title: "Not a 9 → left follows, right moves",
          body:
            "Because 1 is not a 9, `left` becomes this node. Then `right` advances regardless of the comparison.\n\nNow `left` is on 1 and `right` on 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 3],
              states: { 0: "muted", 1: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "2 is not 9 → left = 2, right = 3",
          body:
            "Next comparison: `2 ≠ 9` is true, so `left` moves to this node. Then `right` advances to the last node.\n\nNow `right.next` is `None`, so the scan stops. `left` is the last non-9 node, exactly what we need.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 3],
              states: { 0: "muted", 1: "visited", 2: "visited" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "≠", right: "9", result: "true" },
            { kind: "vars", items: [{ name: "right.next", value: "None" }] },
          ],
        },
        {
          title: "Compare the last digit 3 with 9",
          body:
            "The tail decides the branch: if it is not a 9 we only bump it; if it is a 9 the carry chain starts at `left`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 3],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "≠", right: "9", result: "true" },
          ],
        },
        {
          title: "Add one to the tail: 3 + 1 = 4",
          body:
            "Since 3 is not a 9 there is no carry beyond it: compute `3 + 1 = 4`, then store it in the tail node.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 4],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Return dummy.next → [1, 2, 4]",
          body:
            "`dummy.val` is still 0, so we return `dummy.next` - the real head: `[1, 2, 4]`.\n\nOnly one pass, no reversal, no new list.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 1, 2, 4],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 4]", sub: "dummy.val = 0 → return dummy.next" },
          ],
        },
        {
          title: "All nines: 9 → 9",
          body:
            "Second example. `dummy → 9 → 9`: compare the first 9 with 9 - equal, so `left` stays on the dummy. `right` moves on, then the loop ends at the last 9.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [0, 9, 9],
              states: { 0: "muted", 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "9", op: "≠", right: "9", result: "false" },
          ],
        },
        {
          title: "Last digit is 9 → bump left: 0 + 1",
          body:
            "The tail **is** a 9, so we take the else branch: increment the node before the run of nines. That node is the dummy: `0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [1, 9, 9],
              states: { 0: "found", 1: "muted", 2: "muted" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "carry", value: "absorbed by the nines" }] },
          ],
        },
        {
          title: "Zero every node after left",
          body:
            "`node = left.next` walks the remaining nodes and sets each value to 0 - the carry was already absorbed by the +1.\n\n`9 → 9` becomes `0 → 0`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "dummy + head",
              nodes: [1, 0, 0],
              states: { 0: "found", 1: "visited", 2: "visited" },
              pointers: [{ name: "node", index: 2, tone: "muted" }],
            },
            { kind: "calc", left: "9", op: "→", right: "0", result: "9 → 0" },
          ],
        },
        {
          title: "Return dummy → [1, 0, 0]",
          body:
            "This time `dummy.val` is 1, so the dummy itself is the new head and we return it: `[1, 0, 0]`.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "answer",
              nodes: [1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 0, 0]", sub: "99 + 1 = 100" },
          ],
        },
      ],
    },
  ],
};
