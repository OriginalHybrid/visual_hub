import type { Lesson } from "../../lib/types";

export const convertBinaryNumberInLinkedList: Lesson = {
  question: 1290,
  statement:
    "Given `head`, the head of a singly linked list whose nodes hold the bits of a binary number (most significant bit first), return the decimal value of that number.",
  example: {
    input: "head = [1, 0, 1]",
    output: "5",
    explanation: "The bits read 1 → 0 → 1, i.e. binary `101` = 1·4 + 0·2 + 1·1 = 5.",
  },
  tags: ["Linked List", "Math", "Bit Manipulation"],
  approaches: [
    {
      id: "string-parse",
      name: "String + int()",
      tagline: "Copy the bits into a string, then let Python parse it as base 2.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'bits = ""',
        "while head:",
        "    bits += str(head.val)",
        "    head = head.next",
        "return int(bits, 2)",
      ],
      code: `def get_decimal_value(head):
    bits = ""
    while head:
        bits += str(head.val)
        head = head.next
    return int(bits, 2)`,
      steps: [
        {
          title: "Empty string, head at the first node",
          body:
            "The list `1 → 0 → 1` is a binary number written most significant bit first. The most literal plan: copy the bits into a string in that order, then let Python parse it as base 2.\n\n`bits` starts empty and `head` points at the first node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "bits", value: '""' }] },
          ],
        },
        {
          title: "Read the first bit: 1",
          body:
            "`str(head.val)` turns the node value into text and `+=` appends it: `bits = “1”`.\n\nOne node is consumed per iteration of the loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "bits", value: "1" }] },
          ],
        },
        {
          title: "Second bit: 0 → “10”",
          body:
            "The pointer has moved to the second node, whose value is 0. Appending it gives `bits = “10”` - the binary prefix for 2.\n\nEach new bit doubles the weight of everything read before it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "vars", items: [{ name: "bits", value: "10" }] },
          ],
        },
        {
          title: "Third bit: 1 → “101”",
          body:
            "Append the last node's value: `bits = “101”`. The string now mirrors the linked list exactly, bit for bit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "vars", items: [{ name: "bits", value: "101" }] },
          ],
        },
        {
          title: "head is None → leave the loop",
          body:
            "`head = head.next` past the tail is `None`, so the `while head` test is false and the loop ends with `bits = “101”`.\n\nThe list is fully consumed - nothing left to read.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "bits", value: "101" }] },
          ],
        },
        {
          title: "Parse “101” as base 2",
          body:
            "`int(bits, 2)` reads the string as binary: the leftmost digit is worth 2² = 4, then 2, then 1. So `1·4 + 0·2 + 1·1 = 5`.\n\nCorrect and short - but we built a whole second copy of the bits just to parse it.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "int(x, base) is a shortcut",
            text: "It is real Python, but an interview wants the conversion itself. The next approach computes the weights by hand.",
          },
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              left: "1×4 + 0×2 + 1×1",
              op: "=",
              right: "4 + 0 + 1",
              result: "5",
            },
            { kind: "answer", label: "return", value: "5", sub: "binary 101 → decimal" },
          ],
        },
      ],
    },
    {
      id: "positional-weights",
      name: "Positional weights",
      tagline: "Count the nodes once, then add bit × 2^position on a second pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n, node = 0, head",
        "while node:",
        "    n += 1",
        "    node = node.next",
        "value, node = 0, head",
        "for i in range(n - 1, -1, -1):",
        "    value += node.val * 2 ** i",
        "    node = node.next",
        "return value",
      ],
      code: `def get_decimal_value(head):
    n, node = 0, head
    while node:
        n += 1
        node = node.next
    value, node = 0, head
    for i in range(n - 1, -1, -1):
        value += node.val * 2 ** i
        node = node.next
    return value`,
      steps: [
        {
          title: "First pass: n = 0, node = head",
          body:
            "To weigh each bit we need its position counted from the right - and we only know that after knowing the length. So pass one just counts nodes.\n\n`n` starts at 0 and `node` walks the list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "0" }] },
          ],
        },
        {
          title: "Walk to the tail → n = 3",
          body:
            "Three nodes, so the leftmost bit has weight `2²` and the rightmost `2⁰`. The values were ignored in this pass - only the count matters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Rewind: node = head, i = n − 1 = 2",
          body:
            "The second pass starts over from the head. `i` is the exponent for the current bit: it begins at `n − 1` and drops by one per node.\n\n`value` starts at 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "i", value: "2" },
                { name: "value", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 1 × 2² = 4",
          body:
            "The first node holds 1 and its weight is `2² = 4`, so add 4: `value = 0 + 4 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "2²", result: "4" },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "value", value: "4" }] },
          ],
        },
        {
          title: "i = 1: 0 × 2¹ = 0",
          body:
            "The middle bit is 0, so its contribution is 0 no matter the weight. `value` stays 4.\n\nThe pointer is on the middle node and `i` dropped to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "calc", left: "0", op: "×", right: "2¹", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "value", value: "4 + 0 = 4" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 × 2⁰ = 1 → 5",
          body:
            "The last bit is 1 with weight `2⁰ = 1`. `value = 4 + 0 + 1 = 5` - the same number the string approach parsed, without building the string.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "calc", left: "1", op: "×", right: "2⁰", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "value", value: "4 + 0 + 1 = 5" },
              ],
            },
          ],
        },
        {
          title: "Return value",
          body:
            "`value = 5`. Two passes, but no extra memory beyond a few integers.\n\nCan we do it in one pass, without knowing the length in advance? That is the next approach.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "horner",
      name: "Horner's rule (one pass)",
      tagline: "Build the number as value = value*2 + bit - one left shift plus an add per node.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "value = 0",
        "while head:",
        "    value = value * 2 + head.val",
        "    head = head.next",
        "return value",
      ],
      code: `def get_decimal_value(head):
    value = 0
    while head:
        value = value * 2 + head.val
        head = head.next
    return value`,
      steps: [
        {
          title: "value = 0, head at the first node",
          body:
            "A binary number grows by one digit with `value * 2 + bit`: multiplying by 2 shifts everything one place left, and adding the bit fills the empty slot.\n\nSo we can build the decimal value while walking the list once - no length needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "vars", items: [{ name: "value", value: "0" }] },
          ],
        },
        {
          title: "Bit 1: 0 × 2 + 1 = 1",
          body:
            "Start from 0: `0 × 2 + 1 = 1`. After one bit the number is 1.\n\nThink of `× 2` as “make room on the right” and `+ bit` as “fill it”.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "calc", left: "0 × 2", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "value", value: "1" }] },
          ],
        },
        {
          title: "Bit 0: 1 × 2 + 0 = 2",
          body:
            "`1 × 2 = 2` shifts the previous 1 one place left (`1` → `10`), and `+ 0` leaves it at 2.\n\nThe middle node is consumed; the pointer moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "calc", left: "1 × 2", op: "+", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "value", value: "2" }] },
          ],
        },
        {
          title: "Bit 1: 2 × 2 + 1 = 5",
          body:
            "`2 × 2 = 4` (`10` → `100`), then `+ 1` gives 5 (`101`). Exactly the binary digits we consumed, in decimal.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "calc", left: "2 × 2", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "value", value: "5" }] },
          ],
        },
        {
          title: "head is None → leave the loop",
          body:
            "The pointer has advanced past the tail, so `while head` fails. `value` already holds the whole number.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "value", value: "5" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "One pass, O(1) extra space, and no parsing shortcut - this is the expected interview solution.\n\nEvery node was visited exactly once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 0, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "binary 101 → 5 · O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
