import type { Lesson } from "../../lib/types";

export const countNumbersWithUniqueDigits: Lesson = {
  question: 357,
  statement:
    "Given an integer `n`, return how many integers `x` with `0 <= x < 10^n` have all distinct digits - that is, numbers of at most `n` digits in which no digit repeats.",
  example: {
    input: "n = 2",
    output: "91",
    explanation:
      "There are 100 numbers from 0 to 99, and only 9 of them repeat a digit (11, 22, ..., 99), so 91 have all-distinct digits.",
  },
  tags: ["Math", "Dynamic Programming", "Backtracking"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force (test every number)",
      tagline: "Enumerate every number below 10^n and keep the ones whose digit set has no duplicates.",
      time: "O(10ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for num in 0 .. 10^n - 1:",
        "    digits = str(num)",
        "    if every digit of num is distinct:",
        "        total += 1",
        "return total",
      ],
      code: `def count_numbers_with_unique_digits(n):
    total = 0
    for num in range(10 ** n):
        digits = str(num)
        if len(digits) == len(set(digits)):
            total += 1
    return total`,
      steps: [
        {
          title: "10² = 100 candidates",
          body:
            "`range(10 ** n)` visits every number below `10^n`. For `n = 2` that is 0 through 99.\n\nWe check each candidate on its own - no clever counting yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "candidates",
              left: "10",
              op: "**",
              right: "2",
              result: "100",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "candidates", value: "100" },
              ],
            },
          ],
        },
        {
          title: "num = 10: digits 1 and 0 → pass",
          body:
            'Convert to a string: `"10"`. Its digit set is `{1, 0}` - two entries, equal to the length 2.\n\nSo the condition holds and the counter grows by one.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              chars: true,
              values: ["1", "0"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "set(digits)",
              entries: [
                { key: "1", value: "unique", state: "new" },
                { key: "0", value: "unique", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "distinct check",
              left: "len(set)",
              op: "=",
              right: "len(digits)",
              result: "True",
              verdict: "match",
              verdictText: "2 = 2 → count it",
            },
          ],
        },
        {
          title: "num = 11: digit 1 repeats → skip",
          body:
            '`"11"` collapses to the set `{1}`: size 1 against length 2. The check fails, so this number is not counted.\n\nThe repeated digit is exactly the reason - a set keeps only one copy.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 11",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "hash",
              label: "set(digits)",
              entries: [{ key: "1", value: "seen twice", state: "found" }],
            },
            {
              kind: "calc",
              label: "distinct check",
              left: "len(set)",
              op: "=",
              right: "len(digits)",
              result: "False",
              verdictText: "1 ≠ 2 → skip",
            },
          ],
        },
        {
          title: "num = 99: the same rejection",
          body:
            'Every repeated-digit number below 100 is a double: 11, 22, ..., 99 - nine of them. `"99"` is the last one and is rejected the same way.\n\nAll other two-digit numbers have two different digits.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of 99",
              chars: true,
              values: ["9", "9"],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "hash",
              label: "set(digits)",
              entries: [{ key: "9", value: "seen twice", state: "found" }],
            },
            {
              kind: "calc",
              label: "distinct check",
              left: "len(set)",
              op: "=",
              right: "len(digits)",
              result: "False",
              verdictText: "1 ≠ 2 → skip",
            },
          ],
        },
        {
          title: "100 - 9 = 91",
          body:
            "The loop ends and `total` holds every accepted candidate: 100 candidates minus the 9 doubles = 91.\n\nThat is correct, but it looked at all `10^n` numbers - exponential work for a counting problem.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "accepted",
              left: "100",
              op: "−",
              right: "9",
              result: "91",
              verdict: "match",
              verdictText: "only 11, 22, ..., 99 repeat a digit",
            },
            { kind: "answer", label: "return", value: "91", sub: "10 one-digit + 81 two-digit" },
          ],
        },
      ],
    },
    {
      id: "count-per-length",
      name: "Count per digit length",
      tagline: "For each length, multiply the available digit choices - no number is ever tested.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 1                    # the number 0",
        "for length in 1..n:",
        "    ways = 9                 # leading digit: 1..9",
        "    choices = 9              # digits left for later positions",
        "    for pos in 1..length-1:",
        "        ways *= choices",
        "        choices -= 1",
        "    total += ways",
        "return total",
      ],
      code: `def count_numbers_with_unique_digits(n):
    total = 1
    for length in range(1, n + 1):
        ways = 9
        choices = 9
        for pos in range(1, length):
            ways *= choices
            choices -= 1
        total += ways
    return total`,
      steps: [
        {
          title: "total = 1 counts zero",
          body:
            "`0` is the only number with zero digits, so it is counted before the loop. Every length then adds its own count.\n\nInstead of testing numbers, we now count how many can exist per length.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "vars", items: [{ name: "total", value: "1", state: "active" }] }],
        },
        {
          title: "length = 1: 9 one-digit numbers",
          body:
            "For a one-digit number the leading digit has 9 options (1-9). The inner loop `range(1, 1)` is empty, so `ways` stays 9.\n\nCompute `ways` before adding anything - it is this length's whole contribution.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "leading digit",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "active", 8: "active" },
              caption: "0 is excluded - a leading digit cannot be zero",
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "ways", value: "9" },
                { name: "choices", value: "9" },
              ],
            },
          ],
        },
        {
          title: "total = 1 + 9 = 10",
          body: "Add this length's ways: `1 + 9 = 10` numbers - exactly 0 through 9.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "length = 2: ways = 9 × 9 = 81",
          body:
            "Now `ways = 9` for the leading digit and `choices = 9` because, after it, 9 digits are still free (0 plus the 8 unused non-zero digits). The inner loop runs once at `pos = 1`: `9 × 9 = 81`.\n\nThen `choices` drops to 8 for a possible third position.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "ways per position", left: "9", op: "×", right: "9", result: "81" },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1" },
                { name: "ways", value: "81", state: "found" },
                { name: "choices", value: "8 after −1" },
              ],
            },
          ],
        },
        {
          title: "total = 10 + 81 = 91",
          body:
            "`total = 10 + 81 = 91`. Every number below 100 is one digit (10 of them, including 0), a two-digit number with distinct digits (81), or a double (the remaining 9).\n\nThe answer matches the brute force without testing a single number.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "81", result: "91", verdict: "match", verdictText: "all lengths added" },
          ],
        },
        {
          title: "Return 91",
          body:
            "For `n = 2` the loop ends after length 2 and returns 91.\n\nThe count saturates: at length 11 `choices` is 0, so nothing more can be added - `n = 10` already uses every digit exactly once.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "91", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-product",
      name: "Rolling product",
      tagline: "Keep the running product between lengths instead of recomputing it - one multiplication per length.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, ways, choices = 1, 9, 9",
        "for length in 1..n:",
        "    if length > 1:",
        "        ways *= choices",
        "        choices -= 1",
        "    total += ways",
        "return total",
      ],
      code: `def count_numbers_with_unique_digits(n):
    total, ways, choices = 1, 9, 9
    for length in range(1, n + 1):
        if length > 1:
            ways *= choices
            choices -= 1
        total += ways
    return total`,
      steps: [
        {
          title: "Three running values",
          body:
            "`total = 1` counts the number 0. `ways = 9` is the count for the current length (one-digit numbers). `choices = 9` is how many digits are still free for the next position.\n\nThe product is never recomputed from scratch - it is carried forward.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "ways", value: "9" },
                { name: "choices", value: "9" },
              ],
            },
          ],
        },
        {
          title: "length = 1: total = 1 + 9 = 10",
          body: "For the first length the `if` is skipped, so `ways` is still 9. Add it: `1 + 9 = 10`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "9", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "found" }] },
          ],
        },
        {
          title: "length = 2: ways = 9 × 9 = 81",
          body:
            "Now the `if` runs: multiply the running ways by the digits still available, then remove one choice.\n\n`9 × 9 = 81` two-digit numbers with distinct digits, and `choices` becomes 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "9", op: "×", right: "9", result: "81" },
            {
              kind: "vars",
              items: [
                { name: "ways", value: "81", state: "found" },
                { name: "choices", value: "9 → 8" },
              ],
            },
          ],
        },
        {
          title: "total = 10 + 81 = 91",
          body:
            "Add the new length: `10 + 81 = 91`. The loop ends because `n = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "10", op: "+", right: "81", result: "91", verdict: "match", verdictText: "final total" },
            { kind: "vars", items: [{ name: "total", value: "91", state: "found" }] },
          ],
        },
        {
          title: "Return 91",
          body:
            "Same answer as before, but each length did a single multiplication instead of a whole inner loop.\n\nFor larger `n`, `choices` keeps shrinking: 8, 7, 6, ... At length 11 it is 0, so `ways` becomes 0 and nothing is added beyond `n = 10`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "91", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
