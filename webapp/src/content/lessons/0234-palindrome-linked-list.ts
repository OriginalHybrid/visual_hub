import type { Lesson } from "../../lib/types";

export const palindromeLinkedList: Lesson = {
  question: 234,
  statement:
    "Given the `head` of a singly linked list, return `true` if it reads the same forwards and backwards, and `false` otherwise. Values are compared - node identity does not matter.",
  example: {
    input: "head = [1, 2, 2, 1]",
    output: "true",
    explanation: "Reading from the front gives 1, 2, 2, 1 - the same as reading from the back.",
  },
  tags: ["Linked List", "Two Pointers", "Stack", "Recursion"],
  approaches: [
    {
      id: "values-array",
      name: "Copy values into an array",
      tagline: "Flatten the list, then compare the array from both ends.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "node = head",
        "while node:",
        "    vals.append(node.val)",
        "    node = node.next",
        "left, right = 0, len(vals) - 1",
        "while left < right:",
        "    if vals[left] != vals[right]: return False",
        "    left, right = left + 1, right - 1",
        "return True",
      ],
      code: `def is_palindrome(head):
    vals = []
    node = head
    while node:
        vals.append(node.val)
        node = node.next
    left, right = 0, len(vals) - 1
    while left < right:
        if vals[left] != vals[right]:
            return False
        left, right = left + 1, right - 1
    return True`,
      steps: [
        {
          title: "Walk the list into an array",
          body:
            "A linked list cannot look backwards, but an array can. Start `node` at `head` and append every value you pass.\n\n`vals` starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "active" }, pointers: [{ name: "node", index: 0 }] },
            { kind: "vars", items: [{ name: "vals", value: "[]" }] },
          ],
        },
        {
          title: "vals = [1, 2, 2, 1]",
          body:
            "Four nodes, four appends, then `node` becomes `None` and the walk ends. The array now holds the list in order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Set the ends: left = 0, right = 3",
          body:
            "Two indexes replace the need for a backwards arrow: `left` starts at the front, `right` at the last index. Compute it: `len(vals) - 1 = 4 - 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2, 1],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "right", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Compare the ends: 1 vs 1",
          body:
            "Read both cells the pointers sit on: `vals[0] = 1` and `vals[3] = 1`.\n\nThey are equal, so this mirrored pair matches - if they differed we would return `False` immediately.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2, 1],
              states: { 0: "compare", 3: "compare" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 3, label: "1 = 1", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "vals[left]", value: "1" },
                { name: "vals[right]", value: "1" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Move inward: left = 1, right = 2",
          body:
            "Both pointers step toward the middle: `left = 0 + 1 = 1`, `right = 3 - 1 = 2`.\n\nThe next pair is the two middle nodes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 3: "visited" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Compare: 2 vs 2 → match",
          body:
            "`vals[1] = 2` and `vals[2] = 2` - equal again. Move once more: `left = 2`, `right = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 2, 1],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 2, tone: "mint" }],
              connectors: [{ from: 1, to: 2, label: "2 = 2", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "vals[left]", value: "2" },
                { name: "vals[right]", value: "2" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "left < right is False → return True",
          body:
            "After the move `left = 2` and `right = 1`. Compute the condition: `2 < 1` is false, so the loop ends without ever finding a mismatch - every mirrored pair matched.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1" },
                { name: "left < right", value: "False" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all mirrored pairs matched" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of values",
      tagline: "Push every value, then pop them while walking the list again - LIFO gives the reverse order for free.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "node = head",
        "while node:",
        "    stack.append(node.val)",
        "    node = node.next",
        "node = head",
        "while node:",
        "    top = stack.pop()",
        "    if node.val != top: return False",
        "    node = node.next",
        "return True",
      ],
      code: `def is_palindrome(head):
    stack = []
    node = head
    while node:
        stack.append(node.val)
        node = node.next
    node = head
    while node:
        top = stack.pop()
        if node.val != top:
            return False
        node = node.next
    return True`,
      steps: [
        {
          title: "Push every node onto a stack",
          body:
            "A stack pops in the opposite order it was filled. Push the list left to right and popping will hand values back right to left - exactly the backwards read we need.\n\n`node` starts at `head`, the stack is empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "active" }, pointers: [{ name: "node", index: 0 }] },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Stack = 1, 2, 2, 1 (top 1)",
          body:
            "After the four pushes the bottom of the stack is 1 and the top is 1 - the last value pushed is the first popped.\n\nThe list has been read once and nothing has been compared yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "2" }, { value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Reset node to the head",
          body: "The walk left `node` at `None`, so point it back at `head` - the second pass goes front to back while the stack goes back to front.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], pointers: [{ name: "node", index: 0 }] },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2" }, { value: "2" }, { value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop the top: 1",
          body:
            "`stack.pop()` removes and returns the top value: `top = 1`. The stack shrinks to three items, its new top is 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack (after pop)",
              items: [{ value: "1" }, { value: "2" }, { value: "2" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "top", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Compare: node 1 vs top 1 → match",
          body:
            "First compute both sides: `node.val = 1` and `top = 1`. They are equal, so the `if` does not return - move `node` to the next node.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "found" }, pointers: [{ name: "node", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "node.val", value: "1" },
                { name: "top", value: "1" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 2, compare with node 2 → match",
          body:
            "Pop gives `top = 2`; the second node is also 2. Equal, so `node` advances to index 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "visited", 1: "found" }, pointers: [{ name: "node", index: 1 }] },
            { kind: "stack", label: "stack (after pop)", items: [{ value: "1" }, { value: "2" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "top", value: "2" }, { name: "node.val", value: "2" }, { name: "equal", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Pop 2 again, compare with node 2",
          body:
            "The stack still has a 2 on top; the third node is 2. Equal again - `node` moves to index 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "visited", 1: "visited", 2: "found" }, pointers: [{ name: "node", index: 2 }] },
            { kind: "stack", label: "stack (after pop)", items: [{ value: "1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "top", value: "2" }, { name: "node.val", value: "2" }, { name: "equal", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Last pop: 1 vs 1 → match",
          body:
            "Pop the final value: `top = 1`. The last node is 1. Equal - `node` becomes `None` and the stack is empty, so both loops finish.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "list", label: "head", nodes: [1, 2, 2, 1], states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" }, pointers: [{ name: "node", index: 3 }] },
            { kind: "stack", label: "stack (after pop)", items: [] },
            { kind: "vars", items: [{ name: "top", value: "1" }, { name: "node.val", value: "1" }, { name: "equal", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "Every popped value matched its node, so the list is a palindrome. O(n) time, but the stack holds n values - O(n) space.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "slow-fast-reverse",
      name: "Slow/fast + reverse second half",
      tagline: "Find the middle with two speeds, reverse the back half, then compare it with the front. O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "slow = fast = head",
        "while fast and fast.next:",
        "    slow = slow.next",
        "    fast = fast.next.next",
        "prev = None",
        "while slow:",
        "    nxt = slow.next",
        "    slow.next = prev",
        "    prev = slow",
        "    slow = nxt",
        "left, right = head, prev",
        "while right:",
        "    if left.val != right.val: return False",
        "    left = left.next",
        "    right = right.next",
        "return True",
      ],
      code: `def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    prev = None
    while slow:
        nxt = slow.next
        slow.next = prev
        prev = slow
        slow = nxt
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left = left.next
        right = right.next
    return True`,
      steps: [
        {
          title: "Two pointers at two speeds",
          body:
            "`slow` moves one node per round, `fast` moves two. When `fast` runs off the end, `slow` is standing exactly in the middle - no length needed.\n\nBoth start at `head`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "slow", value: "node 1" }, { name: "fast", value: "node 1" }] },
          ],
        },
        {
          title: "Round 1: fast.next = 2 → move",
          body:
            "Compute the while condition: `fast` is node 1 and `fast.next` is node 2 - not `None` - so the body runs.\n\n`slow = slow.next` lands on index 1; `fast = fast.next.next` lands on index 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              states: { 1: "active" },
              pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "fast.next", value: "node 2 ≠ None" }] },
          ],
        },
        {
          title: "Round 2: fast.next = node 1",
          body:
            "Now `fast` is index 2 and `fast.next` is index 3 - still not `None`, so the loop body will run once more.\n\nNothing moves in this step - the condition is just computed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "fast.next", value: "node 1 ≠ None" }] },
          ],
        },
        {
          title: "Move: slow = 2, fast = None",
          body:
            "`slow` steps to index 2; `fast = fast.next.next` steps past the tail and becomes `None`. The next while check `fast and fast.next` fails, so the walk stops.\n\nThe split is now visible: `slow` at index 2 starts the second half `[2, 1]`, the first half is `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Odd length",
            text: "For an odd list slow lands on the middle node itself, so the reversed half includes it - it ends up compared with itself, which always matches, and then right runs out.",
          },
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 2, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "slow", index: 2 }],
            },
            { kind: "vars", items: [{ name: "fast", value: "None", state: "muted" }, { name: "second half", value: "from index 2: [2, 1]" }] },
          ],
        },
        {
          title: "Reverse: nxt = 1, 2.next = None",
          body:
            "Reversal starts with `prev = None`. Save the rest first: `nxt = slow.next = 1` (index 3), then flip `2.next = prev = None`.\n\n`prev` becomes the 2 at index 2 and `slow` moves to index 3 - so far the reversed chain is just `[2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "second half (from slow)",
              nodes: [2, 1],
              states: { 0: "active" },
              pointers: [{ name: "slow", index: 0 }],
            },
            { kind: "list", label: "reversed (from prev)", nodes: [2], states: { 0: "found" }, pointers: [{ name: "prev", index: 0 }] },
            { kind: "vars", items: [{ name: "nxt", value: "1 (index 3)" }] },
          ],
        },
        {
          title: "Reverse: nxt = None, 1.next = 2",
          body:
            "Second round: `nxt = slow.next = None`, then `1.next = prev` links 1 in front of 2.\n\n`prev` is now the 1 at index 3 and `slow` is `None` - the reversed second half reads `[1, 2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "reversed second half (from prev)",
              nodes: [1, 2],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "prev", index: 0 }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "None", state: "muted" }, { name: "slow", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Compare: left 1 vs right 1",
          body:
            "`left` starts at the real head, `right` at the reversed half. Compute both values: `1` and `1` - equal, so neither side returns False.\n\nAdvance both pointers.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head (from left)",
              nodes: [1, 2, 2, 1],
              states: { 0: "compare" },
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "list",
              label: "reversed half (from right)",
              nodes: [1, 2],
              states: { 0: "compare" },
              pointers: [{ name: "right", index: 0 }],
            },
            { kind: "vars", items: [{ name: "left.val", value: "1" }, { name: "right.val", value: "1" }, { name: "equal", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Next pair: 2 vs 2 → right exhausted",
          body:
            "`left` is at index 1 and `right` at index 1 of the reversed half: `2` and `2` - equal again.\n\nAdvance: `right` becomes `None`, so `while right` ends. In an odd list the middle node would be the final pair - compared with itself.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "head (from left)",
              nodes: [1, 2, 2, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "left", index: 1 }],
            },
            {
              kind: "list",
              label: "reversed half (from right)",
              nodes: [1, 2],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "right", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left.val", value: "2" }, { name: "right.val", value: "2" }, { name: "right after", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "Every compared pair matched and the right half ran out first - the list is a palindrome. One pass to the middle, one to reverse half, one to compare: O(n) time and only pointers, O(1) space.\n\nThe list's second half stays reversed; reverse it once more if the caller needs the original list back.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
