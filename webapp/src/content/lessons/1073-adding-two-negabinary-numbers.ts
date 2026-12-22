import type { Lesson } from "../../lib/types";

export const addingTwoNegabinaryNumbers: Lesson = {
  question: 1073,
  statement:
    "Given two numbers in negabinary (base `−2`) as arrays `arr1` and `arr2`, most significant digit first, return their sum in negabinary. Every digit is `0` or `1`, neither input has leading zeros (except `[0]`), and the result must have no leading zeros either.",
  example: {
    input: "arr1 = [1,1,1,1,1], arr2 = [1,0,1]",
    output: "[1,0,0,0,0]",
    explanation:
      "[1,1,1,1,1] is 16 − 8 + 4 − 2 + 1 = 11 and [1,0,1] is 4 + 1 = 5; 11 + 5 = 16 = [1,0,0,0,0].",
  },
  tags: ["Array", "Math", "Bit Manipulation"],
  approaches: [
    {
      id: "convert-add-convert",
      name: "Convert, add, convert back",
      tagline: "Read both arrays as ordinary integers, add them, then peel digits off the sum to rebuild negabinary.",
      time: "O(n²) with big ints",
      space: "O(n)",
      pseudocode: [
        "read arr1: value = value*(−2) + bit for each bit",
        "read arr2 the same way",
        "total = value1 + value2",
        "while total:",
        "    digit = total % 2",
        "    total = (total − digit) // −2",
        "return digits reversed",
      ],
      code: `def add_negabinary(arr1, arr2):
    def to_int(bits):
        value = 0
        for bit in bits:
            value = value * (-2) + bit
        return value

    def to_negabinary(n):
        digits = []
        while n:
            digits.append(n % 2)
            n = (n - n % 2) // -2
        return digits[::-1] or [0]

    return to_negabinary(to_int(arr1) + to_int(arr2))`,
      steps: [
        {
          title: "Read arr1 in base −2",
          body:
            "Negabinary is binary with a twist: place `k` is worth `(−2)^k`, so the values go 1, −2, 4, −8, 16 - the sign flips at every step.\n\nHorner's rule folds the digits left to right with `value = value·(−2) + bit`. Folding `1,1,1,1,1` from 0 gives 11.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              indexLabels: ["16", "−8", "4", "−2", "1"],
              caption: "the small number under each digit is its place value",
            },
            { kind: "calc", label: "value", left: "16 − 8 + 4 − 2", op: "+", right: "1", result: "11" },
          ],
        },
        {
          title: "Read arr2: 101 → 5",
          body:
            "The same fold on `arr2 = [1,0,1]`. Its place values are 4, −2, 1 and the middle digit 0 contributes nothing.\n\n`4 + 0 + 1 = 5`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 1: "muted" },
              indexLabels: ["4", "−2", "1"],
            },
            { kind: "calc", label: "value", left: "4 + 0", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Add the values: 11 + 5",
          body:
            "Both arrays are plain integers now, so ordinary addition applies: `11 + 5 = 16`.\n\nBut the answer must be negabinary again, so 16 has to be rebuilt from the place values 16, −8, 4, −2, 1.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            { kind: "array", label: "arr1", values: [1, 1, 1, 1, 1], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "array", label: "arr2", values: [1, 0, 1], states: { 0: "found", 1: "muted", 2: "found" } },
            { kind: "calc", label: "total", left: "11", op: "+", right: "5", result: "16" },
          ],
        },
        {
          title: "16 is even → digit 0",
          body:
            "Peel the number from the bottom: `16 % 2 = 0`, so the least significant negabinary digit is 0. Push it onto the digit stack.\n\nIn Python `% 2` is always 0 or 1, even for negative numbers - that is what keeps every digit valid.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "digit", left: "16", op: "%", right: "2", result: "0" },
            { kind: "stack", label: "digits (least significant first)", items: [{ value: "0", state: "found" }], topLabel: "newest" },
          ],
        },
        {
          title: "Remove that digit: 16 → −8",
          body:
            "Since `16 = (−2)·(−8) + 0`, the rest of the number is `(16 − 0) // −2 = −8` - negative, which is perfectly normal in base −2.\n\nThe next round works on −8.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "next n", left: "(16 − 0)", op: "//", right: "−2", result: "−8" },
            { kind: "vars", items: [{ name: "n", value: "−8", state: "active" }] },
          ],
        },
        {
          title: "−8 → digit 0, next 4",
          body:
            "`−8 % 2 = 0`, so push another 0. Then `(−8 − 0) // −2 = 4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "digit", left: "−8", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "next n", left: "(−8 − 0)", op: "//", right: "−2", result: "4" },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }], topLabel: "newest" },
          ],
        },
        {
          title: "4 → −2 → 1: two more zeros",
          body:
            "Both 4 and −2 are even, so each round produces digit 0:\n\n`4 // −2 = −2` and then `−2 // −2 = 1`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "two rounds",
              entries: [
                { key: "n = 4", value: "digit 0 → next −2" },
                { key: "n = −2", value: "digit 0 → next 1" },
              ],
            },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }], topLabel: "newest" },
          ],
        },
        {
          title: "1 is odd → digit 1",
          body:
            "`1 % 2 = 1`, push 1, and `(1 − 1) // −2 = 0` stops the loop.\n\nThe digits were produced least-significant first: `[0,0,0,0,1]`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "digit", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "next n", left: "(1 − 1)", op: "//", right: "−2", result: "0" },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }, { value: "1", state: "found" }], topLabel: "newest" },
          ],
        },
        {
          title: "Reverse → [1,0,0,0,0]",
          body:
            "Reversing gives the most-significant-first answer `[1,0,0,0,0]` = 16.\n\nIf both inputs were `[0]` the loop would never run, which is exactly why the return uses `or [0]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }, { value: "1" }] },
            { kind: "answer", label: "return", value: "[1,0,0,0,0]", sub: "the reverse of the digit stack" },
          ],
        },
      ],
    },
    {
      id: "carry-table",
      name: "Column addition with a carry table",
      tagline: "Add column by column like binary, but remember that 2 at one place equals −1 at the next one.",
      time: "O(max(m, n))",
      space: "O(max(m, n))",
      pseudocode: [
        "i, j = last indexes of arr1, arr2",
        "carry, digits = 0, []",
        "while i >= 0 or j >= 0 or carry:",
        "    total = carry + arr1[i] (if any) + arr2[j] (if any)",
        "    digit = total % 2",
        "    carry = (digit − total) // 2",
        "    digits.append(digit)",
        "drop leading zeros and reverse",
      ],
      code: `def add_negabinary(arr1, arr2):
    i, j = len(arr1) - 1, len(arr2) - 1
    carry, digits = 0, []
    while i >= 0 or j >= 0 or carry:
        total = carry
        if i >= 0:
            total += arr1[i]
            i -= 1
        if j >= 0:
            total += arr2[j]
            j -= 1
        digit = total % 2
        carry = (digit - total) // 2
        digits.append(digit)
    while len(digits) > 1 and digits[-1] == 0:
        digits.pop()
    return digits[::-1]`,
      steps: [
        {
          title: "Start at the rightmost digits",
          body:
            "Negabinary addition works column by column like binary, but the carry can be **negative**: two 1-bits in a column are worth 2, and `2 = −(−2)` means 2 here is −1 in the next column.\n\nPointers start on the last (least significant) digit of each array; the carry starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr1", values: [1, 1, 1, 1, 1], pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "arr2", values: [1, 0, 1], pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "carry", value: "0" }, { name: "digits", value: "[]" }] },
          ],
        },
        {
          title: "Rightmost column: 1 + 1 + carry 0",
          body:
            "First just compute the column total: `1 + 1 + 0 = 2`. Nothing is written yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "1 + 1", op: "+", right: "carry 0", result: "2" },
          ],
        },
        {
          title: "2 = 0 + (−2)·(−1) → digit 0",
          body:
            "Split the total: `2 % 2 = 0` is the digit, and the leftover 2 must be paid as `(−2)·carry`, so `carry = (0 − 2) // 2 = −1`.\n\nPush digit 0; the −1 is added into the next column.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "carry", left: "(2 − 0)", op: "//", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "−1", state: "active" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }], topLabel: "newest" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Next column: 1 + 0 + (−1)",
          body:
            "The carry is −1 this time. Compute the total first: `1 + 0 + (−1) = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "1 + 0", op: "+", right: "carry −1", result: "0" },
          ],
        },
        {
          title: "0 → digit 0, carry 0",
          body:
            "`0 % 2 = 0` and `(0 − 0) // 2 = 0`: nothing is written and no carry survives.\n\nBoth pointers move on.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "0", state: "muted" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }], topLabel: "newest" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Third column: 1 + 1 + 0",
          body:
            "Two more 1-bits meet: `1 + 1 + 0 = 2` - the same total as the first column.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "out", 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "total", left: "1 + 1", op: "+", right: "carry 0", result: "2" },
          ],
        },
        {
          title: "Again 2 → digit 0, carry −1",
          body:
            "The same split as before: digit 0, carry −1.\n\narr2 is exhausted now, but the carry still has to be processed.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "carry", left: "(2 − 0)", op: "//", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "−1", state: "active" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }], topLabel: "newest" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "arr2", values: [1, 0, 1], states: { 2: "out", 1: "out", 0: "out" } },
          ],
        },
        {
          title: "Only arr1 left: 1 + (−1)",
          body:
            "Compute `1 + (−1) = 0`, so digit 0 and carry 0.\n\nThe negative carry cancelled the last 1-bit exactly.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "carry −1", result: "0" },
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "0" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }], topLabel: "newest" },
          ],
        },
        {
          title: "Last column: 1 + 0",
          body:
            "`1 + 0 = 1`, so digit 1 and carry `(1 − 1) // 2 = 0`.\n\nNow `i < 0`, `j < 0` and `carry = 0` - the loop stops.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "out", 1: "out", 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "carry 0", result: "1" },
            { kind: "vars", items: [{ name: "digit", value: "1", state: "found" }, { name: "carry", value: "0" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }, { value: "1" }], topLabel: "newest" },
          ],
        },
        {
          title: "Trim and reverse",
          body:
            "The top digit is 1, so no leading zeros are dropped. Reverse the digits: `[1,0,0,0,0]`.\n\nEach column is handled once, so the cost is linear in the longer input.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }, { value: "1" }] },
            { kind: "answer", label: "return", value: "[1,0,0,0,0]", sub: "O(max(m, n)) time" },
          ],
        },
      ],
    },
    {
      id: "bit-carry",
      name: "Bit trick carry",
      tagline: "One formula does the whole split: digit = carry & 1, next carry = −(carry >> 1) - even for negative carries.",
      time: "O(max(m, n))",
      space: "O(max(m, n))",
      pseudocode: [
        "i, j = last indexes of arr1, arr2",
        "carry, digits = 0, []",
        "while i >= 0 or j >= 0 or carry:",
        "    carry += arr1[i] if i >= 0 else 0",
        "    carry += arr2[j] if j >= 0 else 0",
        "    digits.append(carry & 1)",
        "    carry = −(carry >> 1)",
        "drop leading zeros and reverse",
      ],
      code: `def add_negabinary(arr1, arr2):
    i, j = len(arr1) - 1, len(arr2) - 1
    carry, digits = 0, []
    while i >= 0 or j >= 0 or carry:
        if i >= 0:
            carry += arr1[i]
            i -= 1
        if j >= 0:
            carry += arr2[j]
            j -= 1
        digits.append(carry & 1)
        carry = -(carry >> 1)
    while len(digits) > 1 and digits[-1] == 0:
        digits.pop()
    return digits[::-1]`,
      steps: [
        {
          title: "Same columns, different split",
          body:
            "The previous approach computed the digit with `% 2` and the carry with `(digit − total) // 2`. This one keeps the running value in `carry` and uses two bit operations instead.\n\nPointers start at the right ends, carry is 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr1", values: [1, 1, 1, 1, 1], pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "arr2", values: [1, 0, 1], pointers: [{ name: "j", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "carry", value: "0" }, { name: "digits", value: "[]" }] },
          ],
        },
        {
          title: "Rightmost column: carry = 0 + 1 + 1",
          body:
            "Add the two bits into the carry first: `0 + 1 + 1 = 2`. This is the only value the next two lines look at.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "carry", left: "1 + 1", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "2 & 1 = 0 → digit 0",
          body:
            "`carry & 1` keeps only the lowest bit: `2 & 1 = 0`. That is the digit - push it.\n\nThe rest of the 2 is still owed, and the next step works out where it goes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "digit", left: "2", op: "&", right: "1", result: "0" },
            { kind: "stack", label: "digits", items: [{ value: "0", state: "found" }], topLabel: "newest" },
          ],
        },
        {
          title: "2 >> 1 = 1 → next carry −1",
          body:
            "Shifting right drops the bit we just wrote: `2 >> 1 = 1`.\n\nNegating turns the +2 owed at this place into −1 owed at the next place, because the base is −2: `−(1) = −1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "shift", left: "2", op: ">>", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "carry", value: "−(1) = −1", state: "active" }] },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Next column: −1 + 1 + 0",
          body:
            "Add the bits into the carry: `−1 + 1 + 0 = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "carry", left: "−1 + 1", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "0 & 1 = 0, −(0 >> 1) = 0",
          body:
            "Zero splits into digit 0 and carry 0. The pointers advance again.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "digit", left: "0", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "0", state: "muted" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }], topLabel: "newest" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Third column: 1 + 1 + 0 = 2",
          body:
            "Two 1-bits again: `0 + 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "arr2",
              values: [1, 0, 1],
              states: { 2: "out", 1: "out", 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "carry", left: "0 + 1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "2 → digit 0, carry −1",
          body:
            "The same pair of operations as the first column: `2 & 1 = 0` and `−(2 >> 1) = −1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "digit", left: "2", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "digit", value: "0" }, { name: "carry", value: "−1", state: "active" }] },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }], topLabel: "newest" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "arr2", values: [1, 0, 1], states: { 2: "out", 1: "out", 0: "out" } },
          ],
        },
        {
          title: "Two last columns",
          body:
            "Column 1: `−1 + 1 = 0` → digit 0, carry 0. Column 0: `0 + 1 = 1` → digit 1, carry 0.\n\nThe loop ends because both pointers and the carry are exhausted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "column 1", left: "−1 + 1", op: "+", right: "0", result: "0" },
            { kind: "calc", label: "column 0", left: "0 + 1", op: "+", right: "0", result: "1" },
            {
              kind: "array",
              label: "arr1",
              values: [1, 1, 1, 1, 1],
              states: { 4: "out", 3: "out", 2: "out", 1: "out", 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "digits", items: [{ value: "0" }, { value: "0" }, { value: "0" }, { value: "0" }, { value: "1" }], topLabel: "newest" },
          ],
        },
        {
          title: "The whole split, in a table",
          body:
            "Every carry value maps to exactly one `(digit, next carry)` pair, and the formula handles all of them - including negative values: `−1 & 1 = 1` and `−1 >> 1 = −1` because Python shifts signed integers in two's complement.\n\nReverse the digits for the answer `[1,0,0,0,0]`.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why the formula is correct",
            text: "total = digit + (−2)·carry_next, so carry_next = (digit − total)/2. With digit = total mod 2 this is −floor(total/2) = −(total >> 1).",
          },
          visual: [
            {
              kind: "hash",
              label: "carry → digit, next carry",
              entries: [
                { key: "−1", value: "digit 1, next 1" },
                { key: "0", value: "digit 0, next 0" },
                { key: "1", value: "digit 1, next 0" },
                { key: "2", value: "digit 0, next −1" },
                { key: "3", value: "digit 1, next −1" },
              ],
            },
            { kind: "answer", label: "return", value: "[1,0,0,0,0]", sub: "O(max(m, n)) time · O(max(m, n)) space" },
          ],
        },
      ],
    },
  ],
};
