import type { Lesson } from "../../lib/types";

const powersOfThree = [1, 3, 9];

export const checkIfNumberIsASumOfPowersOfThree: Lesson = {
  question: 1780,
  statement:
    "Given an integer `n`, return `true` if `n` can be written as a sum of distinct powers of three (3⁰ = 1, 3¹ = 3, 3² = 9, ...) - each power used at most once. Otherwise return `false`.",
  example: {
    input: "n = 12",
    output: "true",
    explanation: "12 = 9 + 3 = 3² + 3¹ - two distinct powers of three.",
  },
  tags: ["Math", "Backtracking"],
  approaches: [
    {
      id: "try-every-subset",
      name: "Try every subset",
      tagline: "List the usable powers, generate every subset and check whether one sums to n.",
      time: "O(k·2ᵏ)",
      space: "O(k)",
      pseudocode: [
        "powers = [1, 3, 9, ...]         # every power of three <= n",
        "for size in range(len(powers) + 1):",
        "    for combo in combinations(powers, size):",
        "        if sum(combo) == n:",
        "            return True",
        "return False",
      ],
      code: `from itertools import combinations
def check_powers_of_three(n):
    powers = []
    p = 1
    while p <= n:
        powers.append(p)
        p *= 3
    for size in range(len(powers) + 1):
        for combo in combinations(powers, size):
            if sum(combo) == n:
                return True
    return False`,
      steps: [
        {
          title: "Build the powers up to 12",
          body:
            "Only distinct powers may be used, so the building blocks are 1, 3, 9, 27, ... - and any power bigger than n is useless.\n\nFor n = 12: 1 ≤ 12, 3 ≤ 12, 9 ≤ 12, but `27 > 12`, so the list is `[1, 3, 9]`. With 3 powers there are `2³ = 8` subsets to test.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "powers",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
            },
            { kind: "calc", label: "next power", left: "27", op: ">", right: "12", result: "True", verdict: "too-big", verdictText: "stop growing the list" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "subsets", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Size 0: the empty subset sums to 0",
          body:
            "The first subset takes nothing. Its sum is 0, and `0 == 12` is False - not the answer.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "combo ()",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "0", op: "==", right: "12", result: "False" },
          ],
        },
        {
          title: "Size 1: 1, 3 and 9 all miss",
          body:
            "The three singletons sum to 1, 3 and 9. Each is compared with 12 and each fails - a single power is never enough here.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "singletons",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "tested so far",
              entries: [
                { key: "()", value: "0 ≠ 12", state: "muted" },
                { key: "(1)", value: "1 ≠ 12", state: "muted" },
                { key: "(3)", value: "3 ≠ 12", state: "muted" },
                { key: "(9)", value: "9 ≠ 12", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Size 2: 1 + 3 = 4",
          body:
            "Pairs now. The first is `(1, 3)`: `1 + 3 = 4`, which is still far below 12.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "combo (1, 3)",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "too-small", verdictText: "4 < 12" },
          ],
        },
        {
          title: "Next pair: 1 + 9 = 10",
          body:
            "`(1, 9)` gives `1 + 9 = 10` - closer, but still not 12.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "combo (1, 9)",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "9", result: "10", verdict: "too-small", verdictText: "10 < 12" },
          ],
        },
        {
          title: "3 + 9 = 12 → return True",
          body:
            "The last pair is `(3, 9)`: `3 + 9 = 12`. The subset sum equals n, so the search stops and returns True - this is exactly `3¹ + 3²`.\n\nHad nothing matched, the loops would have exhausted all 8 subsets and returned False (for n = 21 the largest subset is 13, so every test would fail).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "combo (3, 9)",
              values: powersOfThree,
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            { kind: "calc", left: "3", op: "+", right: "9", result: "12", verdict: "match", verdictText: "equals n" },
            { kind: "answer", label: "return", value: "true", sub: "12 = 3 + 9" },
          ],
        },
      ],
    },
    {
      id: "base-three-digits",
      name: "Collect the base-3 digits",
      tagline: "Write n in base 3: a digit 2 means one power is used twice, so only digits 0 and 1 are allowed.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "digits = []",
        "while n > 0:",
        "    digits.append(n % 3)      # least significant digit first",
        "    n //= 3",
        "return 2 not in digits",
      ],
      code: `def check_powers_of_three(n):
    digits = []
    while n > 0:
        digits.append(n % 3)
        n //= 3
    return 2 not in digits`,
      steps: [
        {
          title: "Start: n = 12, no digits yet",
          body:
            "In base 3 every number is a sum `d·3⁰ + d·3¹ + d·3² + ...` with digits 0, 1 or 2. A digit 1 means “use that power once”, a digit 0 means “skip it” - and a digit 2 would mean using it **twice**, which is forbidden.\n\nSo the plan is: peel off the digits and check that none is 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "12" }] },
            { kind: "hash", label: "digits (place → digit)", entries: [], emptyHint: "no digits yet" },
          ],
        },
        {
          title: "12 % 3 = 0 → digit 0",
          body:
            "The remainder of dividing by 3 is the lowest base-3 digit: `12 % 3 = 0`. Append it at the 3⁰ place.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "3", result: "0" },
            { kind: "hash", label: "digits (place → digit)", entries: [{ key: "3⁰", value: "0", state: "new" }] },
          ],
        },
        {
          title: "12 // 3 = 4",
          body:
            "Drop the digit just taken by dividing: `12 // 3 = 4`. The remaining digits of 4 are the higher places of 12.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "4 % 3 = 1 → digit 1",
          body:
            "Next lowest digit: `4 % 3 = 1`. That is `3¹` - allowed, since 1 means “use 3 once”.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "3", result: "1" },
            {
              kind: "hash",
              label: "digits (place → digit)",
              entries: [
                { key: "3⁰", value: "0" },
                { key: "3¹", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4 // 3 = 1",
          body: "Divide again: `4 // 3 = 1`. One more digit to peel.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "1 % 3 = 1 → digit 1",
          body:
            "`1 % 3 = 1` goes to the `3²` place. The digits so far are `[0, 1, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "3", result: "1" },
            {
              kind: "hash",
              label: "digits (place → digit)",
              entries: [
                { key: "3⁰", value: "0" },
                { key: "3¹", value: "1" },
                { key: "3²", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 // 3 = 0 → loop ends",
          body:
            "`1 // 3 = 0`, so the while condition `n > 0` fails and no more digits are produced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "No digit is 2 → return True",
          body:
            "Read the digits from the top: `110₃ = 1·9 + 1·3 + 0·1 = 12`. Every digit is 0 or 1, so each power appears at most once.\n\nFor n = 21 the digits would be `[0, 1, 2]` - a 2 at the 9s place - and the check would return False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "digits (place → digit)",
              entries: [
                { key: "3⁰", value: "0" },
                { key: "3¹", value: "1" },
                { key: "3²", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 in digits", value: "False", state: "muted" },
                { name: "110₃", value: "9 + 3 + 0 = 12" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "every digit is 0 or 1" },
          ],
        },
      ],
    },
    {
      id: "peel-digits",
      name: "Peel digits with early exit",
      tagline: "Same base-3 test, but stop the moment a remainder of 2 appears - no list needed.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "while n > 0:",
        "    if n % 3 == 2:          # one power would be used twice",
        "        return False",
        "    n //= 3                # drop the lowest ternary digit",
        "return True",
      ],
      code: `def check_powers_of_three(n):
    while n > 0:
        if n % 3 == 2:
            return False
        n //= 3
    return True`,
      steps: [
        {
          title: "Start peeling n = 12",
          body:
            "Instead of storing the digits, examine them one at a time. As soon as a remainder is 2 we know the answer is False and can stop - the remaining digits cannot repair it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "12" }] },
          ],
        },
        {
          title: "12 % 3 = 0, and 0 ≠ 2",
          body:
            "First the remainder: `12 % 3 = 0`. Then compare it with 2: `0 == 2` is False, so no early exit.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "12", op: "%", right: "3", result: "0" },
            { kind: "calc", left: "0", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "12 // 3 = 4",
          body: "Drop that digit: `12 // 3 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "4 % 3 = 1 ≠ 2",
          body:
            "`4 % 3 = 1`, and `1 == 2` is False - the digit is fine.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "4 // 3 = 1",
          body: "Continue with `4 // 3 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "//", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "1" }] },
          ],
        },
        {
          title: "1 % 3 = 1 ≠ 2",
          body:
            "`1 % 3 = 1`, still not 2. Every digit of 12 in base 3 has passed the test.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "1 // 3 = 0 → loop ends",
          body: "The last division gives 0, so the while loop exits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Counterexample: n = 21 hits a 2",
          body:
            "21 in base 3 is `210₃ = 2·9 + 1·3 + 0·1` - it would need 9 twice. Peeling: `21 % 3 = 0` → 7, `7 % 3 = 1` → 2, and now `2 % 3 = 2`: the if fires and returns False immediately, without ever looking at the 9s place.\n\nThat early exit is the only difference from the previous approach.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "21 in base 3",
              values: ["0", "1", "2"],
              indexLabels: ["3⁰", "3¹", "3²"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              caption: "least significant digit first - the 2 sits at the 9s place",
            },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "digit == 2", value: "True → return False", state: "active" }] },
          ],
        },
        {
          title: "Return True for 12",
          body:
            "For n = 12 the loop ran out of digits without ever seeing a 2, so it returns True. The work shrinks by a factor of 3 each iteration - O(log n) time, O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "0" }, { name: "saw a 2?", value: "no", state: "muted" }] },
            { kind: "answer", label: "return", value: "true", sub: "12 = 3² + 3¹ · O(log n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
