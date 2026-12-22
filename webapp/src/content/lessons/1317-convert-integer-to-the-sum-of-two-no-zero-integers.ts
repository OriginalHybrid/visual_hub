import type { Lesson } from "../../lib/types";

export const convertIntegerToSumOfTwoNoZero: Lesson = {
  question: 1317,
  statement:
    "A no-zero integer is a positive integer with no `0` digit in its decimal representation. Given an integer `n`, return any pair `[a, b]` such that `a + b = n` and both `a` and `b` are no-zero integers.",
  example: {
    input: "n = 2",
    output: "[1, 1]",
    explanation: "1 + 1 = 2, and neither number contains a zero digit. For n = 11, [2, 9] is also valid.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "scan-for-pair",
      name: "Scan for a pair",
      tagline: "Try every split a + b = n and keep the first one where neither side contains a 0.",
      time: "O(n log n)",
      space: "O(log n)",
      pseudocode: [
        "for a in range(1, n):",
        "    b = n - a",
        "    if '0' not in str(a) and '0' not in str(b):",
        "        return [a, b]",
      ],
      code: `def get_no_zero_integers(n):
    for a in range(1, n):
        b = n - a
        if '0' not in str(a) and '0' not in str(b):
            return [a, b]`,
      steps: [
        {
          title: "n = 2 · start with a = 1",
          body:
            "The loop tries every split of `n` into two positive parts, starting with `a = 1`.\n\nFor a fixed `a` there is only one candidate partner: `b = n - a`. A split survives only if neither part contains the digit `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "a", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "b = 2 − 1 = 1",
          body:
            "Compute the partner: `2 - 1 = 1`. The pair to test is `(1, 1)`.\n\nNothing has been accepted yet - the check happens next.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "b = n − a", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Check both parts for 0",
          body:
            "Turn each part into a string and look for the character `'0'`: `str(1) = '1'` and `str(1) = '1'`. Neither contains a zero, so the condition is true.\n\nA string like `'10'` would fail here - one bad digit rejects the whole split.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "str(a)",
              chars: true,
              values: ["1"],
              states: { 0: "found" },
              caption: "no 0 digit",
            },
            {
              kind: "array",
              label: "str(b)",
              chars: true,
              values: ["1"],
              states: { 0: "found" },
              caption: "no 0 digit",
            },
          ],
        },
        {
          title: "Both clean → return [1, 1]",
          body:
            "The first valid split wins and is returned immediately: `[1, 1]`. Indeed `1 + 1 = 2` and both parts are no-zero.\n\nBut the first split is not always this lucky. Run the same loop on `n = 11`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "b",
              values: [1],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 1]", sub: "1 + 1 = 2 · no zero digits" },
          ],
        },
        {
          title: "n = 11 · a = 1 gives b = 10",
          body:
            "Now run the same loop with `n = 11`. The first candidate is `a = 1`, so compute `b = 11 - 1 = 10`.\n\nWe only have a pair so far - it still has to pass the digit check.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "b = n − a", left: "11", op: "−", right: "1", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "a", value: "1" },
                { name: "b", value: "10", state: "active" },
              ],
            },
          ],
        },
        {
          title: "10 contains a 0 → reject",
          body:
            "`str(10) = '10'` contains a zero, so `'0' not in str(b)` fails. The split `(1, 10)` is rejected and the loop moves on to `a = 2`.\n\nThe offending digit is marked on the right array.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "str(a)",
              chars: true,
              values: ["1"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "str(b)",
              chars: true,
              values: ["1", "0"],
              states: { 0: "muted", 1: "out" },
              caption: "the 0 rejects the pair",
            },
          ],
        },
        {
          title: "a = 2 gives b = 9",
          body:
            "Next candidate: `a = 2`, so `b = 11 - 2 = 9`.\n\nBoth numbers are small now, but what matters is their digits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "b = n − a", left: "11", op: "−", right: "2", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Both clean → return [2, 9]",
          body:
            "`'2'` and `'9'` contain no zero, so `[2, 9]` is returned - and indeed `2 + 9 = 11`.\n\nEach `a` is tested once, so the worst case walks through O(n) candidates, each costing a string conversion.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "str(a)",
              chars: true,
              values: ["2"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "str(b)",
              chars: true,
              values: ["9"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 9]", sub: "2 + 9 = 11 · no zero digits" },
          ],
        },
      ],
    },
    {
      id: "digit-construction",
      name: "Digit-by-digit construction",
      tagline: "Build a one digit at a time; when a digit would leave a 0 in b, borrow 10.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "a, curr, base = 0, n, 1",
        "while curr:",
        "    if curr % 10 == 0 or (curr % 10 == 1 and curr != 1):",
        "        a += base",
        "        curr -= 10",
        "    a += base",
        "    base *= 10",
        "    curr //= 10",
        "return [a, n - a]",
      ],
      code: `def get_no_zero_integers(n):
    a, curr, base = 0, n, 1
    while curr:
        if curr % 10 == 0 or (curr % 10 == 1 and curr != 1):
            a += base
            curr -= 10          # borrow from the next digit
        a += base
        base *= 10
        curr //= 10
    return [a, n - a]`,
      steps: [
        {
          title: "Walk the digits of n",
          body:
            "`base` is the place value being handled (1, 10, 100, …), `curr` is the part of `n` still unassigned, and `a` collects the digits chosen for the first number.\n\nStart with `a = 0`, `curr = 11`, `base = 1` - the units digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits of n = 11",
              values: [1, 1],
              indexLabels: ["10¹", "10⁰"],
              pointers: [{ name: "base", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "curr", value: "11" },
                { name: "base", value: "1" },
              ],
            },
          ],
        },
        {
          title: "curr % 10 = 11 % 10 = 1",
          body:
            "Peek at the last digit of `curr`: `11 % 10 = 1`. The condition also checks `curr != 1` - this `1` is not the leading digit (11 has two digits), so the condition is true and we are about to borrow.\n\nWhy? If `a` simply took a `1` here, `b = n - a` would end in `0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "last digit", left: "11", op: "%", right: "10", result: "1" },
            {
              kind: "array",
              label: "digits of n = 11",
              values: [1, 1],
              indexLabels: ["10¹", "10⁰"],
              pointers: [{ name: "base", index: 1 }],
              states: { 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "1" },
                { name: "digit == 1 and curr != 1", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Borrow branch · a += base",
          body:
            "The branch gives `a` one extra unit at this place: `a = 0 + 1 = 1`.\n\nThis is the borrowed `1` that will turn `b`'s last digit from `0` into `9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "a", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [{ name: "a", value: "1", state: "active" }],
            },
          ],
        },
        {
          title: "curr -= 10 = 1",
          body:
            "The borrowed unit is taken from the remaining prefix: `curr = 11 - 10 = 1`.\n\nThe subtraction `b = n - a` happens digit by digit: if `a` ended in `1`, `b` would end in `0` (11 - 1 = 10). Borrowing 10 and handing it to `a`'s digit turns that `0` into `9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "curr", left: "11", op: "−", right: "10", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "curr", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Normal digit · a += base → 2",
          body:
            "Every iteration also gives `a` a plain `1` at this place: `a = 1 + 1 = 2`.\n\nSo this digit of `a` is `2`, and the matching digit of `b = 11 - 2` is `9` - no zero anywhere.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "a", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "a", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "base *= 10 → 10",
          body:
            "Move to the next place value: `base = 1 × 10 = 10`.\n\nIf there were more digits, the next round would decide them the same way.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "base", left: "1", op: "×", right: "10", result: "10" },
            {
              kind: "vars",
              items: [{ name: "base", value: "10", state: "new" }],
            },
          ],
        },
        {
          title: "curr //= 10 → 0, loop ends",
          body:
            "Drop the digit just handled: `curr = 1 // 10 = 0`. The `while curr:` condition is now false, so the walk stops.\n\nAll digits were consumed with the borrows already applied.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "curr", left: "1", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [{ name: "curr", value: "0", state: "muted" }],
            },
          ],
        },
        {
          title: "Return [a, n − a] = [2, 9]",
          body:
            "`b = n - a = 11 - 2 = 9`, so the answer is `[2, 9]`: `2 + 9 = 11` and neither number contains a zero.\n\nOnly the digits of `n` are visited once - that is O(log n) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Two zero digits in a row",
            text: "For n = 100 the walk meets a 0 twice, borrows twice, and returns [12, 88].",
          },
          visual: [
            { kind: "calc", label: "b = n − a", left: "11", op: "−", right: "2", result: "9" },
            {
              kind: "array",
              label: "a and b",
              values: [2, 9],
              states: { 0: "found", 1: "found" },
              indexLabels: ["a", "b"],
            },
            { kind: "answer", label: "return", value: "[2, 9]", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
