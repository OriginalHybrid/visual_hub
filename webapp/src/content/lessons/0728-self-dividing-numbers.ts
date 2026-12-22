import type { Lesson } from "../../lib/types";

export const selfDividingNumbers: Lesson = {
  question: 728,
  statement:
    "A self-dividing number is divisible by every digit it contains, and it may not contain the digit `0`. Given `left` and `right`, return every self-dividing number in the inclusive range `[left, right]`.",
  example: {
    input: "left = 1, right = 22",
    output: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 22]",
    explanation:
      "10, 13, 16, 17, 18, 19, 20 and 21 are skipped: they contain a 0, or a digit that does not divide them (13 % 3 = 1).",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "string-digits",
      name: "String digits",
      tagline: "Turn the number into text, then test every character as a digit.",
      time: "O(n · log r)",
      space: "O(log r)",
      pseudocode: [
        "result = []",
        "for num in left..right:",
        "    ok = True",
        "    for ch in str(num):",
        "        digit = int(ch)",
        "        if digit == 0 or num % digit != 0:",
        "            ok = False",
        "            break",
        "    if ok: result.append(num)",
        "return result",
      ],
      code: `def self_dividing_numbers(left, right):
    result = []
    for num in range(left, right + 1):
        ok = True
        for ch in str(num):
            digit = int(ch)
            if digit == 0 or num % digit != 0:
                ok = False
                break
        if ok:
            result.append(num)
    return result`,
      steps: [
        {
          title: "Twenty-two numbers to check",
          body:
            "The range `[left, right] = [1, 22]` holds 22 candidates. A number survives only if **every** digit divides it and no digit is 0.\n\n`result` starts empty and the first candidate is `num = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "22" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "num = 1 · digit 1",
          body:
            "`str(1) = \"1\"` - one character, converted to `digit = 1`. First compute `1 % 1 = 0`.\n\nThe remainder is 0, so `ok` stays True and 1 is appended.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "digits of 1", chars: true, values: ["1"], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "digit", value: "1" },
                { name: "ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2..9 pass the same way",
          body:
            "Every single digit 2-9 divides itself, so each one runs the same `num % digit = 0` check and is kept. `result` grows to `[1, 2, 3, 4, 5, 6, 7, 8, 9]`.\n\nThe first number that can actually fail is 10 - it contains a 0.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 2, 3, 4, 5, 6, 7, 8, 9]", state: "found" },
                { name: "next num", value: "10" },
              ],
            },
          ],
        },
        {
          title: "num = 10 · the digit 0",
          body:
            "`str(10)` gives the digits `1` and `0`. The 1 divides 10 trivially (`10 % 1 = 0`), but `0` is special: the condition checks `digit == 0` **before** the modulo, so 10 is rejected immediately.\n\n`10 % 0` is undefined - and it is never computed.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Zero is checked first",
            text: "Python's `or` short-circuits: once digit == 0 is True, num % digit is not evaluated at all.",
          },
          visual: [
            { kind: "array", label: "digits of 10", chars: true, values: ["1", "0"], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", left: "10", op: "%", right: "1", result: "0", verdictText: "first digit is fine - but the next digit is 0" },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 4, 5, 6, 7, 8, 9]" }] },
          ],
        },
        {
          title: "num = 12 · 12 % 2 = 0",
          body:
            "11 has digits `1, 1`: `11 % 1 = 0` twice, so it was kept. For 12 the digits are `1, 2`: the 1 passes, then compute `12 % 2 = 0`.\n\nBoth digits divide 12, so 12 joins the list.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "digits of 12", chars: true, values: ["1", "2"], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "12", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]" }] },
          ],
        },
        {
          title: "num = 13 · 13 % 3 = 1",
          body:
            "The digit 1 passes, but compute `13 % 3`: `3 · 4 = 12`, remainder `1`.\n\nNot 0 → `ok = False`, `break` leaves the digit loop, and 13 is not appended.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "digits of 13", chars: true, values: ["1", "3"], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", left: "13", op: "%", right: "3", result: "1", verdictText: "remainder 1 ≠ 0 → reject" },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "num = 15 · 15 % 5 = 0",
          body:
            "14 was rejected just before (`14 % 4 = 2`). For 15 the digits are `1, 5`: the 1 passes and `15 % 5 = 0`, so every digit divides it.\n\n15 is appended.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits of 15", chars: true, values: ["1", "5"], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "15", op: "%", right: "5", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15]" }] },
          ],
        },
        {
          title: "num = 22 · return the list",
          body:
            "`22 % 2 = 0` for both digits, so 22 is the last number kept. The ones in between failed: 16 % 6 = 4, 18 % 8 = 2, 20 contains a 0, 21 % 2 = 1.\n\nThe loop ends and `result` is returned.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "digits of 22", chars: true, values: ["2", "2"], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "22", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 22]",
              sub: "13 numbers · O(n · log r) time · O(log r) space",
            },
          ],
        },
      ],
    },
    {
      id: "digit-check",
      name: "Digit check (divmod)",
      tagline: "Peel digits off with divmod - no string is ever built, and a 0 aborts instantly.",
      time: "O(n · log r)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for num in left..right:",
        "    n, ok = num, True",
        "    while n > 0:",
        "        n, d = divmod(n, 10)",
        "        if d == 0 or num % d != 0:",
        "            ok = False",
        "            break",
        "    if ok: result.append(num)",
        "return result",
      ],
      code: `def self_dividing_numbers(left, right):
    result = []
    for num in range(left, right + 1):
        n, ok = num, True
        while n > 0:
            n, d = divmod(n, 10)
            if d == 0 or num % d != 0:
                ok = False
                break
        if ok:
            result.append(num)
    return result`,
      steps: [
        {
          title: "Peel digits instead of converting",
          body:
            "`str(num)` builds a new string. `divmod(n, 10)` gives the same information arithmetically: the quotient and the **last digit**, in one operation.\n\nThe loop keeps peeling until `n` is 0, and `ok` tracks whether every digit divided `num`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "12" },
                { name: "n", value: "12" },
                { name: "d", value: "?" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "divmod(12, 10) = (1, 2)",
          body:
            "Compute `divmod(12, 10)`: the quotient is 1 and the digit is `d = 2`. The digit appears **before** any division of `num` by it.\n\nNow test it: `12 % 2 = 0` → pass, and `n` is already 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "12 → 1", state: "active" }, { name: "d", value: "2", state: "found" }] },
            { kind: "calc", left: "12", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
          ],
        },
        {
          title: "divmod(1, 10) = (0, 1)",
          body:
            "Second peel: `n` becomes 0 and `d = 1`. Compute `12 % 1 = 0` - it passes, and `n == 0` ends the while loop.\n\nNo digit failed, so 12 is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "1 → 0", state: "active" }, { name: "d", value: "1", state: "found" }, { name: "ok", value: "True", state: "found" }] },
            { kind: "calc", left: "12", op: "%", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
          ],
        },
        {
          title: "num = 10 · divmod(10, 10) = (1, 0)",
          body:
            "The first digit peeled is the **last** digit of 10 - and it is `0`. The check `d == 0` fires and 10 is rejected before computing `10 % 0`.\n\nDigit first, division second - that order is what makes this safe.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The zero comes out first",
            text: "For 10, 20, 100... the zero is the least significant digit, so divmod exposes it immediately.",
          },
          visual: [
            { kind: "vars", items: [{ name: "n", value: "10 → 1", state: "active" }, { name: "d", value: "0", state: "active" }, { name: "10 % 0", value: "undefined - never computed", state: "muted" }] },
          ],
        },
        {
          title: "num = 13 · digit 3 fails",
          body:
            "`divmod(13, 10) = (1, 3)`, so the first digit tested is 3. Compute `13 % 3 = 1` - not 0, so 13 is rejected.\n\nThe remaining digit 1 is never examined.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "13 → 1", state: "active" }, { name: "d", value: "3", state: "active" }] },
            { kind: "calc", left: "13", op: "%", right: "3", result: "1", verdictText: "remainder 1 ≠ 0 → reject" },
          ],
        },
        {
          title: "num = 15 · both digits divide",
          body:
            "`divmod(15, 10) = (1, 5)`: `15 % 5 = 0`. Then `divmod(1, 10) = (0, 1)`: `15 % 1 = 0`.\n\nThe loop ends with `ok = True`, so 15 is kept.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "5, then 1" }, { name: "ok", value: "True", state: "found" }] },
            { kind: "calc", left: "15", op: "%", right: "5", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
          ],
        },
        {
          title: "num = 22 · two 2s",
          body:
            "`divmod(22, 10) = (2, 2)`: `22 % 2 = 0`. `divmod(2, 10) = (0, 2)`: `22 % 2 = 0` again.\n\nBoth digits pass, so 22 is appended - the last number in range.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "2, then 2" }, { name: "ok", value: "True", state: "found" }] },
            { kind: "calc", left: "22", op: "%", right: "2", result: "0", verdict: "match", verdictText: "remainder 0 → divisible" },
          ],
        },
        {
          title: "Return the list",
          body:
            "Every number in `[1, 22]` has been peeled digit by digit with O(1) extra memory - no strings, no lists of digits.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 22]",
              sub: "O(n · log r) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "digit-lcm",
      name: "Digit LCM",
      tagline: "Divisible by every digit is the same as divisible by their least common multiple - one final modulo.",
      time: "O(n · log r)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for num in left..right:",
        "    n, L, ok = num, 1, True",
        "    while n > 0:",
        "        n, d = divmod(n, 10)",
        "        if d == 0: ok = False; break",
        "        L = L * d // gcd(L, d)",
        "    if ok and num % L == 0: result.append(num)",
        "return result",
      ],
      code: `from math import gcd


def self_dividing_numbers(left, right):
    result = []
    for num in range(left, right + 1):
        n, L, ok = num, 1, True
        while n > 0:
            n, d = divmod(n, 10)
            if d == 0:
                ok = False
                break
            L = L * d // gcd(L, d)
        if ok and num % L == 0:
            result.append(num)
    return result`,
      steps: [
        {
          title: "One modulus instead of many",
          body:
            "A number is divisible by all of its digits exactly when it is divisible by their **least common multiple**. So while peeling digits, track `L = lcm(digits)` and do a single `num % L` at the end.\n\n`L` starts at 1, and `lcm(a, b) = a * b // gcd(a, b)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "num", value: "12" }, { name: "n", value: "12" }, { name: "L", value: "1" }] },
          ],
        },
        {
          title: "num = 12 · build L",
          body:
            "`divmod(12, 10) = (1, 2)` → digit 2: `L = 1 · 2 // gcd(1, 2) = 2 // 1 = 2`. Then `divmod(1, 10) = (0, 1)` → digit 1: `L = 2 · 1 // gcd(2, 1) = 2`.\n\nThe `gcd` is computed first, then the division.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1 × 2", op: "//", right: "gcd(1, 2)", result: "2", verdictText: "gcd(1, 2) = 1 → 2 // 1" },
            { kind: "vars", items: [{ name: "L", value: "2", state: "found" }, { name: "n", value: "0" }] },
          ],
        },
        {
          title: "12 % 2 = 0 → keep",
          body:
            "One modulo now covers both digits: `12 % 2 = 0`. (Indeed `12 % 1 = 0` and `12 % 2 = 0`.)\n\n12 is appended.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "2", result: "0", verdict: "match", verdictText: "0 → divisible by every digit" },
            { kind: "vars", items: [{ name: "result", value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12]" }] },
          ],
        },
        {
          title: "num = 16 · L = 6, 16 % 6 = 4",
          body:
            "Digits 6 then 1 give `L = lcm(6, 1) = 6`. The final check `16 % 6 = 4` fails, so 16 is rejected.\n\nWith more distinct digits the saving grows: for a digit set like {2, 4} the single check `num % 4` replaces both `num % 2` and `num % 4`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "16", op: "%", right: "6", result: "4", verdictText: "remainder 4 ≠ 0 → reject" },
            { kind: "vars", items: [{ name: "L", value: "lcm(6, 1) = 6" }, { name: "ok", value: "True - but the final check fails" }] },
          ],
        },
        {
          title: "num = 10 · digit 0",
          body:
            "A zero digit makes the number invalid (and `L` meaningless), so it is rejected immediately: `ok = False` and the loop breaks before any lcm work.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "0", state: "active" }, { name: "ok", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "22 % 2 = 0 → return",
          body:
            "For 22 both digits are 2, so `L` stays 2 and `22 % 2 = 0` keeps it. The final list is identical to the other approaches - the lcm is just a more compact test.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "22", op: "%", right: "2", result: "0", verdict: "match", verdictText: "0 → divisible" },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 22]",
              sub: "same list · O(n · log r) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
