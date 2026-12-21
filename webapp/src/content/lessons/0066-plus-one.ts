import type { Lesson } from "../../lib/types";

export const plusOne: Lesson = {
  question: 66,
  statement:
    "You are given a large integer represented as an array `digits`, where each element is one digit, most significant first. Increment the integer by one and return the resulting array of digits.",
  example: {
    input: "digits = [1, 2, 3]",
    output: "[1, 2, 4]",
    explanation: "The array represents 123; 123 + 1 = 124, so the answer is [1, 2, 4].",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "to-int",
      name: "Convert to int",
      tagline: "Join the digits into one number, add 1, then split it back into digits.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'number = int("".join(str(d) for d in digits))',
        "number += 1",
        'return [int(ch) for ch in str(number)]',
      ],
      code: `def plus_one(digits):
    number = int("".join(str(d) for d in digits))
    number += 1
    return [int(ch) for ch in str(number)]`,
      steps: [
        {
          title: "Read the digits as 123",
          body:
            'Each element is a single digit, so joining them spells the number: "1" + "2" + "3" becomes "123", and `int` parses it.\n\nThis is the most literal Python solution - the array is just a number written digit by digit.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              label: "conversion",
              items: [
                { name: "joined", value: '"123"' },
                { name: "number", value: "123", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add one: 123 + 1",
          body:
            "Plain integer arithmetic. Python integers grow as needed, so even a 100-digit array cannot overflow here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "123", op: "+", right: "1", result: "124" },
            { kind: "vars", items: [{ name: "number", value: "124", state: "found" }] },
          ],
        },
        {
          title: "Split 124 back into digits",
          body:
            '`str(124)` is "124", and mapping `int` over its characters rebuilds the array [1, 2, 4].\n\nNo carry handled by hand, no special case - but only because Python integers are unbounded.',
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The [9, 9] trap",
            text: "99 + 1 = 100 grows by one digit, so [9, 9] must become [1, 0, 0]. The string round-trip handles that for free, but in C++ or Java the integer would overflow - that is exactly what the problem tests.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 4]", sub: "123 + 1 = 124" },
          ],
        },
      ],
    },
    {
      id: "carry",
      name: "Digit-by-digit carry",
      tagline: "Add 1 to the ones column and carry left, exactly like addition on paper.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "out = []",
        "carry = 1",
        "for digit in reversed(digits):",
        "    total = digit + carry",
        "    d, carry = total % 10, total // 10",
        "    out.append(d)",
        "if carry:",
        "    out.append(carry)",
        "return out[::-1]",
      ],
      code: `def plus_one(digits):
    out = []
    carry = 1
    for digit in reversed(digits):
        total = digit + carry
        d, carry = total % 10, total // 10
        out.append(d)
    if carry:
        out.append(carry)
    return out[::-1]`,
      steps: [
        {
          title: "Carry 1 into the ones column",
          body:
            "Adding one is the same as adding `1` to the last digit and letting a carry travel left. `out` collects the result ones digit first, so it is reversed at the end.\n\nWe trace `digits = [1, 9, 9]` because it forces the carry to travel through several cells.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 2: "active" },
              pointers: [{ name: "digit", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "1", state: "active" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "9 + 1 = 10",
          body:
            "Compute first: the current digit plus the carry. `9 + 1 = 10` - that is two digits, so it cannot be stored in one cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 2: "compare" },
              pointers: [{ name: "digit", index: 2 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "10 needs two digits",
            },
          ],
        },
        {
          title: "Write 0, carry 1",
          body:
            "Split the 10: `10 % 10 = 0` is stored in `out`, and `10 // 10 = 1` becomes the carry for the next column. The cell is finished, so the walk moves left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 2: "out" },
              pointers: [{ name: "digit", index: 1 }],
            },
            { kind: "calc", left: "10", op: "%", right: "10", result: "0", verdictText: "digit written" },
            { kind: "calc", left: "10", op: "//", right: "10", result: "1", verdictText: "new carry" },
            {
              kind: "array",
              label: "out (ones first)",
              values: [0],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Next digit: 9 + 1",
          body: "The carry is still 1, so the middle digit gets the same treatment: `9 + 1 = 10` again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 1: "compare", 2: "out" },
              pointers: [{ name: "digit", index: 1 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "10 needs two digits",
            },
          ],
        },
        {
          title: "Write 0 again, keep carry 1",
          body:
            "`10 % 10 = 0` goes into `out` and `10 // 10 = 1` stays as the carry. Two cells processed, both zero, and the carry is still alive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 1: "out", 2: "out" },
              pointers: [{ name: "digit", index: 0 }],
            },
            { kind: "calc", left: "10", op: "%", right: "10", result: "0" },
            { kind: "calc", left: "10", op: "//", right: "10", result: "1" },
            {
              kind: "array",
              label: "out (ones first)",
              values: [0, 0],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "Last digit: 1 + 1",
          body: "The leading digit is 1, so `1 + 1 = 2` - a single digit. This time no carry is produced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 0: "compare", 1: "out", 2: "out" },
              pointers: [{ name: "digit", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "fits in one digit",
            },
          ],
        },
        {
          title: "Write 2, carry becomes 0",
          body:
            "`2 % 10 = 2` and `2 // 10 = 0`. The loop ends, and since the carry is 0 the `if carry` append is skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "2", op: "%", right: "10", result: "2" },
            { kind: "calc", left: "2", op: "//", right: "10", result: "0" },
            {
              kind: "array",
              label: "out (ones first)",
              values: [0, 0, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "Reverse out → [2, 0, 0]",
          body:
            "`out` was built ones digit first: `[0, 0, 2]`. Reversing it gives the answer `[2, 0, 0]` - and 199 + 1 = 200 indeed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [2, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 0, 0]", sub: "199 + 1 = 200" },
          ],
        },
      ],
    },
    {
      id: "in-place",
      name: "In-place from the right",
      tagline: "A 9 becomes 0 and carries left; the first non-9 just increments. All 9s grow the array.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i from len(digits)-1 down to 0:",
        "    if digits[i] < 9:",
        "        digits[i] += 1",
        "        return digits",
        "    digits[i] = 0",
        "digits[0] = 1",
        "digits.append(0)",
        "return digits",
      ],
      code: `def plus_one(digits):
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
    digits[0] = 1
    digits.append(0)
    return digits`,
      steps: [
        {
          title: "Check the last digit: 9 + 1",
          body:
            "Instead of building a new array, modify the digits in place. Start at the right: can this cell simply be incremented? Compute `9 + 1 = 10` first.\n\n10 needs two digits, so no - this cell must become 0 and the carry moves left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 9],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "needs a carry",
            },
          ],
        },
        {
          title: "Set it to 0, move left",
          body:
            "`digits[2] = 0` and `i` moves to 1. The carry is implicit: the next cell to the left will be incremented instead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 0],
              states: { 2: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Again: 9 + 1",
          body: "The middle cell is also a 9, so the same computation repeats: `9 + 1 = 10`, still too big for one digit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 9, 0],
              states: { 1: "compare", 2: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "too-big",
              verdictText: "needs a carry",
            },
          ],
        },
        {
          title: "Zero it too",
          body: "`digits[1] = 0`, pointer to 0. Now the array is [1, 0, 0] and only the leading digit is left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 0],
              states: { 1: "out", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Leading digit: 1 + 1",
          body: "`1 + 1 = 2` fits in one digit, so this cell can just be incremented - no carry needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [1, 0, 0],
              states: { 0: "compare", 1: "out", 2: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "single digit → increment",
            },
          ],
        },
        {
          title: "Increment and return",
          body:
            "`digits[0] = 2` and the function returns immediately: `[2, 0, 0]`.\n\nOnly the trailing run of 9s was rewritten - the work stops at the first digit that is not 9.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "The all-9s case",
            text: "If every digit is 9, the loop never returns: each cell becomes 0, then digits[0] = 1 and a 0 is appended, turning [9, 9] into [1, 0, 0]. That is the only time the array grows.",
          },
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 0, 0],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "[2, 0, 0]", sub: "199 + 1 = 200" },
          ],
        },
      ],
    },
  ],
};
