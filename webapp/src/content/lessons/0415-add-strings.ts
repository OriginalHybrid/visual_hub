import type { Lesson } from "../../lib/types";

export const addStrings: Lesson = {
  question: 415,
  statement:
    "Given two non-negative integers `num1` and `num2` represented as strings, return their sum as a string. You may not convert the inputs to integers directly or use any big-integer library - each string can be 10⁴ digits long.",
  example: {
    input: 'num1 = "11", num2 = "123"',
    output: '"134"',
    explanation: "11 + 123 = 134 - add the digits column by column, right to left, carrying as usual.",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "pad-and-add",
      name: "Pad, reverse, add columns",
      tagline: "Make both strings equal length, reverse them, then add position i with a carry.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "length = max(len(num1), len(num2))",
        "a = num1.zfill(length)[::-1]",
        "b = num2.zfill(length)[::-1]",
        "res, carry = '', 0",
        "for i in range(length):",
        "    total = int(a[i]) + int(b[i]) + carry",
        "    res += str(total % 10)",
        "    carry = total // 10",
        "if carry:",
        "    res += '1'",
        "return res[::-1]",
      ],
      code: `def add_strings(num1, num2):
    length = max(len(num1), len(num2))
    a = num1.zfill(length)[::-1]
    b = num2.zfill(length)[::-1]
    res, carry = '', 0
    for i in range(length):
        total = int(a[i]) + int(b[i]) + carry
        res += str(total % 10)
        carry = total // 10
    if carry:
        res += '1'
    return res[::-1]`,
      steps: [
        {
          title: "Pad to the same length",
          body:
            "`length = max(2, 3) = 3`. `zfill(3)` adds zeros on the left until both strings are 3 characters: `\"11\"` becomes `\"011\"` and `\"123\"` stays `\"123\"`.\n\nNow every column exists in both strings - no index checks are needed later.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "num1 (padded)", chars: true, values: ["0", "1", "1"] },
            { kind: "array", label: "num2 (padded)", chars: true, values: ["1", "2", "3"] },
            { kind: "vars", items: [{ name: "length", value: "3" }] },
          ],
        },
        {
          title: "Reverse: index 0 is the ones column",
          body:
            "`[::-1]` flips both strings: `a = \"110\"` and `b = \"321\"`. From now on `a[i]` and `b[i]` are digits of the same column, and the carry flows from index `i` to `i + 1`.\n\nAdding right to left has become adding left to right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "a = num1[::-1]", chars: true, values: ["1", "1", "0"], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "b = num2[::-1]", chars: true, values: ["3", "2", "1"], pointers: [{ name: "i", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "i = 0: 1 + 3",
          body:
            "First column: `int(a[0]) = 1` and `int(b[0]) = 3`, with `carry = 0`. Compute `1 + 3 = 4`, then fold in the carry: `4 + 0 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["3", "2", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "0 (carry)", result: "4" },
          ],
        },
        {
          title: "Write 4, carry 0",
          body:
            "`total % 10 = 4 % 10 = 4` is the digit of this column, appended to `res` - which is built from the ones column upward. `total // 10 = 0`, so nothing carries into the next column.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "10", result: "4" },
            { kind: "calc", left: "4", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "res (least significant first)", chars: true, values: ["4"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: 1 + 2",
          body:
            "Second column: `a[1] = 1`, `b[1] = 2`, carry is still 0. `1 + 2 = 3`, then `3 + 0 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["3", "2", "1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "0 (carry)", result: "3" },
          ],
        },
        {
          title: "Write 3, carry 0",
          body:
            "Append `3 % 10 = 3`; the carry stays `3 // 10 = 0`. In reverse order `res` is now `\"43\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "res", chars: true, values: ["4", "3"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 2: 0 + 1",
          body:
            "Last column: `a[2] = 0` (the padding zero) and `b[2] = 1`. `0 + 1 = 1`, and with the carry `1 + 0 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "b",
              chars: true,
              values: ["3", "2", "1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "0 (carry)", result: "1" },
          ],
        },
        {
          title: "Write 1, carry 0",
          body:
            "Append `1`; the loop is done with `res = \"431\"` and `carry = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "res", chars: true, values: ["4", "3", "1"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "carry = 0 → no extra digit",
          body:
            "`if carry:` is False, so `res` is not extended. With `\"99\" + \"1\"` it would be: 9 + 1 writes `0` and carries 1, then 9 + 0 + 1 writes `0` and carries 1 again, and the leftover carry appends `1` → `\"001\"`, which reverses to `\"100\"`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "carry", value: "0" }, { name: "if carry", value: "False" }] },
            { kind: "array", label: "res", chars: true, values: ["4", "3", "1"] },
          ],
        },
        {
          title: "Reverse → 134",
          body:
            "`res[::-1]` turns `\"431\"` into `\"134\"` - digits were collected from the ones column up, so the final string must be reversed.\n\nCost: `res += ...` copies the string on every iteration → O(n²) time. The next approach appends to a list instead.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "res reversed", chars: true, values: ["1", "3", "4"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: '"134"', sub: "11 + 123 · O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-carry",
      name: "Digit-by-digit carry",
      tagline: "Two pointers walk both strings from the right; a single carry variable remembers the overflow.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "i, j, carry = len(num1) - 1, len(num2) - 1, 0",
        "digits = []",
        "while i >= 0 or j >= 0 or carry:",
        "    a = int(num1[i]) if i >= 0 else 0",
        "    b = int(num2[j]) if j >= 0 else 0",
        "    total = a + b + carry",
        "    digits.append(str(total % 10))",
        "    carry = total // 10",
        "    i, j = i - 1, j - 1",
        "return ''.join(reversed(digits))",
      ],
      code: `def add_strings(num1, num2):
    i, j, carry = len(num1) - 1, len(num2) - 1, 0
    digits = []
    while i >= 0 or j >= 0 or carry:
        a = int(num1[i]) if i >= 0 else 0
        b = int(num2[j]) if j >= 0 else 0
        total = a + b + carry
        digits.append(str(total % 10))
        carry = total // 10
        i, j = i - 1, j - 1
    return ''.join(reversed(digits))`,
      steps: [
        {
          title: "Pointers on the last digit",
          body:
            "No padding this time: `i` starts at the end of `num1` (index 1) and `j` at the end of `num2` (index 2) - the ones column of both numbers. `carry` starts at 0.\n\nWhen one pointer runs out, that number's missing digit is simply treated as 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "num1", chars: true, values: ["1", "1"], pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "num2", chars: true, values: ["1", "2", "3"], pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "carry", value: "0" }] },
          ],
        },
        {
          title: "Column 0: 1 + 3 + 0",
          body:
            "Read the digits under the pointers: `a = num1[1] = 1` and `b = num2[2] = 3`. Then `total = a + b + carry`: `1 + 3 = 4`, and `4 + 0 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "1"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "2", "3"],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "3" }, { name: "carry", value: "0" }] },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "0", result: "4" },
          ],
        },
        {
          title: "Write 4, carry 0, shift",
          body:
            "`digits.append(str(4 % 10))` stores `\"4\"`, then `carry = 4 // 10 = 0`. Finally both pointers move one place left: `i = 0`, `j = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "digits", chars: true, values: ["4"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "1" }] },
          ],
        },
        {
          title: "Column 1: 1 + 2 + 0",
          body:
            "`a = num1[0] = 1`, `b = num2[1] = 2` → `1 + 2 = 3`, plus the carry: `3 + 0 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "2", "3"],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "Write 3, carry 0, shift",
          body:
            "Append `\"3\"` → `digits = [\"4\", \"3\"]`; carry stays 0. Pointers move to `i = -1`, `j = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "digits", chars: true, values: ["4", "3"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "i", value: "-1" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "i is out: 0 + 1 + 0",
          body:
            "`i = -1 < 0`, so the ternary gives `a = 0` - `num1` has no more digits. `b = num2[0] = 1` still exists. `0 + 1 = 1`, then `1 + 0 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "a", value: "0 (i out)" }, { name: "b", value: "1" }, { name: "carry", value: "0" }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Write 1, carry 0, shift",
          body:
            "Append `\"1\"` → `digits = [\"4\", \"3\", \"1\"]`. Pointers move to `i = -2`, `j = -1`; the carry is still 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "10", result: "0", verdictText: "carry = 0" },
            { kind: "array", label: "digits", chars: true, values: ["4", "3", "1"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "i", value: "-2" }, { name: "j", value: "-1" }] },
          ],
        },
        {
          title: "Loop guard: both out, no carry",
          body:
            "`while i >= 0 or j >= 0 or carry:` is `False or False or 0` → 0, which is falsy, so the loop stops.\n\nFor `\"99\" + \"1\"` the guard would still be True because `carry = 1` - that extra iteration is what produces the leading `1` of `\"100\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "-2" }, { name: "j", value: "-1" }, { name: "carry", value: "0" }, { name: "guard", value: "False" }] },
          ],
        },
        {
          title: "Reverse and return 134",
          body:
            "`''.join(reversed(digits))` reverses `[\"4\", \"3\", \"1\"]` into `\"134\"`.\n\nEvery digit is visited once: O(n) time, and O(n) space only for the output.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits reversed", chars: true, values: ["1", "3", "4"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: '"134"', sub: "O(n) time · O(n) output space" },
          ],
        },
      ],
    },
  ],
};
