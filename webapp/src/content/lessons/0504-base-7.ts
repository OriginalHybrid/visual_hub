import type { Lesson } from "../../lib/types";

export const base7: Lesson = {
  question: 504,
  statement:
    "Given an integer `num`, return a string of its base 7 representation. Digits run 0-6, and negative numbers keep a leading minus sign (`-7` becomes `-10`).",
  example: {
    input: "num = 100",
    output: '"202"',
    explanation: "100 = 2·49 + 0·7 + 2 = 98 + 0 + 2.",
  },
  tags: ["Math", "String", "Recursion"],
  approaches: [
    {
      id: "place-values",
      name: "Read place values",
      tagline: "Find the largest power of 7, then read one digit per place, left to right.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'if num == 0: return "0"',
        'sign = "-" if num < 0 else ""',
        "num = abs(num)",
        "power = 1",
        "while power * 7 <= num:",
        "    power *= 7",
        'digits = ""',
        "while power:",
        "    digits += str(num // power)",
        "    num %= power",
        "    power //= 7",
        "return sign + digits",
      ],
      code: `def convert_to_base7(num):
    if num == 0:
        return "0"
    sign = "-" if num < 0 else ""
    num = abs(num)
    power = 1
    while power * 7 <= num:
        power *= 7
    digits = ""
    while power:
        digits += str(num // power)
        num %= power
        power //= 7
    return sign + digits`,
      steps: [
        {
          title: "Zero and the sign first",
          body:
            "Base 7 is place value with powers 1, 7, 49, 343, … - each position is worth 7× the one to its right. So the plan is: find the highest power that fits, then read off one digit per power.\n\n`num = 100` is not 0 and not negative, so no early return and no minus sign.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "powers of 7",
              values: [343, 49, 7, 1],
              caption: "343 is too big for 100 - we will start at the 49s place",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "100" },
                { name: "sign", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Grow power: 1 → 7 → 49",
          body:
            "Multiply by 7 while the result still fits: `1·7 = 7` ≤ 100, `7·7 = 49` ≤ 100, but `49·7 = 343` > 100. The loop stops with `power = 49`.\n\nThat is the most significant digit's place.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "7", result: "7", verdictText: "7 ≤ 100 - keep going" },
            { kind: "calc", left: "7", op: "×", right: "7", result: "49", verdictText: "49 ≤ 100 - keep going" },
            {
              kind: "calc",
              left: "49",
              op: "×",
              right: "7",
              result: "343",
              verdict: "too-big",
              verdictText: "343 > 100 - stop",
            },
            { kind: "vars", items: [{ name: "power", value: "49", state: "found" }] },
          ],
        },
        {
          title: "First digit: 100 // 49 = 2",
          body:
            "How many 49s fit in 100? Compute `100 // 49 = 2`, and the leftover is `100 % 49 = 2`.\n\nAppend the digit: `digits = \"2\"`. Then drop to the next place, `49 // 7 = 7`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "100", op: "//", right: "49", result: "2" },
            { kind: "calc", left: "100", op: "%", right: "49", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"2"', state: "new" },
                { name: "num", value: "2" },
                { name: "power", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Second digit: 2 // 7 = 0",
          body:
            "No 7s fit into 2: `2 // 7 = 0`, leftover `2 % 7 = 2`. The zero still has to be written - it is a real digit.\n\n`digits = \"20\"`, `power = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "7", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "7", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"20"', state: "new" },
                { name: "num", value: "2" },
                { name: "power", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last digit: 2 // 1 = 2",
          body:
            "At `power = 1`: `2 // 1 = 2` and `2 % 1 = 0`. `digits = \"202\"`.\n\nThe next power is 0, so the loop ends - there is nothing left to read.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"202"', state: "found" },
                { name: "power", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Return "202"',
          body:
            "Read the digits with their place values: `2·49 + 0·7 + 2·1 = 98 + 0 + 2 = 100` - it round-trips.\n\nThe number of digits is O(log₇ n), so the time is O(log n).",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"202"',
              sub: "2·49 + 0·7 + 2 = 100",
            },
          ],
        },
      ],
    },
    {
      id: "recursive",
      name: "Recursion",
      tagline: "Everything before the last digit is just the base-7 of num // 7 - recurse on it.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'if num < 0: return "-" + convert(-num)',
        "if num < 7: return str(num)",
        "return convert(num // 7) + str(num % 7)",
      ],
      code: `def convert_to_base7(num):
    if num < 0:
        return "-" + convert_to_base7(-num)
    if num < 7:
        return str(num)
    return convert_to_base7(num // 7) + str(num % 7)`,
      steps: [
        {
          title: "100 is not a single digit → split",
          body:
            "The last base-7 digit of `num` is `num % 7`; everything before it is the base 7 of `num // 7`. So compute the two parts, then let recursion handle the prefix.\n\n`100 // 7 = 14` and `100 % 7 = 2`, so `convert(100) = convert(14) + \"2\"`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "convert(100)", args: "num = 100", state: "active" }],
            },
            { kind: "calc", left: "100", op: "//", right: "7", result: "14" },
            { kind: "calc", left: "100", op: "%", right: "7", result: "2" },
          ],
        },
        {
          title: "Recurse on 14",
          body:
            "`convert(14)`: `14 // 7 = 2` and `14 % 7 = 0` → `convert(2) + \"0\"`.\n\nThe outer call waits at the bottom of the frames while the inner one runs.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(14)", args: "num = 14", state: "active" },
                { name: "convert(100)", args: "waiting for convert(14)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "14", op: "//", right: "7", result: "2" },
            { kind: "calc", left: "14", op: "%", right: "7", result: "0" },
          ],
        },
        {
          title: 'Base case: convert(2) = "2"',
          body:
            '2 < 7, so no more recursion - this call returns the single digit "2".\n\nEvery frame above can now finish, one by one.',
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(2)", args: "num = 2", state: "returning" },
                { name: "convert(14)", state: "waiting" },
                { name: "convert(100)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: '"2"', state: "found" }] },
          ],
        },
        {
          title: 'Unwind: "2" + "0" = "20"',
          body:
            '`convert(14)` receives "2" from the call it made and appends its own digit 0: `"2" + "0" = "20"`.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "convert(14)", state: "returning" },
                { name: "convert(100)", state: "waiting" },
              ],
            },
            { kind: "calc", left: '"2"', op: "+", right: '"0"', result: '"20"' },
          ],
        },
        {
          title: 'Unwind: "20" + "2" = "202"',
          body:
            'The outermost call finishes: `"20" + "2" = "202"`.\n\nRecursion depth equals the number of digits, O(log n).',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "convert(100)", state: "returning" }],
            },
            { kind: "calc", left: '"20"', op: "+", right: '"2"', result: '"202"' },
            {
              kind: "answer",
              label: "return",
              value: '"202"',
              sub: "O(log n) time · O(log n) stack",
            },
          ],
        },
      ],
    },
    {
      id: "divmod",
      name: "Repeated divmod",
      tagline: "Peel off num % 7, prepend it, divide by 7 - until nothing is left.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'if num == 0: return "0"',
        'if num < 0: return "-" + convert(-num)',
        'digits = ""',
        "while num:",
        "    rem = num % 7",
        "    digits = str(rem) + digits",
        "    num //= 7",
        "return digits",
      ],
      code: `def convert_to_base7(num):
    if num == 0:
        return "0"
    if num < 0:
        return "-" + convert_to_base7(-num)
    digits = ""
    while num:
        rem = num % 7
        digits = str(rem) + digits
        num //= 7
    return digits`,
      steps: [
        {
          title: "Start with an empty digit string",
          body:
            "`100` is not 0 and not negative, so both early returns are skipped.\n\nThe loop peels off the least significant digit first - that is why each new digit is prepended, not appended.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "100" },
                { name: "digits", value: '""' },
              ],
            },
          ],
        },
        {
          title: "100 % 7 = 2",
          body:
            "Compute the remainder first: `100 % 7 = 2`. It is the rightmost digit of the answer, since 100 = 14·7 + 2.\n\nNothing is written to digits yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "100", op: "%", right: "7", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "rem", value: "2", state: "new" },
                { name: "digits", value: '""' },
              ],
            },
          ],
        },
        {
          title: 'Prepend "2", then drop a factor of 7',
          body:
            'Now act on it: `digits = "2" + "" = "2"` - the digit goes on the left.\n\nThen shrink the number: `100 // 7 = 14`.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits (left to right)",
              chars: true,
              values: ["2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "100", op: "//", right: "7", result: "14" },
            { kind: "vars", items: [{ name: "num", value: "14" }] },
          ],
        },
        {
          title: "14 % 7 = 0",
          body: "Next remainder: `14 % 7 = 0` - the middle digit is a zero.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "14", op: "%", right: "7", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "rem", value: "0", state: "new" },
                { name: "digits", value: '"2"' },
              ],
            },
          ],
        },
        {
          title: 'Prepend "0": digits = "02"',
          body:
            '`digits = "0" + "2" = "02"`, then `14 // 7 = 2`.\n\nThe zero lands on the left of the existing digits, exactly where it belongs.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["0", "2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "14", op: "//", right: "7", result: "2" },
            { kind: "vars", items: [{ name: "num", value: "2" }] },
          ],
        },
        {
          title: "2 % 7 = 2",
          body: "Last remainder: `2 % 7 = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "%", right: "7", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "rem", value: "2", state: "new" },
                { name: "digits", value: '"02"' },
              ],
            },
          ],
        },
        {
          title: 'Prepend "2" → num becomes 0',
          body:
            '`digits = "2" + "02" = "202"`, and `2 // 7 = 0` - the while loop stops because num is 0.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["2", "0", "2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "//", right: "7", result: "0" },
            { kind: "vars", items: [{ name: "num", value: "0", state: "muted" }] },
          ],
        },
        {
          title: 'Return "202"',
          body:
            "The loop ran 3 times - once per digit. Each pass does one remainder and one division, so the cost is O(log₇ n) time and O(log n) space for the digits.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"202"',
              sub: "O(log n) time · O(log n) space",
            },
          ],
        },
      ],
    },
  ],
};
