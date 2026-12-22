import type { Lesson } from "../../lib/types";

export const addToArrayFormOfInteger: Lesson = {
  question: 989,
  statement:
    "The array `num` represents a non-negative integer digit by digit, most significant first (no leading zeros, except for the number 0 itself). Add the integer `k` to it and return the result in the same array form.",
  example: {
    input: "num = [1,2,0,0], k = 34",
    output: "[1,2,3,4]",
    explanation: "1200 + 34 = 1234, which is [1,2,3,4].",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "int-conversion",
      name: "Convert to int and back",
      tagline: "Turn the digits into one number, add k, split the total into digits.",
      time: "O(n + log k)",
      space: "O(n + log k)",
      pseudocode: [
        "value = int from digits of num",
        "total = value + k",
        "return digits of total",
      ],
      code: `def add_to_array_form(num, k):
    value = int("".join(str(d) for d in num))
    total = value + k
    return [int(d) for d in str(total)]`,
      steps: [
        {
          title: "Read the digits left to right",
          body:
            "`num` is just a base-10 number written as digits. Scanning left to right with `value = value * 10 + digit` starts at `1`.\n\nNothing about `k` matters yet - first we rebuild the number.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "value", value: "1" }] },
          ],
        },
        {
          title: "Finish the scan: value = 1200",
          body:
            "After the remaining digits: `12 → 120 → 1200`. Check the place values: `1·1000 + 2·100 + 0·10 + 0 = 1200`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "value", value: "1200", state: "found" }] },
          ],
        },
        {
          title: "Add k: 1200 + 34 = 1234",
          body:
            "Once the array is a single integer, adding `k` is one ordinary addition - no columns, no carry code.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "1200", op: "+", right: "34", result: "1234" },
            { kind: "vars", items: [{ name: "k", value: "34" }] },
          ],
        },
        {
          title: 'Back to text: "1234"',
          body:
            "`str(1234)` gives the four characters `1 2 3 4`, most significant first - exactly the order `num` used.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "1234" },
                { name: "str(total)", value: '"1234"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Each character becomes a digit",
          body: "`int(c)` for every character rebuilds the array: `[1, 2, 3, 4]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return [1,2,3,4]",
          body:
            "Correct and short - but it leans on a language that can hold a 10,000-digit integer. The next two approaches add the numbers the way you would on paper.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Huge inputs",
            text: "num can have up to 10,000 digits. Python big ints survive that; 32-bit or 64-bit integers overflow. Interviewers usually want the digit-by-digit version.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[1,2,3,4]", sub: "1200 + 34 = 1234" },
          ],
        },
      ],
    },
    {
      id: "schoolbook",
      name: "Column addition",
      tagline: "Align k's digits with the end of num and add column by column, carrying as usual.",
      time: "O(n + log k)",
      space: "O(n)",
      pseudocode: [
        "digits = digits of k",
        "i, j = last index of num, last index of digits",
        "carry, out = 0, []",
        "while i >= 0 or j >= 0 or carry:",
        "    a = num[i] if i >= 0 else 0",
        "    b = digits[j] if j >= 0 else 0",
        "    total = a + b + carry",
        "    out.append(total % 10)",
        "    carry = total // 10",
        "    i -= 1; j -= 1",
        "return reverse(out)",
      ],
      code: `def add_to_array_form(num, k):
    digits = [int(d) for d in str(k)]
    i, j = len(num) - 1, len(digits) - 1
    carry, out = 0, []
    while i >= 0 or j >= 0 or carry:
        a = num[i] if i >= 0 else 0
        b = digits[j] if j >= 0 else 0
        total = a + b + carry
        out.append(total % 10)
        carry = total // 10
        i -= 1
        j -= 1
    return out[::-1]`,
      steps: [
        {
          title: "Line up on the right",
          body:
            "Write `k`'s digits as `[3, 4]`. Addition starts at the **ones** column: `i` on the last digit of `num`, `j` on the last digit of `digits`, `carry = 0`.\n\n`out` collects digits least-significant first, so it will be reversed at the end.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "digits of k",
              values: [3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "0" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Ones column: 0 + 4 + 0",
          body:
            "`a = num[3] = 0`, `b = digits[1] = 4`, `carry = 0`. Add the three pieces: `0 + 4 + 0 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "digits of k",
              values: [3, 4],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "a + b + carry", left: "0 + 4", op: "+", right: "0", result: "4" },
          ],
        },
        {
          title: "Write 4, carry 0",
          body:
            "`4 % 10 = 4` goes into `out`; `4 // 10 = 0` is the new carry. Move both pointers one column left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "digits of k",
              values: [3, 4],
              states: { 1: "visited" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "[4]" },
                { name: "carry", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Tens column: 0 + 3 + 0",
          body: "`a = num[2] = 0`, `b = digits[0] = 3`, carry is still 0 → total `3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "digits of k",
              values: [3, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "a + b + carry", left: "0 + 3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "Write 3 - k is used up",
          body:
            "`out = [4, 3]` and `j` becomes -1. From here on `b` defaults to 0, and only `num`'s leftover digits and the carry matter.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "digits of k",
              values: [3, 4],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: "[4, 3]" },
                { name: "j", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Leftover digit: 2",
          body: "`i = 1`: `a = 2`, `b = 0` (default), carry 0 → `2`. `out = [4, 3, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "a + b + carry", left: "2 + 0", op: "+", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "out", value: "[4, 3, 2]" }] },
          ],
        },
        {
          title: "Last digit: 1 → loop ends",
          body:
            "`i = 0`: `1 + 0 + 0 = 1`, so `out = [4, 3, 2, 1]`. After the decrement `i` is -1, and with `j < 0` and `carry = 0` all three loop conditions are false.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "a + b + carry", left: "1 + 0", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "out", value: "[4, 3, 2, 1]" },
                { name: "carry", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Reverse → [1,2,3,4]",
          body:
            "`out` was built from the ones column up, so reverse it to get the normal most-significant-first order.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "out (ones first)",
              values: [4, 3, 2, 1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "[1,2,3,4]", sub: "reversed(out)" },
          ],
        },
      ],
    },
    {
      id: "carry-in-place",
      name: "Carry in place",
      tagline: "Start at the last digit with carry = k and fold the carry left; prepend only if digits remain.",
      time: "O(n + log k)",
      space: "O(1) extra",
      pseudocode: [
        "i, carry = len(num) - 1, k",
        "while i >= 0 and carry:",
        "    carry, num[i] = divmod(num[i] + carry, 10)",
        "    i -= 1",
        "while carry:",
        "    carry, digit = divmod(carry, 10)",
        "    num.insert(0, digit)",
        "return num",
      ],
      code: `def add_to_array_form(num, k):
    i, carry = len(num) - 1, k
    while i >= 0 and carry:
        carry, num[i] = divmod(num[i] + carry, 10)
        i -= 1
    while carry:
        carry, digit = divmod(carry, 10)
        num.insert(0, digit)
    return num`,
      steps: [
        {
          title: "Start at the last digit with carry = 34",
          body:
            "There is no need to reverse anything: walk `i` from the end of `num` and keep `carry = k`. Each column folds the carry into the digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "carry", value: "34", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Add: 0 + 34 = 34",
          body:
            "`num[3] = 0` plus the carry `34` is `34` - a two-digit number, so it cannot stay in one cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 0],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "34", result: "34" },
          ],
        },
        {
          title: "divmod(34, 10) → 3 and 4",
          body:
            "`34 = 3·10 + 4`: the remainder `4` is the new digit, the quotient `3` becomes the carry.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "34 // 10", value: "3 → carry", state: "active" },
                { name: "34 % 10", value: "4 → digit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num becomes [1,2,0,4]",
          body: "Store the digit in the cell and move left: `i = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 4],
              states: { 2: "active", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "carry", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Add: 0 + 3 = 3",
          body: "The next cell is `0` and the carry is `3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 0, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "divmod(3, 10) → 0 and 3",
          body: "`3 // 10 = 0`, `3 % 10 = 3`. The carry is gone, so the loop stops after writing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "3 // 10", value: "0 → carry", state: "muted" },
                { name: "3 % 10", value: "3 → digit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "num becomes [1,2,3,4]",
          body:
            "Write `3` at index 2. The remaining digits `1` and `2` are untouched - no carry ever reaches them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 3, 4],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "carry = 0 → return [1,2,3,4]",
          body:
            "The first loop ends. The second loop (`while carry`) never runs here, but it matters when `k` has more digits than `num`: with `num = [0]` and `k = 23` it writes `3`, then prepends `2` → `[2, 3]`.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why O(1) extra space",
            text: "Everything is done inside num - no reversed copy, no out array. Only the leftover digits of the carry are inserted at the front.",
          },
          visual: [
            {
              kind: "array",
              label: "num",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,3,4]", sub: "1200 + 34 = 1234" },
          ],
        },
      ],
    },
  ],
};
