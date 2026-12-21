import type { Lesson } from "../../lib/types";

export const stringToIntegerAtoi: Lesson = {
  question: 8,
  statement:
    "Implement `myAtoi(s)` to convert a string into a 32-bit signed integer: skip leading spaces, read an optional `+` or `-`, then read digits until something else appears. If no digits were read return `0`, and clamp the result into `[-2^31, 2^31 - 1]`.",
  example: {
    input: 's = "42"',
    output: "42",
    explanation: "No spaces, no sign, both characters are digits - the value is 42, already inside the 32-bit range.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "regex",
      name: "Regex + int",
      tagline: "Let one regular expression find spaces, sign and digits, then convert and clamp.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "match = re.match(r'^\\s*([+-]?\\d+)', s)",
        "if match is None: return 0",
        "value = int(match.group(1))",
        "return max(-2**31, min(value, 2**31 - 1))",
      ],
      code: `import re

def my_atoi(s):
    match = re.match(r'^\\s*([+-]?\\d+)', s)
    if not match:
        return 0
    value = int(match.group(1))
    return max(-2**31, min(value, 2**31 - 1))`,
      steps: [
        {
          title: "One regex does all three phases",
          body:
            "`^\\s*` skips leading spaces, `[+-]?` takes at most one sign, and `\\d+` grabs the longest run of digits. For `s = \"42\"` the first two match nothing and the digit run is `\"42\"`.\n\n`re.match` anchors at the start, so text later in the string can never sneak in.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active", 1: "active" },
              caption: "\\d+ matched both digits",
            },
            {
              kind: "vars",
              label: "regex",
              items: [
                { name: "pattern", value: "^\\s*([+-]?\\d+)" },
                { name: "group(1)", value: '"42"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "A match → skip the zero return",
          body:
            "The match object is not `None`, so `return 0` is skipped. With `s = \"words and 987\"` the pattern would fail at position 0 and the function would return 0 instead.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
            },
            {
              kind: "vars",
              items: [
                { name: "match", value: '"42"', state: "found" },
                { name: "match is None", value: "False" },
              ],
            },
          ],
        },
        {
          title: 'Convert: int("42") = 42',
          body:
            "`int` turns the captured digit string into 42. At this point the value can be arbitrarily large - Python integers never overflow - so the range check is still needed.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "value", value: "42", state: "found" }] },
          ],
        },
        {
          title: "Clamp: 2147483648 is too big",
          body:
            "The 32-bit range is `[-2**31, 2**31 - 1]`. A value above the top is replaced by `INT_MAX`.\n\nCompute the ceiling first: `2^31 - 1 = 2147483647`, then `min(2147483648, 2147483647)` picks the smaller one.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "the ceiling",
              left: "2^31",
              op: "−",
              right: "1",
              result: "2147483647",
            },
            {
              kind: "vars",
              label: "value = 2147483648",
              items: [
                { name: "value", value: "2147483648", state: "active" },
                { name: "min(value, INT_MAX)", value: "2147483647", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Clamp: −2147483649 is too small",
          body:
            "The same idea at the bottom: `max(-2**31, value)` lifts anything below `INT_MIN` up to -2147483648. Without it the answer would not fit in 32 bits.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "one below the floor",
              left: "−2147483648",
              op: "−",
              right: "1",
              result: "−2147483649",
              verdict: "too-small",
              verdictText: "below INT_MIN → clamp to −2147483648",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "−2147483649", state: "active" },
                { name: "max(INT_MIN, value)", value: "−2147483648", state: "found" },
              ],
            },
          ],
        },
        {
          title: "42 is inside → return 42",
          body:
            "42 sits between the bounds unchanged: `max(-2**31, min(42, 2**31 - 1)) = 42`.\n\nThe regex approach is short, but it copies the whole string and trusts `int` to handle every edge case.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "value", value: "42" },
                { name: "INT_MIN", value: "−2147483648" },
                { name: "INT_MAX", value: "2147483647" },
                { name: "inside", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "42" },
          ],
        },
      ],
    },
    {
      id: "scan-slice",
      name: "Scan + slice",
      tagline: "Walk the string by hand: spaces, sign, digits - then slice the digit run and convert it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "i = 0",
        "while i < n and s[i] == ' ': i += 1",
        "sign = 1; if s[i] in '+-': sign = ±1; i += 1",
        "start = i",
        "while i < n and s[i].isdigit(): i += 1",
        "if start == i: return 0",
        "value = sign * int(s[start:i])",
        "return max(-2**31, min(value, 2**31 - 1))",
      ],
      code: `def my_atoi(s):
    i, n = 0, len(s)
    while i < n and s[i] == ' ':
        i += 1
    sign = 1
    if i < n and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    start = i
    while i < n and s[i].isdigit():
        i += 1
    if start == i:
        return 0
    value = sign * int(s[start:i])
    return max(-2**31, min(value, 2**31 - 1))`,
      steps: [
        {
          title: "Skip spaces: '4' is not a space",
          body:
            "`i` starts at 0 and only advances while the character is a space. `s[0] = '4'`, so the loop body never runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "s[0]", value: "'4'" }] },
          ],
        },
        {
          title: "No sign → sign = +1",
          body:
            "`s[0]` is neither `'+'` nor `'-'`, so the sign stays 1 and `i` does not move. For `\"-42\"` this branch would set `sign = -1` and advance `i`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sign", value: "1" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "start marks where digits begin",
          body:
            "`start = i = 0` is a bookmark. After scanning digits we can slice `s[start:i]` without recounting anything.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "start", value: "0" }] },
          ],
        },
        {
          title: "s[0] = '4' is a digit → i = 1",
          body: "The inner loop checks `isdigit()` for each character and advances. First digit consumed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "s[1] = '2' is a digit → i = 2",
          body: "Second digit consumed. Now `i = 2` has reached the end of the string.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "start ≠ i → digits exist",
          body:
            "The scan ends at `i = 2`. Since `start = 0` and `i = 2` differ, the string did contain digits and `return 0` is skipped.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "i", value: "2" },
                { name: "start == i", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Slice s[0:2] = '42' → value = 42",
          body:
            "The slice between the bookmark and the scan end is exactly the digit run. `int('42') = 42`, and the sign multiplies it: `1 * 42 = 42`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
              caption: "s[start:i]",
            },
            { kind: "calc", left: "1", op: "×", right: "42", result: "42" },
            { kind: "vars", items: [{ name: "slice", value: '"42"' }] },
          ],
        },
        {
          title: "Clamp and return",
          body:
            "For `\"-91283472332\"` the parsed value is -91283472332, far below `INT_MIN`, so `max(-2**31, ...)` returns -2147483648. For our input 42 nothing changes.\n\nThe final `return` is the clamped value.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              label: "clamp(-91283472332)",
              items: [
                { name: "value", value: "−91283472332" },
                { name: "INT_MIN", value: "−2147483648" },
                { name: "returned", value: "−2147483648", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "42" },
          ],
        },
      ],
    },
    {
      id: "digit-guard",
      name: "Digit-by-digit with overflow guard",
      tagline: "Accumulate the number one digit at a time - and check the next digit still fits before adding it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "skip leading spaces",
        "sign = +1 or -1; consume one sign",
        "result = 0",
        "while s[i] is a digit:",
        "    digit = int(s[i])",
        "    if result > (INT_MAX - digit) // 10:",
        "        return INT_MAX if sign > 0 else INT_MIN",
        "    result = result * 10 + digit",
        "    i += 1",
        "return sign * result",
      ],
      code: `def my_atoi(s):
    INT_MAX, INT_MIN = 2**31 - 1, -2**31
    i, n = 0, len(s)
    while i < n and s[i] == ' ':
        i += 1
    sign = 1
    if i < n and s[i] in '+-':
        sign = -1 if s[i] == '-' else 1
        i += 1
    result = 0
    while i < n and s[i].isdigit():
        digit = int(s[i])
        if result > (INT_MAX - digit) // 10:
            return INT_MAX if sign == 1 else INT_MIN
        result = result * 10 + digit
        i += 1
    return sign * result`,
      steps: [
        {
          title: "Skip spaces",
          body:
            "`i = 0` and `s[0] = '4'` is not a space, so `i` stays 0. From here on the string is read left to right exactly once.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "n", value: "2" }] },
          ],
        },
        {
          title: "Read the sign: '4' is not + or −",
          body:
            "Only one sign character is allowed, and only before the digits. Here it is absent, so `sign = 1` and `i` is unchanged.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sign", value: "1" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "result = 0",
          body:
            "The accumulator starts empty. `INT_MAX = 2^31 - 1 = 2147483647` is the ceiling it must never pass.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "INT_MAX", value: "2147483647" },
              ],
            },
          ],
        },
        {
          title: "Digit 4: is there room for one more digit?",
          body:
            "Before adding a digit, check `result > (INT_MAX - digit) // 10`. If that is true, `result * 10 + digit` would overflow.\n\nCompute it: `(2147483647 - 4) // 10 = 214748364`. `0 > 214748364` is false - safe to add.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "INT_MAX − digit",
              left: "2147483647",
              op: "−",
              right: "4",
              result: "2147483643",
            },
            { kind: "calc", label: "then // 10", left: "2147483643", op: "//", right: "10", result: "214748364" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "limit", value: "214748364" },
                { name: "result > limit", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Add the digit: 0×10 + 4 = 4",
          body: "The guarded update runs: `result = result * 10 + digit`, then `i` advances.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0 × 10", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "result", value: "4" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "Digit 2: check again",
          body:
            "`(2147483647 - 2) // 10 = 214748364`, and `4 > 214748364` is false. Still safe.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "INT_MAX − digit",
              left: "2147483647",
              op: "−",
              right: "2",
              result: "2147483645",
            },
            { kind: "calc", label: "then // 10", left: "2147483645", op: "//", right: "10", result: "214748364" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4" },
                { name: "limit", value: "214748364" },
                { name: "result > limit", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Add: 4×10 + 2 = 42; i = 2 → done",
          body:
            "`result = 42` and `i` reaches the end, so the loop stops. The answer is `sign * result`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "2"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "4 × 10", op: "+", right: "2", result: "42" },
            { kind: "vars", items: [{ name: "result", value: "42" }, { name: "i", value: "2" }] },
          ],
        },
        {
          title: "The guard in action: 2147483648",
          body:
            "Same check on a string that overflows. After nine digits `result = 214748364`, and digit `8` needs `(2147483647 - 8) // 10 = 214748363`.\n\nNow `214748364 > 214748363` is true → return `INT_MAX` instead of wrapping to a negative number.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "1", "4", "7", "4", "8", "3", "6", "4", "8"],
              states: { 9: "active" },
            },
            {
              kind: "calc",
              label: "INT_MAX − digit",
              left: "2147483647",
              op: "−",
              right: "8",
              result: "2147483639",
            },
            { kind: "calc", label: "then // 10", left: "2147483639", op: "//", right: "10", result: "214748363" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "214748364" },
                { name: "limit", value: "214748363" },
                { name: "result > limit", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return sign × result",
          body:
            "For `\"42\"`: `1 * 42 = 42`. Every character is visited once and only a handful of integers are stored - O(n) time, O(1) space.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "42", result: "42" },
            { kind: "answer", label: "return", value: "42", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
