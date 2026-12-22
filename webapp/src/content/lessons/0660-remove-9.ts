import type { Lesson } from "../../lib/types";

export const remove9: Lesson = {
  question: 660,
  statement:
    "Starting from 1, remove every integer that contains the digit 9. The sequence becomes 1, 2, 3, ..., 8, 10, 11, ... Given a positive integer `n`, return the `n`-th integer of this sequence - 1 is the first.",
  example: {
    input: "n = 9",
    output: "10",
    explanation: "1 through 8 are the first eight survivors; 9 is removed, so the ninth is 10.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "scan-skip",
      name: "Scan and skip",
      tagline: "Walk the integers, skip any that contain a 9, and stop at the n-th survivor.",
      time: "O(m · digits), m = answer",
      space: "O(1)",
      pseudocode: [
        "count, x = 0, 0",
        "while count < n:",
        "    x += 1",
        "    if \"9\" not in str(x):",
        "        count += 1",
        "return x",
      ],
      code: `def new_integer(n):
    count, x = 0, 0
    while count < n:
        x += 1
        if "9" not in str(x):
            count += 1
    return x`,
      steps: [
        {
          title: "Walk the integers",
          body:
            "The most literal reading: start at 1 and count only the numbers that do not contain the digit 9. `count` is how many clean numbers we have seen, `x` is the current candidate.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "integers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, "-", 9, 10, 11],
              caption: "the small label is the rank among 9-free numbers",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "count", value: "0" },
                { name: "x", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1 is clean → count 1",
          body: "`\"9\" not in \"1\"` is true, so 1 survives and `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "integers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, "-", 9, 10, 11],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "new" },
                { name: "x", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Up to x = 8: count 8",
          body:
            "Each of 2, ..., 8 passes the same test, so `count` reaches 8. The first eight sequence numbers are 1 through 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "integers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, "-", 9, 10, 11],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [{ name: "x", index: 7 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "8", state: "new" },
                { name: "x", value: "8" },
              ],
            },
          ],
        },
        {
          title: "x = 9 contains 9 → skip",
          body:
            "`str(9) = \"9\"`, and `\"9\" in \"9\"` is true - the `if` fails and `count` stays 8. Nothing is added for 9.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "integers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, "-", 9, 10, 11],
              states: { 8: "out" },
              pointers: [{ name: "x", index: 8 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "8" },
                { name: "x", value: "9" },
                { name: "\"9\" in \"9\"", value: "yes", state: "active" },
                { name: "kept", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x = 10 is clean → count 9",
          body:
            "`\"9\" not in \"10\"` - the digits 1 and 0 are fine. `count` becomes 9, which equals `n`, so the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "integers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, "-", 9, 10, 11],
              states: { 8: "out", 9: "found" },
              pointers: [{ name: "x", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "9", state: "found" },
                { name: "n", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Return 10",
          body:
            "The loop exits because `count == n`, and returns `x = 10`.\n\nFor big `n` this is hopeless: it tests every integer up to the answer, most of which are thrown away.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "the 9th 9-free number" },
          ],
        },
      ],
    },
    {
      id: "count-and-search",
      name: "Count + binary search",
      tagline: "Count how many 9-free numbers are ≤ x with digit arithmetic, then binary search for the n-th one.",
      time: "O(log² n)",
      space: "O(log n)",
      pseudocode: [
        "def clean_count(x):              # 9-free integers in 0..x",
        "    total = 0",
        "    for i, ch in enumerate(str(x)):",
        "        total += int(ch) * 9 ** (digits left after i)",
        "        if ch == \"9\": return total",
        "    return total + 1            # x itself is clean",
        "lo, hi = 0, 10 ** (len(str(n)) + 1)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if clean_count(mid) >= n + 1:   # +1: 0 is counted, the sequence starts at 1",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return lo",
      ],
      code: `def clean_count(x):              # 9-free integers in 0..x
    total = 0
    digits = str(x)
    for i, ch in enumerate(digits):
        total += int(ch) * 9 ** (len(digits) - i - 1)
        if ch == "9":
            return total
    return total + 1

def new_integer(n):
    lo, hi = 0, 10 ** (len(str(n)) + 1)
    while lo < hi:
        mid = (lo + hi) // 2
        if clean_count(mid) >= n + 1:   # +1 because 0 is counted too
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Count instead of walk",
          body:
            "If we can count how many 9-free numbers are ≤ x, we can search for the smallest x whose count reaches n.\n\nExample `clean_count(50)`: for each digit, all smaller digits at that position form full blocks of 9 choices per remaining position - `5 × 9 = 45`, then `0 × 1 = 0` - and 50 itself is clean, so `+1` gives 46.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 50",
              chars: true,
              values: ["5", "0"],
              indexLabels: ["× 9¹", "× 9⁰"],
            },
            {
              kind: "vars",
              items: [
                { name: "digit 5", value: "5 × 9 = 45" },
                { name: "digit 0", value: "0 × 1 = 0" },
                { name: "x = 50", value: "+1" },
                { name: "clean_count(50)", value: "46", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A 9 stops the count",
          body:
            "If a digit is exactly 9, nothing past it can be clean: `total` already counts every clean number below that prefix, so return immediately. `clean_count(95)` is just 9 - the whole 90..95 block is dead.\n\nBecause `clean_count` includes 0 while the sequence starts at 1, we search for the smallest x with `clean_count(x) >= n + 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 95",
              chars: true,
              values: ["9", "5"],
              states: { 0: "out" },
              caption: "9 in the tens place kills every 90..95",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "target count", value: "n + 1 = 10", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Binary search the answer",
          body:
            "`clean_count` only grows with x, so the smallest x reaching the target can be binary searched. Start `lo = 0` and `hi = 10 ** (len(str(n)) + 1) = 100` - below 100 there are `9² = 81` clean numbers, far more than the 10 we need.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "100" },
                { name: "target", value: "10" },
              ],
            },
          ],
        },
        {
          title: "mid = 50 → count 46",
          body:
            "`mid = (0 + 100) // 2 = 50`. Count: `5 × 9 + 0 × 1 + 1 = 46`, and `46 >= 10` - 50 is already big enough, so the answer lies at 50 or below: `hi = 50`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "46",
              op: "≥",
              right: "10",
              result: "true",
              verdict: "match",
              verdictText: "hi = 50",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "50" },
                { name: "mid", value: "50" },
              ],
            },
          ],
        },
        {
          title: "mid = 25, then 12",
          body:
            "`mid = (0 + 50) // 2 = 25`: `2 × 9 + 5 + 1 = 24 >= 10` → `hi = 25`.\n\n`mid = (0 + 25) // 2 = 12`: `1 × 9 + 2 + 1 = 12 >= 10` → `hi = 12`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "12",
              op: "≥",
              right: "10",
              result: "true",
              verdict: "match",
              verdictText: "hi = 12",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "12" },
                { name: "mid", value: "12" },
              ],
            },
          ],
        },
        {
          title: "mid = 6 → count 7",
          body:
            "`mid = (0 + 12) // 2 = 6`: `clean_count(6) = 6 × 1 + 1 = 7`, and `7 < 10` - too small, so `lo = 6 + 1 = 7`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "10",
              result: "true",
              verdict: "too-small",
              verdictText: "lo = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7" },
                { name: "hi", value: "12" },
                { name: "mid", value: "6" },
              ],
            },
          ],
        },
        {
          title: "mid = 9 hits a 9",
          body:
            "`mid = (7 + 12) // 2 = 9`: the digit 9 short-circuits the count, `clean_count(9) = 9 < 10` → `lo = 10`.",
          pseudoLine: 13,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why the count is monotone",
            text: "Adding 1 to x can only add 0 or 1 clean numbers, so clean_count never decreases - exactly the property binary search needs.",
          },
          visual: [
            {
              kind: "array",
              label: "digits of 9",
              chars: true,
              values: ["9"],
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "count(9)", value: "9" },
                { name: "9 < 10?", value: "yes", state: "muted" },
                { name: "lo", value: "10", state: "new" },
                { name: "hi", value: "12" },
              ],
            },
          ],
        },
        {
          title: "mid = 11, then 10",
          body:
            "`mid = (10 + 12) // 2 = 11`: `1 × 9 + 1 + 1 = 11 >= 10` → `hi = 11`.\n\n`mid = (10 + 11) // 2 = 10`: `1 × 9 + 0 + 1 = 10 >= 10` → `hi = 10`. Now `lo == hi == 10`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "≥",
              right: "10",
              result: "true",
              verdict: "match",
              verdictText: "hi = 10",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "10" },
                { name: "hi", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Return lo = 10",
          body:
            "The interval collapsed on 10, the smallest x with `clean_count(x) >= 10`.\n\nEach count costs O(digits) and the search takes O(log answer) rounds: O(d²) overall - fast, but more machinery than needed.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "smallest x with count(x) ≥ 10" },
          ],
        },
      ],
    },
    {
      id: "base-9",
      name: "Base 9 conversion",
      tagline: "The 9-free numbers are exactly the base-9 numerals read as decimal - so just convert n to base 9.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "result, base = 0, 1",
        "while n > 0:",
        "    digit = n % 9",
        "    result += digit * base",
        "    n //= 9",
        "    base *= 10",
        "return result",
      ],
      code: `def new_integer(n):
    result, base = 0, 1
    while n > 0:
        result += (n % 9) * base
        n //= 9
        base *= 10
    return result`,
      steps: [
        {
          title: "The sequence is base 9",
          body:
            "Look at the survivors: 1, 2, ..., 8, 10, 11, ... They are exactly the base-9 numerals - digits only ever 0..8 - read as decimal numbers.\n\nSo the n-th survivor is simply `n` written in base 9. `result` collects the decimal digits and `base` is the decimal weight of the current digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "survivors",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 8: "active" },
              caption: "rank 9 → 10, rank 10 → 11",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "result", value: "0" },
                { name: "base", value: "1" },
              ],
            },
          ],
        },
        {
          title: "n = 9: digit = 9 % 9 = 0",
          body: "The lowest base-9 digit is the remainder: `9 % 9 = 0`. Its decimal weight is `base = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "lowest digit", left: "9", op: "%", right: "9", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "0", state: "new" },
                { name: "base", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add 0 × 1 = 0",
          body: "`result += 0 × 1 = 0` - the last decimal digit of the answer is 0.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "0", op: "×", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Shift: n = 1, base = 10",
          body: "Drop the digit with `9 // 9 = 1`, then move one decimal place left: `base = 10`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "drop the digit", left: "9", op: "//", right: "9", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "new" },
                { name: "base", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "n = 1: digit = 1 % 9 = 1",
          body: "Now `n = 1`: the next base-9 digit is `1 % 9 = 1`, worth `base = 10`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "9", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "1", state: "new" },
                { name: "base", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Add 1 × 10 = 10",
          body: "`result += 1 × 10 = 10` - the answer is taking shape as the decimal number 10.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "result", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Shift: n = 0, base = 100",
          body: "`1 // 9 = 0` - no digits left. `base` becomes 100, ready for a third digit that will never come.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "drop the digit", left: "1", op: "//", right: "9", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "base", value: "100" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → return 10",
          body:
            "The loop ends and returns `result = 10`: 9 written in base 9 is 10, read as decimal.\n\nEach digit is processed once: O(log n) time, O(1) space. Sanity check with `n = 18`: 18 in base 9 is 20, and indeed the 18th survivor is 20 (after 1..8 and 10..18).",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "9 in base 9", value: "10" }, { name: "18 in base 9", value: "20" }] },
            { kind: "answer", label: "return", value: "10", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
