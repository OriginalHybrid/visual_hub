import type { Lesson } from "../../lib/types";

export const factorialTrailingZeroes: Lesson = {
  question: 172,
  statement:
    "Given an integer `n`, return the number of trailing zeroes in `n!` - the count of zeros at the end of `1 · 2 · ... · n` before the first non-zero digit. `n!` grows extremely fast, so the count should be found without necessarily building the whole number.",
  example: {
    input: "n = 25",
    output: "6",
    explanation:
      "25! = 15511210043330985984000000 ends with six zeros: the multiples of 5 (5, 10, 15, 20, 25) contribute five 5-factors, and 25 contributes one extra.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "build-factorial",
      name: "Build n! then count",
      tagline: "The most literal idea: multiply everything, then peel tens off the end.",
      time: "O(n) big-int multiplications",
      space: "O(digits of n!)",
      pseudocode: [
        "fact = 1",
        "for i in 2..n: fact *= i",
        "zeros = 0",
        "while fact % 10 == 0:",
        "    fact //= 10",
        "    zeros += 1",
        "return zeros",
      ],
      code: `def trailing_zeroes(n):
    fact = 1
    for i in range(2, n + 1):
        fact *= i
    zeros = 0
    while fact % 10 == 0:
        fact //= 10
        zeros += 1
    return zeros`,
      steps: [
        {
          title: "Multiply 1 through 25",
          body:
            "`n = 25`, so the loop multiplies 2·3·…·25 into `fact`. The plan is literal: build the whole number first, then count how many times 10 divides it.\n\nNothing has been multiplied yet - `fact` starts at 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "25" },
                { name: "fact", value: "1" },
              ],
            },
          ],
        },
        {
          title: "25! is 26 digits long",
          body:
            "After the loop, `25! = 15511210043330985984000000`. It already ends in zeros - that is exactly what we will count.\n\nEvery multiplication can add a factor 10, so the zeros appear gradually as the product grows.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Overflow before zeros",
            text:
              "Python integers are unbounded, but 20! is the largest factorial that fits in a 64-bit integer. In most languages this approach silently breaks at n = 21.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "5!", value: "120" },
                { name: "10!", value: "3628800" },
                { name: "25!", value: "15511210043330985984000000", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check the last digit: 25! % 10",
          body:
            "A trailing zero means the number is divisible by 10. Compute the remainder first: `15511210043330985984000000 % 10 = 0`.\n\nRemainder zero → the while loop body runs.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "15511210043330985984000000",
              op: "%",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 10 → a zero is waiting",
            },
            { kind: "vars", items: [{ name: "zeros", value: "0" }] },
          ],
        },
        {
          title: "Peel one ten: // 10",
          body:
            "Divide by 10 to remove exactly one trailing zero: `15511210043330985984000000 // 10 = 1551121004333098598400000`.\n\n`zeros` becomes 1, and the while loop checks the shorter number again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "15511210043330985984000000",
              op: "//",
              right: "10",
              result: "1551121004333098598400000",
            },
            { kind: "vars", items: [{ name: "zeros", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Six tens later: zeros = 6",
          body:
            "The loop repeats while the number is still divisible by 10. After six divisions `zeros = 6` and `fact = 15511210043330985984` - the original number with its six zeros removed.\n\nSix zeros meant six iterations, each one a full big-number division.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "6", state: "found" },
                { name: "fact", value: "15511210043330985984" },
              ],
            },
          ],
        },
        {
          title: "Next check: % 10 = 4 → stop",
          body:
            "Compute the remainder of the peeled number: `15511210043330985984 % 10 = 4`. Not zero, so the while condition fails and the loop ends.\n\nAll six trailing zeros have been counted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "15511210043330985984",
              op: "%",
              right: "10",
              result: "4",
              verdictText: "remainder 4 ≠ 0 → stop peeling",
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "`zeros = 6` is returned - correct, but we multiplied 24 numbers and carried a 26-digit integer around just to count zeros at its end.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "25! has six trailing zeroes" }],
        },
      ],
    },
    {
      id: "count-fives-per-number",
      name: "Count the 5s per number",
      tagline: "A trailing zero needs a 2 and a 5. Twos are everywhere, so count the rarer 5s.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 1..n:",
        "    x = i",
        "    while x % 5 == 0:",
        "        count += 1",
        "        x //= 5",
        "return count",
      ],
      code: `def trailing_zeroes(n):
    count = 0
    for i in range(1, n + 1):
        x = i
        while x % 5 == 0:
            count += 1
            x //= 5
    return count`,
      steps: [
        {
          title: "A zero is a 2·5 pair",
          body:
            "Every trailing zero needs a factor 10, and `10 = 2 · 5`. In `n!` the factor 2 is everywhere (every even number supplies one), but a factor 5 only appears in multiples of 5.\n\nSo the 5s are the bottleneck: `zeros = total number of 5 factors in 1·2·…·n`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "5", result: "10", verdictText: "one zero per pair" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "25" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 5 % 5 = 0 → count 1",
          body:
            "For each number `x`, divide out 5s while possible. At `i = 5`: `5 % 5 = 0`, so there is one 5 to take - `count` becomes 1 and `x` becomes 1.\n\nThen `1 % 5 = 1`, so the inner loop stops for this number.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "multiples of 5 up to 25",
              values: [5, 10, 15, 20, 25],
              states: { 0: "active" },
            },
            { kind: "calc", left: "5", op: "%", right: "5", result: "0", verdict: "match", verdictText: "one factor of 5" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1 (after ÷5)" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 10, 15, 20: one each → count 4",
          body:
            "Each of these is a multiple of 5 but not of 25, so each contributes exactly one 5: `count` climbs from 1 to 4.\n\nOnly 25 can contribute more - it is the next power of 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "multiples of 5 up to 25",
              values: [5, 10, 15, 20, 25],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "20", op: "%", right: "5", result: "0", verdict: "match", verdictText: "still exactly one factor" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "i = 25: first 5 → count 5",
          body:
            "`25 % 5 = 0` - that is the first factor. `count` becomes 5, and then `x = 25 // 5 = 5`.\n\nThe number is not finished: 5 is still divisible by 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "multiples of 5 up to 25",
              values: [5, 10, 15, 20, 25],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "25", op: "%", right: "5", result: "0", verdict: "match" },
            { kind: "calc", left: "25", op: "//", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "count", value: "5" }] },
          ],
        },
        {
          title: "x = 5: second 5 → count 6",
          body:
            "`5 % 5 = 0` again - the second factor hidden inside 25. `count` becomes 6, and `x = 5 // 5 = 1`.\n\nNow `1 % 5 = 1`, so 25 is fully used up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "%", right: "5", result: "0", verdict: "match", verdictText: "the extra 5 inside 25" },
            { kind: "calc", left: "5", op: "//", right: "5", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Tally the 5s: 1+1+1+1+2 = 6",
          body:
            "Per number: 5→1, 10→1, 15→1, 20→1, 25→2. The sum is 6 - the same answer, but no giant factorial ever existed.\n\nThe work is O(n): each number is divided only while it is divisible by 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "5-factors per number",
              entries: [
                { key: "5", value: "1" },
                { key: "10", value: "1" },
                { key: "15", value: "1" },
                { key: "20", value: "1" },
                { key: "25", value: "2", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "multiples of 5 up to 25",
              values: [5, 10, 15, 20, 25],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "6" }] },
          ],
        },
        {
          title: "Return count = 6",
          body: "One pass over the numbers, constant extra space, and the answer is 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "the 5-factors in 25!" }],
        },
      ],
    },
    {
      id: "repeated-division",
      name: "Divide n by 5 repeatedly",
      tagline: "Count multiples of 5, then of 25, then of 125... by shrinking n itself.",
      time: "O(log₅ n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "while n > 0:",
        "    n //= 5",
        "    result += n",
        "return result",
      ],
      code: `def trailing_zeroes(n):
    result = 0
    while n > 0:
        n //= 5
        result += n
    return result`,
      steps: [
        {
          title: "Count in bulk, not per number",
          body:
            "Multiples of 5 contribute one 5 each, multiples of 25 a second, multiples of 125 a third. Those counts are `n // 5`, `n // 25`, `n // 125`...\n\nDividing `n` by 5 again and again produces exactly this sequence: after the first division `n` is n/5, so the next `n // 5` is n/25, and so on. No number is ever inspected individually.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "25" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pass: 25 // 5 = 5",
          body:
            "Compute the first count: `25 // 5 = 5` - there are five multiples of 5 in 1..25. `n` becomes 5.\n\n`result` is still 0; the next step adds this count.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "25", op: "//", right: "5", result: "5", verdictText: "multiples of 5" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5", state: "active" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Accumulate: result = 5",
          body: "`result += n` → `0 + 5 = 5`. These are the first 5s: one from each of 5, 10, 15, 20, 25.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "result", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Second pass: 5 // 5 = 1",
          body:
            "Divide again: `5 // 5 = 1`. Since `n` is already 25/5, this is `25 // 25` - the extra 5 hidden inside 25 (and inside 50, 75... in general).\n\n`n` becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "5", op: "//", right: "5", result: "1", verdictText: "multiples of 25" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "active" },
                { name: "result", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Accumulate: result = 6",
          body: "`result = 5 + 1 = 6`. The number 25 was counted twice: once as a multiple of 5, once as a multiple of 25.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "result", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Third pass: 1 // 5 = 0",
          body:
            "`1 // 5 = 0`, so `n` becomes 0 and `result += 0` changes nothing.\n\nNo multiples of 125 exist in 1..25 - that is why the last count is zero.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "5", result: "0", verdictText: "multiples of 125 - none here" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "result", value: "6" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → the loop ends",
          body:
            "The while condition `n > 0` is now False, so the loop exits. The contributions were 5 + 1 + 0 = 6.\n\nOnly about log₅ n iterations ran - for n = 10⁴ that is six passes, not ten thousand.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "contributions",
              entries: [
                { key: "n // 5", value: "5" },
                { key: "n // 25", value: "1" },
                { key: "n // 125", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "result", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Six zeros: one for every 5-factor in 25!. Six iterations instead of a 26-digit number - this is the interview answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "5 + 1 = 6 · O(log₅ n)" }],
        },
      ],
    },
  ],
};
