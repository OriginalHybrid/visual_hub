import type { Lesson } from "../../lib/types";

export const addTwoNumbers: Lesson = {
  question: 2,
  statement:
    "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in **reverse order** (the ones digit is first) and each node holds a single digit. Add the two numbers and return the sum as a linked list.",
  example: {
    input: "l1 = [2, 4, 3], l2 = [5, 6, 4]",
    output: "[7, 0, 8]",
    explanation: "342 + 465 = 807, and 807 reversed is 7 → 0 → 8.",
  },
  tags: ["Linked List", "Math", "Recursion"],
  approaches: [
    {
      id: "to-int",
      name: "Convert to int",
      tagline: "Read both lists as ordinary integers, add them, then rebuild a list from the digits.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "a = digits of l1 as an integer",
        "b = digits of l2 as an integer",
        "total = a + b",
        "rebuild a list from total's digits (reversed)",
        "return it",
      ],
      code: `def add_two_numbers(l1, l2):
    a, place = 0, 1
    while l1:
        a += l1.val * place
        place *= 10
        l1 = l1.next
    b, place = 0, 1
    while l2:
        b += l2.val * place
        place *= 10
        l2 = l2.next
    total = a + b
    dummy = cur = ListNode(0)
    for digit in str(total)[::-1]:
        cur.next = ListNode(int(digit))
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Read l1 as a number: 342",
          body:
            "Because the digits come ones-first, each node is multiplied by an increasing power of ten: `2·1 + 4·10 + 3·100 = 342`.\n\nWe just walk the list once with `place = 1, 10, 100…`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "l1", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "342", state: "found" },
                { name: "place", value: "1000" },
              ],
            },
          ],
        },
        {
          title: "Read l2 as a number: 465",
          body: "Same walk on the second list: `5·1 + 6·10 + 4·100 = 465`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "l2", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "342" },
                { name: "b", value: "465", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Add the two integers",
          body: "Now it is plain arithmetic: `342 + 465 = 807`. Python integers have no size limit, which is why this shortcut works so easily here.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "342",
              op: "+",
              right: "465",
              result: "807",
              verdict: "match",
              verdictText: "the sum we must encode as a list",
            },
          ],
        },
        {
          title: "Rebuild the digits: 7 → 0 → 8",
          body:
            "Turn `807` into a string, reverse it (`\"708\"`), and make one node per digit. Returning `dummy.next` skips the fake head.",
          pseudoLine: 4,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "Why LeetCode still wants the manual way",
            text: "In C++ or Java the number can overflow a 64-bit integer. The digit-by-digit approaches never overflow - that is what the problem is really testing.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [7, 0, 8],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 0, 8]", sub: "342 + 465 = 807" },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursion + carry",
      tagline: "One frame per digit. Each call computes a digit, then asks the next call for the rest of the list.",
      time: "O(max(n, m))",
      space: "O(max(n, m))",
      pseudocode: [
        "def add(l1, l2, carry):",
        "    if both empty and carry == 0:",
        "        return None",
        "    total = carry + value(l1) + value(l2)",
        "    node = Node(total % 10)",
        "    node.next = add(next(l1), next(l2), total // 10)",
        "    return node",
      ],
      code: `def add_two_numbers(l1, l2):
    return add(l1, l2, 0)

def add(l1, l2, carry):
    if not l1 and not l2 and carry == 0:
        return None
    total = carry
    if l1:
        total += l1.val
        l1 = l1.next
    if l2:
        total += l2.val
        l2 = l2.next
    node = ListNode(total % 10)
    node.next = add(l1, l2, total // 10)
    return node`,
      steps: [
        {
          title: "Call add(2→4→3, 5→6→4, carry=0)",
          body:
            "The recursive idea: solve one digit, then let a smaller call solve the rest. Each call is a **frame** on the call stack - watch the frames grow downward.\n\nFirst frame: `total = 0 + 2 + 5 = 7`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "add", args: "l1=2→4→3 · l2=5→6→4 · carry=0", state: "active" }] },
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "l1", index: 0 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "active" },
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7", verdictText: "digit 7 · carry 0" },
          ],
        },
        {
          title: "Digit 7 is fixed, ask the next frame",
          body:
            "`total = 7` → digit `7 % 10 = 7`, new carry `7 // 10 = 0`. We create node 7, but its `next` is unknown, so the frame **pauses** and calls `add(4→3, 6→4, 0)`.\n\nThe parent frame stays on the stack, waiting.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "add", args: "4→3 · 6→4 · carry=0", state: "active" },
                { name: "add", args: "2→4→3 · 5→6→4 · carry=0", state: "waiting" },
              ],
            },
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            {
              kind: "list",
              label: "result being built",
              nodes: [7],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "Next digit: 4 + 6 = 10",
          body:
            "`total = 10` → digit `0`, carry `1`. Node 0 is created and the frame calls `add(3, 4, 1)`.\n\nThis is the interesting case: a digit overflows and the carry must travel into the next call.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "add", args: "3 · 4 · carry=1", state: "active" },
                { name: "add", args: "4→3 · 6→4 · carry=0", state: "waiting" },
                { name: "add", args: "2→4→3 · 5→6→4 · carry=0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "4 + 6",
              op: "+",
              right: "0",
              result: "10",
              verdict: "too-big",
              verdictText: "digit 0, carry 1",
            },
            {
              kind: "list",
              label: "result being built",
              nodes: [7, 0],
              states: { 0: "visited", 1: "visited" },
            },
          ],
        },
        {
          title: "Last digit: 3 + 4 + 1 = 8",
          body: "`total = 8` → digit `8`, carry `0`. Both lists are now empty, so the next call is `add(None, None, 0)` - the base case, which returns `None`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "add", args: "None · None · carry=0", state: "returning" },
                { name: "add", args: "3 · 4 · carry=1", state: "active" },
                { name: "add", args: "4→3 · 6→4 · carry=0", state: "waiting" },
                { name: "add", args: "2→4→3 · 5→6→4 · carry=0", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "3 + 4",
              op: "+",
              right: "1",
              result: "8",
              verdictText: "digit 8, carry 0",
            },
            {
              kind: "list",
              label: "result being built",
              nodes: [7, 0, 8],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "Unwind: each frame returns its node",
          body:
            "The base case returns `None`. Then each waiting frame attaches its node and returns upward: `8 → None`, `0 → 8`, `7 → 0`.\n\nThe final answer is `7 → 0 → 8`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "add", args: "returns 7", state: "done" },
                { name: "add", args: "returns 0", state: "done" },
                { name: "add", args: "returns 8", state: "done" },
              ],
            },
            {
              kind: "list",
              label: "result",
              nodes: [7, 0, 8],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 0, 8]", sub: "recursion depth = number of digits" },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative + carry",
      tagline: "One loop, a dummy head and a carry. The approach LeetCode expects - no overflow, no stack.",
      time: "O(max(n, m))",
      space: "O(1) extra",
      pseudocode: [
        "dummy = Node(0), cur = dummy, carry = 0",
        "while l1 or l2 or carry:",
        "    total = carry",
        "    if l1: total += l1.val; l1 = l1.next",
        "    if l2: total += l2.val; l2 = l2.next",
        "    carry, digit = divmod(total, 10)",
        "    cur.next = Node(digit); cur = cur.next",
        "return dummy.next",
      ],
      code: `def add_two_numbers(l1, l2):
    dummy = ListNode(0)
    cur, carry = dummy, 0
    while l1 or l2 or carry:
        total = carry
        if l1:
            total += l1.val
            l1 = l1.next
        if l2:
            total += l2.val
            l2 = l2.next
        carry, digit = divmod(total, 10)
        cur.next = ListNode(digit)
        cur = cur.next
    return dummy.next`,
      steps: [
        {
          title: "Set up: dummy head + carry",
          body:
            "`dummy` is a fake node in front of the result - it removes every “is this the first node?” special case. `cur` always points at the **last** node we built.\n\n`carry` holds overflow from the previous digit; it starts at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              pointers: [{ name: "l1", index: 0 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "list", label: "result", nodes: [0], states: { 0: "visited" }, pointers: [{ name: "cur", index: 0 }] },
            { kind: "vars", items: [{ name: "carry", value: "0" }] },
          ],
        },
        {
          title: "Digit 1: 2 + 5 + 0 = 7",
          body:
            "`total` starts as the carry, then takes one digit from each list (skipping lists that are empty).\n\n`divmod(7, 10)` gives `carry = 0` and `digit = 7`. Append node 7 and advance all three pointers.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            {
              kind: "list",
              label: "result",
              nodes: [7],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", left: "2 + 5", op: "+", right: "0", result: "7", verdictText: "digit 7 · carry 0" },
          ],
        },
        {
          title: "Digit 2: 4 + 6 + 0 = 10",
          body:
            "`10` does not fit in one digit: `divmod(10, 10)` → `carry = 1`, `digit = 0`. We store **0** now and remember the **1** for the next round.\n\nThis is exactly the carry you use when adding by hand.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "l1", index: 2 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "l2", index: 2 }],
            },
            {
              kind: "list",
              label: "result",
              nodes: [7, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "calc",
              left: "4 + 6",
              op: "+",
              right: "0",
              result: "10",
              verdict: "too-big",
              verdictText: "digit 0 · carry 1",
            },
          ],
        },
        {
          title: "Digit 3: 3 + 4 + carry 1 = 8",
          body: "The carry is added first this time: `total = 1 + 3 + 4 = 8`. `carry` becomes 0 again and node 8 is appended.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [2, 4, 3],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "list",
              label: "result",
              nodes: [7, 0, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "calc",
              left: "3 + 4",
              op: "+",
              right: "1",
              result: "8",
              verdictText: "digit 8 · carry 0",
            },
          ],
        },
        {
          title: "Stop: both lists empty and carry 0",
          body:
            "The loop condition is `l1 or l2 or carry`. All three are now empty/zero, so the loop ends and `dummy.next` is returned.\n\nIf there had been a final carry (like 500 + 500 = 1000), the loop would run one more time and append a leading 1.",
          pseudoLine: 2,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why carry is in the loop condition",
            text: "carry keeps the loop alive one extra round when the sum has more digits than both inputs.",
          },
          visual: [
            {
              kind: "list",
              label: "result",
              nodes: [7, 0, 8],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 0, 8]", sub: "O(max(n, m)) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
