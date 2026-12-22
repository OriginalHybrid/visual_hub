import type { Lesson } from "../../lib/types";

export const addTwoPolynomials: Lesson = {
  question: 1634,
  statement:
    "Given the heads of two polynomial linked lists `poly1` and `poly2` - each node holding a `coefficient` and a `power`, in descending order of power - return the head of a linked list representing their sum, also in descending order of power, with zero coefficients removed. In the examples each node is written `[coefficient, power]`.",
  example: {
    input: "poly1 = [[2,2],[4,1],[3,0]], poly2 = [[3,2],[-4,1],[-1,0]]",
    output: "[[5,2],[2,0]]",
    explanation:
      "(2x² + 4x + 3) + (3x² − 4x − 1) = 5x² + 0x + 2, and the zero x term is dropped: [[5,2],[2,0]].",
  },
  tags: ["Linked List", "Math", "Two Pointers"],
  approaches: [
    {
      id: "power-map",
      name: "Power → coefficient map",
      tagline: "Collect both polynomials into a dict keyed by power, add like terms, then rebuild.",
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
      pseudocode: [
        "coef = {}                # power -> coefficient",
        "for node in (poly1, poly2):",
        "    while node:",
        "        coef[node.power] += node.coefficient",
        "        node = node.next",
        "for power in sorted(coef, reverse=True):",
        "    if coef[power] != 0:",
        "        append PolyNode(coef[power], power)",
        "return dummy.next",
      ],
      code: `def add_poly(poly1, poly2):
    coef = {}
    for node in (poly1, poly2):
        while node:
            coef[node.power] = coef.get(node.power, 0) + node.coefficient
            node = node.next
    dummy = PolyNode()
    curr = dummy
    for power in sorted(coef, reverse=True):
        if coef[power]:
            curr.next = PolyNode(coef[power], power)
            curr = curr.next
    return dummy.next`,
      steps: [
        {
          title: "Two polynomials, one empty map",
          body:
            "This approach ignores the linked structure and the ordering. Every node is just a `(power, coefficient)` pair, so pour both lists into a dictionary keyed by power and worry about order later.\n\n`coef` starts empty; both heads sit at their first node.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              pointers: [{ name: "poly1", index: 0 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              pointers: [{ name: "poly2", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "coef · power → coefficient", entries: [], emptyHint: "empty - no powers yet" },
          ],
        },
        {
          title: "2x² → coef[x²] = 2",
          body:
            "Read the head of `poly1`. Power 2 has no bucket yet, so it starts at 0 and receives the coefficient: 0 + 2 = 2.\n\nOne row appears in the map.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "active" },
              pointers: [{ name: "poly1", index: 0 }],
            },
            { kind: "hash", label: "coef · power → coefficient", entries: [{ key: "x²", value: "2", state: "new" }] },
            { kind: "calc", label: "coef[x²]", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "4x → coef[x¹] = 4",
          body:
            "Next node: power 1, coefficient 4. A fresh bucket, so it simply becomes 4: 0 + 4 = 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly1", index: 1 }],
            },
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "2" },
                { key: "x¹", value: "4", state: "new" },
              ],
            },
            { kind: "calc", label: "coef[x¹]", left: "0", op: "+", right: "4", result: "4" },
          ],
        },
        {
          title: "3 → coef[x⁰] = 3",
          body:
            "The constant term 3 lands in the power-0 bucket: 0 + 3 = 3.\n\n`poly1` is exhausted - its pointer has walked off the end of the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly1", index: 2 }],
            },
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "2" },
                { key: "x¹", value: "4" },
                { key: "x⁰", value: "3", state: "new" },
              ],
            },
            { kind: "calc", label: "coef[x⁰]", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "Switch to poly2: 2 + 3",
          body:
            "Now walk `poly2`. Its head is 3x² - power 2 already has a bucket, so the coefficients add: 2 + 3 = 5.\n\nThis is the whole reason for a power-keyed map: like terms always meet in the same bucket.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "active" },
              pointers: [{ name: "poly2", index: 0 }],
            },
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5", state: "active" },
                { key: "x¹", value: "4" },
                { key: "x⁰", value: "3" },
              ],
            },
            { kind: "calc", label: "coef[x²]", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "−4x cancels 4x",
          body:
            "Power 1 already holds 4 and the incoming coefficient is −4: 4 + (−4) = 0.\n\nThe bucket is not deleted - it stays at 0 and the rebuild will skip it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly2", index: 1 }],
            },
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5" },
                { key: "x¹", value: "0", state: "active" },
                { key: "x⁰", value: "3" },
              ],
            },
            { kind: "calc", label: "coef[x¹]", left: "4", op: "+", right: "−4", result: "0" },
          ],
        },
        {
          title: "−1 trims the constant: 3 − 1",
          body:
            "Last node: 3 + (−1) = 2. Both lists are now fully absorbed into the map.\n\nPowers 2, 1 and 0 hold 5, 0 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly2", index: 2 }],
            },
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5" },
                { key: "x¹", value: "0" },
                { key: "x⁰", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "coef[x⁰]", left: "3", op: "+", right: "−1", result: "2" },
          ],
        },
        {
          title: "Rebuild: highest power first",
          body:
            "`sorted(coef, reverse=True)` yields 2, 1, 0. The first power is 2 with coefficient 5, which is non-zero, so a node `5x²` is appended after the dummy head.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why rebuild from a dummy",
            text: "Appending behind a dummy node means the head case needs no special branch - dummy.next is the answer when the loop ends.",
          },
          visual: [
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5", state: "found" },
                { key: "x¹", value: "0", state: "muted" },
                { key: "x⁰", value: "2", state: "muted" },
              ],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              states: { 0: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
          ],
        },
        {
          title: "Power 1 is 0 → skip",
          body:
            "Next power is 1 with coefficient 0. The check `if coef[power]` fails, so nothing is appended and `curr` stays where it is.\n\nLeetCode requires the output to contain no zero-coefficient node - this skip is what enforces that.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5", state: "found" },
                { key: "x¹", value: "0", state: "muted" },
                { key: "x⁰", value: "2", state: "active" },
              ],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              pointers: [{ name: "curr", index: 0 }],
            },
          ],
        },
        {
          title: "Power 0 is 2 → append",
          body:
            "Last power: 0 with coefficient 2. Non-zero, so `2` is linked after `5x²` and `curr` moves onto it.\n\nThe rebuilt list is `5x² → 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "coef · power → coefficient",
              entries: [
                { key: "x²", value: "5", state: "found" },
                { key: "x¹", value: "0", state: "muted" },
                { key: "x⁰", value: "2", state: "found" },
              ],
            },
            {
              kind: "list",
              label: "result",
              nodes: ["5x²", "2"],
              pointers: [{ name: "curr", index: 1 }],
            },
          ],
        },
        {
          title: "Return the rebuilt list",
          body:
            "`dummy.next` is the head of the new polynomial: `[[5,2],[2,0]]`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "list", label: "result", nodes: ["5x²", "2"] },
            { kind: "answer", label: "return", value: "[[5,2],[2,0]]", sub: "5x² + 2" },
          ],
        },
      ],
    },
    {
      id: "merge-new-list",
      name: "Merge by power",
      tagline: "Both lists are already sorted by power - walk them together and copy the larger power each time.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "dummy = PolyNode(); curr = dummy",
        "while poly1 and poly2:",
        "    if poly1.power > poly2.power:",
        "        coef, power = poly1.coefficient, poly1.power; poly1 = poly1.next",
        "    elif poly2.power > poly1.power:",
        "        coef, power = poly2.coefficient, poly2.power; poly2 = poly2.next",
        "    else:",
        "        coef, power = poly1.coefficient + poly2.coefficient, poly1.power",
        "        poly1, poly2 = poly1.next, poly2.next",
        "    if coef:",
        "        curr.next = PolyNode(coef, power); curr = curr.next",
        "curr.next = poly1 or poly2",
        "return dummy.next",
      ],
      code: `def add_poly(poly1, poly2):
    dummy = PolyNode()
    curr = dummy
    while poly1 and poly2:
        if poly1.power > poly2.power:
            coef, power, poly1 = poly1.coefficient, poly1.power, poly1.next
        elif poly2.power > poly1.power:
            coef, power, poly2 = poly2.coefficient, poly2.power, poly2.next
        else:
            coef, power = poly1.coefficient + poly2.coefficient, poly1.power
            poly1, poly2 = poly1.next, poly2.next
        if coef:
            curr.next = PolyNode(coef, power)
            curr = curr.next
    curr.next = poly1 or poly2
    return dummy.next`,
      steps: [
        {
          title: "Dummy head, one output pointer",
          body:
            "No dictionary this time. Because both lists are sorted by descending power, we can merge them like two sorted streams, exactly as in merge-sorted-lists.\n\n`dummy` is a sentinel; `curr` is the tail of what we have built so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              pointers: [{ name: "poly1", index: 0 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              pointers: [{ name: "poly2", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "dummy" },
                { name: "result", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Heads tie at power 2: 2 + 3",
          body:
            "Compare the powers at the two heads: 2 and 2. Neither `poly1.power > poly2.power` nor `poly2.power > poly1.power` holds, so the tie branch runs and adds the coefficients: 2 + 3 = 5.\n\nIf the powers differed, the larger one would be copied alone and only that pointer would advance - same skeleton, different branch.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "compare" },
              pointers: [{ name: "poly1", index: 0 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "compare" },
              pointers: [{ name: "poly2", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "tie at power 2", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Append 5x²",
          body:
            "`coef = 5` is non-zero, so a fresh node `5x²` is linked after `curr` and `curr` moves onto it. Both inputs advance to their next node.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              states: { 0: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly1", index: 1 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly2", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Tie again: 4 + (−4)",
          body:
            "Powers are 1 and 1 → tie again. Add the coefficients: 4 + (−4) = 0.\n\nA zero sum means this node should not exist in the answer.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "poly1", index: 1 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "poly2", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "tie at power 1", left: "4", op: "+", right: "−4", result: "0" },
          ],
        },
        {
          title: "Zero → append nothing",
          body:
            "`if coef:` is false, so no node is created and `curr` stays on `5x²`. Both inputs still advance past the cancelled terms.\n\nThis guard is what keeps zero-coefficient nodes out of the result.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Don't append the zero",
            text: "Appending a 0x node would make the list structurally valid but wrong - LeetCode compares the polynomial, not just the nodes, and a zero term must not appear.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly1", index: 2 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly2", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Tie at 0: 3 + (−1) = 2",
          body:
            "Last pair of nodes, both with power 0: 3 + (−1) = 2. Non-zero, so this one will be appended.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "poly1", index: 2 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "poly2", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "tie at power 0", left: "3", op: "+", right: "−1", result: "2" },
          ],
        },
        {
          title: "Append 2",
          body:
            "A node `2` is linked after `5x²` and `curr` moves onto it. Both input pointers advance to `None`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²", "2"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Attach the remainder: nothing",
          body:
            "The loop ends when either list is exhausted. Whatever is left of the other list already has the right order, so it is attached in one link: here both are `None`.\n\n`curr.next = poly1 or poly2` → `None`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²", "2"],
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "poly1", value: "None", state: "muted" },
                { name: "poly2", value: "None", state: "muted" },
                { name: "curr.next", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "Drop the sentinel and return the merged head: `[[5,2],[2,0]]`.\n\nEvery node was visited once, so the merge is linear - but every node was also copied, which is the space we pay for next.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "list", label: "result", nodes: ["5x²", "2"] },
            { kind: "answer", label: "return", value: "[[5,2],[2,0]]", sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
    {
      id: "merge-in-place",
      name: "Merge in place",
      tagline: "Same merge, but relink the existing nodes instead of copying them - O(1) extra space.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "dummy = PolyNode(); curr = dummy",
        "while poly1 and poly2:",
        "    if poly1.power > poly2.power:",
        "        curr.next = poly1; curr = poly1; poly1 = poly1.next",
        "    elif poly2.power > poly1.power:",
        "        curr.next = poly2; curr = poly2; poly2 = poly2.next",
        "    else:",
        "        total = poly1.coefficient + poly2.coefficient",
        "        if total:",
        "            curr.next = PolyNode(total, poly1.power); curr = curr.next",
        "        poly1, poly2 = poly1.next, poly2.next",
        "curr.next = poly1 or poly2",
        "return dummy.next",
      ],
      code: `def add_poly(poly1, poly2):
    dummy = PolyNode()
    curr = dummy
    while poly1 and poly2:
        if poly1.power > poly2.power:
            curr.next = poly1
            curr = curr.next
            poly1 = poly1.next
        elif poly2.power > poly1.power:
            curr.next = poly2
            curr = curr.next
            poly2 = poly2.next
        else:
            total = poly1.coefficient + poly2.coefficient
            if total:
                curr.next = PolyNode(total, poly1.power)
                curr = curr.next
            poly1, poly2 = poly1.next, poly2.next
    curr.next = poly1 or poly2
    return dummy.next`,
      steps: [
        {
          title: "Merge into the existing nodes",
          body:
            "The reference solution skips the copying. When one list has the strictly larger power, its node is simply relinked onto the result - no new `PolyNode` is allocated.\n\nOnly a tie with a non-zero sum needs a fresh node, because two nodes must collapse into one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              pointers: [{ name: "poly1", index: 0 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              pointers: [{ name: "poly2", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "dummy" }] },
          ],
        },
        {
          title: "Tie at 2 → total = 5",
          body:
            "Powers are equal (2 and 2), so the else branch runs first: compute the coefficient sum, 2 + 3 = 5, before touching any pointers.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "compare" },
              pointers: [{ name: "poly1", index: 0 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "compare" },
              pointers: [{ name: "poly2", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Link a new node: 5x²",
          body:
            "5 is non-zero, so one new node `5x²` is created and linked - the only allocation in this merge. `curr` moves onto it and both inputs step forward.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              states: { 0: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly1", index: 1 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "poly2", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Tie at 1 → total = 0",
          body:
            "Powers 1 and 1 again: 4 + (−4) = 0. The sum is zero, so this term disappears from the polynomial entirely.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "poly1", index: 1 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "poly2", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "4", op: "+", right: "−4", result: "0" },
          ],
        },
        {
          title: "total = 0 → link nothing",
          body:
            "`if total:` is false, so no node is linked and `curr` stays on `5x²`. Both inputs advance - the two cancelled nodes are simply dropped from the chain.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "curr only moves when something was linked",
            text: "This is why the code advances curr inside each branch: on a zero tie there is nothing to move onto.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²"],
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly1", index: 2 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "poly2", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Tie at 0 → total = 2",
          body:
            "Final pair: 3 + (−1) = 2. A non-zero sum, so one more node is created.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "poly1", index: 2 }],
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "poly2", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "−1", result: "2" },
          ],
        },
        {
          title: "Link 2",
          body:
            "`2` is linked after `5x²`, `curr` moves onto it, and both input pointers become `None` - the while loop is done.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²", "2"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "list",
              label: "poly1",
              nodes: ["2x²", "4x", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "list",
              label: "poly2",
              nodes: ["3x²", "−4x", "−1"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Attach the remainder: nothing",
          body:
            "One list may still have nodes left when the other runs out; since powers are sorted, the whole rest can be linked in one step. Here both are `None`.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: ["5x²", "2"],
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "poly1", value: "None", state: "muted" },
                { name: "poly2", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return dummy.next",
          body:
            "The answer is `[[5,2],[2,0]]`. Every node was visited once and nothing was copied (except the one collapsed tie node), so this is O(m + n) time with O(1) extra space.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "list", label: "result", nodes: ["5x²", "2"] },
            { kind: "answer", label: "return", value: "[[5,2],[2,0]]", sub: "O(m + n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
