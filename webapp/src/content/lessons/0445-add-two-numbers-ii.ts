import type { Lesson } from "../../lib/types";

export const addTwoNumbersII: Lesson = {
  question: 445,
  statement:
    "You are given two non-empty linked lists representing two non-negative integers. The most significant digit comes first and each node contains a single digit. Add the two numbers and return the sum as a linked list in the same most-significant-first order.",
  example: {
    input: "l1 = [7, 2, 4, 3], l2 = [5, 6, 4]",
    output: "[7, 8, 0, 7]",
    explanation: "7243 + 564 = 7807.",
  },
  tags: ["Linked List", "Math", "Stack"],
  approaches: [
    {
      id: "read-as-int",
      name: "Numbers in, numbers out",
      tagline: "Read each list as an integer, add the integers, then rebuild a list from the digits.",
      time: "O(m + n)",
      space: "O(max(m, n)) for the output",
      pseudocode: [
        "n1 = 0",
        "for digit in l1: n1 = n1 * 10 + digit",
        "n2 = 0",
        "for digit in l2: n2 = n2 * 10 + digit",
        "total = n1 + n2",
        "digits = one character of str(total) at a time",
        "return a linked list of digits",
      ],
      code: `def add_two_numbers(l1, l2):
    n1 = 0
    while l1:
        n1 = n1 * 10 + l1.val
        l1 = l1.next
    n2 = 0
    while l2:
        n2 = n2 * 10 + l2.val
        l2 = l2.next
    total = n1 + n2
    dummy = tail = ListNode(0)
    for ch in str(total):
        tail.next = ListNode(int(ch))
        tail = tail.next
    return dummy.next`,
      steps: [
        {
          title: "l1: n1 = 0·10 + 7 = 7",
          body:
            "Reading a number left to right is `n = n * 10 + digit`. Start with `n1 = 0` and the first node, 7: `0 * 10 + 7 = 7`.\n\nThis is the most literal reading of the problem - no digit-by-digit addition at all.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [7, 2, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "l1", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n1", value: "0·10 + 7 = 7", state: "active" }] },
          ],
        },
        {
          title: "l1 done: n1 = 7243",
          body:
            "Keep folding every node into the number: 7·10 + 2 = 72, then 72·10 + 4 = 724, then 724·10 + 3 = 7243.\n\nThe list is exhausted and `n1` holds exactly the integer 7243.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [7, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "last fold", left: "724", op: "×10 +", right: "3", result: "7243" },
            { kind: "vars", items: [{ name: "n1", value: "7243", state: "found" }] },
          ],
        },
        {
          title: "l2: n2 = 0·10 + 5 = 5",
          body:
            "Same walk on the shorter list: the first node is 5, so `n2 = 0 * 10 + 5 = 5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "active" },
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n2", value: "0·10 + 5 = 5", state: "active" }] },
          ],
        },
        {
          title: "l2 done: n2 = 564",
          body:
            "5·10 + 6 = 56, then 56·10 + 4 = 564. Both lists are now plain integers.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "last fold", left: "56", op: "×10 +", right: "4", result: "564" },
            { kind: "vars", items: [{ name: "n2", value: "564", state: "found" }] },
          ],
        },
        {
          title: "total = 7243 + 564",
          body:
            "One ordinary integer addition: `7243 + 564 = 7807`.\n\nEverything the lists encoded is in these two numbers - the linked-list part of the problem is already over.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Python-only shortcut",
            text:
              "This relies on Python integers being arbitrary precision. In C++ or Java a 100-digit list overflows every built-in type, which is why interviewers want the stack or reverse solutions.",
          },
          visual: [
            { kind: "calc", left: "7243", op: "+", right: "564", result: "7807" },
            {
              kind: "vars",
              items: [
                { name: "n1", value: "7243" },
                { name: "n2", value: "564" },
                { name: "total", value: "7807", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Rebuild [7, 8, 0, 7]",
          body:
            "`str(7807)` yields the characters '7', '8', '0', '7'. Each becomes a node appended after a dummy, then `dummy.next` is returned.\n\nThe digits come out in the same most-significant-first order the input used.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "sum",
              nodes: [7, 8, 0, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 8, 0, 7]", sub: "7243 + 564 = 7807" },
          ],
        },
      ],
    },
    {
      id: "reverse-and-add",
      name: "Reverse, add, reverse back",
      tagline: "Flip both lists so the ones digit is first, add like problem #2, then flip the result.",
      time: "O(m + n)",
      space: "O(1) extra",
      pseudocode: [
        "l1 = reverse(l1); l2 = reverse(l2)",
        "carry = 0; result = dummy head",
        "while l1 or l2 or carry:",
        "    v1 = l1.val if l1 else 0",
        "    v2 = l2.val if l2 else 0",
        "    total = v1 + v2 + carry",
        "    carry, digit = divmod(total, 10)",
        "    append digit to result",
        "    advance l1 and l2",
        "return reverse(result)",
      ],
      code: `def add_two_numbers(l1, l2):
    l1, l2 = reverse(l1), reverse(l2)
    dummy = tail = ListNode(0)
    carry = 0
    while l1 or l2 or carry:
        v1 = l1.val if l1 else 0
        v2 = l2.val if l2 else 0
        total = v1 + v2 + carry
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
        l1, l2 = l1.next if l1 else None, l2.next if l2 else None
    return reverse(dummy.next)

def reverse(head):
    prev = None
    while head:
        nxt = head.next
        head.next = prev
        prev, head = head, nxt
    return prev`,
      steps: [
        {
          title: "Reverse l1 → [3, 4, 2, 7]",
          body:
            "Addition needs the ones digit first, but both lists start with the most significant digit. Reverse l1 in place: walk it once and re-point every `next` to the previous node.\n\nThe head is now 3 - the ones digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "l1 (original)",
              nodes: [7, 2, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "list",
              label: "l1 (reversed)",
              nodes: [3, 4, 2, 7],
              pointers: [{ name: "l1", index: 0 }],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Reverse l2 → [4, 6, 5]",
          body:
            "Same flip for l2: [5, 6, 4] becomes [4, 6, 5].\n\nNow both heads are ones digits, exactly like the classic Add Two Numbers problem.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "l2 (original)",
              nodes: [5, 6, 4],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "list",
              label: "l2 (reversed)",
              nodes: [4, 6, 5],
              pointers: [{ name: "l2", index: 0 }],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Column 1: 3 + 4 = 7",
          body:
            "v1 = 3 and v2 = 4 from the two heads, carry starts at 0: `3 + 4 + 0 = 7`. Then `divmod(7, 10) = (0, 7)` - carry 0, digit 7.\n\nThe digit is appended to the result; the carry is what makes multi-column addition work.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 0: "active" },
              pointers: [{ name: "l1", index: 0 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [4, 6, 5],
              states: { 0: "active" },
              pointers: [{ name: "l2", index: 0 }],
            },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "digit", value: "7", state: "found" },
              ],
            },
            { kind: "list", label: "result so far", nodes: [7], states: { 0: "found" } },
          ],
        },
        {
          title: "Column 2: 4 + 6 = 10",
          body:
            "Next digits: 4 and 6, still no carry in: `4 + 6 + 0 = 10`.\n\nBefore writing anything, note that 10 does not fit in one digit - it has to be split.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [4, 6, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "active" }] },
          ],
        },
        {
          title: "10 → carry 1, digit 0",
          body:
            "`divmod(10, 10) = (1, 0)`: write the 0, remember the 1 for the next column. The result becomes [7, 0].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "l1", index: 1 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [4, 6, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "l2", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "10 // 10", value: "1 → carry", state: "active" },
                { name: "10 % 10", value: "0 → digit", state: "found" },
              ],
            },
            { kind: "list", label: "result so far", nodes: [7, 0], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "Column 3: 2 + 5 + 1 = 8",
          body:
            "Now the carry matters. First `2 + 5 = 7`, then add the carried 1: `7 + 1 = 8`. `divmod(8, 10) = (0, 8)` - digit 8, carry resets to 0.\n\nResult: [7, 0, 8].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "l1", index: 2 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [4, 6, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "l2", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "1",
              result: "8",
              verdict: "match",
              verdictText: "divmod(8, 10) = (0, 8)",
            },
            { kind: "list", label: "result so far", nodes: [7, 0, 8], states: { 2: "found" } },
          ],
        },
        {
          title: "l2 is empty → v2 = 0",
          body:
            "l2 had only three nodes and has been consumed. The code guards against that: `v2 = l2.val if l2 else 0`.\n\nl1 still holds its most significant digit, 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "l1", index: 3 }],
            },
            {
              kind: "list",
              label: "l2",
              nodes: [4, 6, 5],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "vars", items: [{ name: "v2", value: "0 (l2 is None)", state: "muted" }] },
          ],
        },
        {
          title: "Column 4: 7 + 0 = 7",
          body:
            "`7 + 0 + 0 = 7`, `divmod(7, 10) = (0, 7)`: digit 7, carry 0. The result is [7, 0, 8, 7].\n\nThe loop ends because both lists and the carry are empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [3, 4, 2, 7],
              states: { 3: "active" },
              pointers: [{ name: "l1", index: 3 }],
            },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "digit", value: "7", state: "found" },
              ],
            },
            {
              kind: "list",
              label: "result so far",
              nodes: [7, 0, 8, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Reverse the result → [7, 8, 0, 7]",
          body:
            "The digits were appended ones-first, so the built list reads [7, 0, 8, 7] backwards. One final reverse puts the most significant digit first.\n\nEvery node is visited a constant number of times: O(m + n) time, and only the output list is new memory.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "final",
              nodes: [7, 8, 0, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 8, 0, 7]", sub: "O(m + n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "Push both lists, then pop: the tops are the ones digits. Prepend each sum digit to the result.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "s1 = []; s2 = []",
        "while l1: push l1.val on s1; l1 = l1.next",
        "while l2: push l2.val on s2; l2 = l2.next",
        "head = None; carry = 0",
        "while s1 or s2 or carry:",
        "    v1 = s1.pop() if s1 else 0",
        "    v2 = s2.pop() if s2 else 0",
        "    total = v1 + v2 + carry",
        "    carry, digit = divmod(total, 10)",
        "    head = ListNode(digit, head)",
        "return head",
      ],
      code: `def add_two_numbers(l1, l2):
    s1, s2 = [], []
    while l1:
        s1.append(l1.val)
        l1 = l1.next
    while l2:
        s2.append(l2.val)
        l2 = l2.next
    head, carry = None, 0
    while s1 or s2 or carry:
        v1 = s1.pop() if s1 else 0
        v2 = s2.pop() if s2 else 0
        total = v1 + v2 + carry
        carry, digit = divmod(total, 10)
        head = ListNode(digit, head)
    return head`,
      steps: [
        {
          title: "Push l1 onto s1",
          body:
            "A stack reverses for free: push the digits in list order, then pop them ones-first. l1 = [7, 2, 4, 3] gives s1 with 3 on top.\n\nNo list is mutated - both inputs stay intact.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "l1",
              nodes: [7, 2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7" }, { value: "2" }, { value: "4" }, { value: "3", state: "active" }],
              topLabel: "top = ones digit",
            },
          ],
        },
        {
          title: "Push l2 onto s2",
          body:
            "Same for l2 = [5, 6, 4]: s2 ends with 4 on top.\n\nBoth stacks now hold their numbers with the least significant digit on top.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "l2",
              nodes: [5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "stack",
              label: "s2",
              items: [{ value: "5" }, { value: "6" }, { value: "4", state: "active" }],
              topLabel: "top = ones digit",
            },
          ],
        },
        {
          title: "Column 1: 3 + 4 = 7",
          body:
            "Pop one digit from each stack: v1 = 3, v2 = 4. With carry 0, `total = 3 + 4 + 0 = 7`, and `divmod(7, 10) = (0, 7)`.\n\nPrepend the digit to the result: `head = [7]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7" }, { value: "2" }, { value: "4" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "s2",
              items: [{ value: "5" }, { value: "6" }],
              topLabel: "top",
            },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "digit", value: "7", state: "found" },
              ],
            },
            { kind: "list", label: "head", nodes: [7], states: { 0: "found" } },
          ],
        },
        {
          title: "Column 2: 4 + 6 = 10",
          body:
            "Next pops: v1 = 4, v2 = 6. Compute first: `4 + 6 + 0 = 10`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7" }, { value: "2" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "s2",
              items: [{ value: "5" }],
              topLabel: "top",
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "active" }] },
          ],
        },
        {
          title: "10 → carry 1, digit 0",
          body:
            "`divmod(10, 10) = (1, 0)`: the digit 0 is prepended and 1 is carried into the next column.\n\n`head = [0, 7]` - which will read [7, 0] from the front.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7" }, { value: "2" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "s2",
              items: [{ value: "5" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "10 // 10", value: "1 → carry", state: "active" },
                { name: "10 % 10", value: "0 → digit", state: "found" },
              ],
            },
            { kind: "list", label: "head", nodes: [0, 7], states: { 0: "found", 1: "visited" } },
          ],
        },
        {
          title: "Column 3: 2 + 5 + 1 = 8",
          body:
            "Pops: 2 and 5. First `2 + 5 = 7`, then add the carried 1: `7 + 1 = 8`, and `divmod(8, 10) = (0, 8)`.\n\nPrepend 8: `head = [8, 0, 7]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7" }],
              topLabel: "top",
            },
            { kind: "stack", label: "s2", items: [], topLabel: "empty" },
            { kind: "calc", left: "2", op: "+", right: "5", result: "7" },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "1",
              result: "8",
              verdict: "match",
              verdictText: "divmod(8, 10) = (0, 8)",
            },
            { kind: "list", label: "head", nodes: [8, 0, 7], states: { 0: "found", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "s2 is empty → v2 = 0",
          body:
            "Only s1 still has a digit. The code uses `v2 = s2.pop() if s2 else 0`, so the missing digit simply contributes 0.\n\nThis is exactly the guard that lets the lists have different lengths.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [{ value: "7", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "s2", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "v2", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Column 4: 7 + 0 = 7",
          body:
            "`7 + 0 + 0 = 7`, `divmod(7, 10) = (0, 7)`. Prepend 7: `head = [7, 8, 0, 7]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "stack",
              label: "s1",
              items: [],
              topLabel: "empty",
            },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7" },
            { kind: "list", label: "head", nodes: [7, 8, 0, 7], states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" } },
          ],
        },
        {
          title: "Stacks empty → return head",
          body:
            "Both stacks are empty and carry is 0, so the loop ends and `head` is returned.\n\nPrepending while popping is what keeps the digits in the right order - no final reverse needed.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [7, 8, 0, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[7, 8, 0, 7]", sub: "O(m + n) time · O(m + n) space" },
          ],
        },
      ],
    },
  ],
};
