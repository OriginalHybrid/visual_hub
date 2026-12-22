import type { Lesson } from "../../lib/types";

export const consecutiveNumbersSum: Lesson = {
  question: 829,
  statement:
    "Given an integer `n`, return the number of ways to write `n` as the sum of one or more consecutive positive integers. Runs of any length count - including the single term `n` itself.",
  example: {
    input: "n = 9",
    output: "3",
    explanation: "9 = 9 = 4 + 5 = 2 + 3 + 4 - three different runs.",
  },
  tags: ["Math", "Enumeration"],
  approaches: [
    {
      id: "try-every-start",
      name: "Try every start",
      tagline: "For each first term, keep adding the next integer until the total reaches or passes n.",
      time: "O(n√n)",
      space: "O(1)",
      pseudocode: [
        "for start in 1..n:",
        "    total, k = 0, start",
        "    while total < n:",
        "        total += k",
        "        k += 1",
        "    if total == n:",
        "        count += 1",
        "return count",
      ],
      code: `def consecutive_numbers_sum(n):
    count = 0
    for start in range(1, n + 1):
        total, k = 0, start
        while total < n:
            total += k
            k += 1
        if total == n:
            count += 1
    return count`,
      steps: [
        {
          title: "start = 1: fresh total",
          body:
            "The outer loop fixes the first term of the run. For every `start` we reset `total = 0` and set `k = start` - the next integer to add.\n\nNothing is skipped: a run can begin anywhere from 1 to n, and the single term n is a run too.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "total", value: "0" },
                { name: "k", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add 1, 2, 3 → total 6",
          body:
            "`total < 9` holds, so terms are added one at a time: 0 + 1 = 1, then 1 + 2 = 3, then 3 + 3 = 6.\n\nThe run so far is [1, 2, 3] and `k` has advanced to 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "run from start = 1",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Add 4 → 10 overshoots",
          body:
            "The next term is 4: 6 + 4 = 10. Now `total < 9` is false, so the while loop stops. A run starting at 1 jumps from 6 straight past 9 - it can never equal 9.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "run from start = 1",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "4",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 9 → stop adding",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "10 ≠ 9 → try start = 2",
          body:
            "After the loop, `total == n` is checked: 10 is not 9, so `count` stays 0 and this run is discarded.\n\nThe next start begins from scratch with `total = 0` and `k = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "discarded run",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2" },
                { name: "total", value: "0" },
                { name: "k", value: "2" },
                { name: "count", value: "0" },
                { name: "10 == 9", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 2: total reaches 9",
          body:
            "From 2: 2 + 3 = 5 < 9, keep going; 5 + 4 = 9. The total lands exactly on n, so the while loop stops on equality.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "run from start = 2",
              values: [2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "+",
              right: "4",
              result: "9",
              verdict: "match",
              verdictText: "9 = n → stop",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "9" },
                { name: "k", value: "5" },
              ],
            },
          ],
        },
        {
          title: "9 == 9 → count = 1",
          body:
            "The check succeeds, so `count` becomes 1: 2 + 3 + 4 is the first valid representation.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "valid run",
              values: [2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "start = 4: 4 + 5 = 9",
          body:
            "start = 4 gives 4 + 5 = 9 on the second term - another exact hit, so `count` grows to 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "run from start = 4",
              values: [4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "5",
              result: "9",
              verdict: "match",
              verdictText: "9 = n",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "start = 9: one term",
          body:
            "start = 9: 0 + 9 = 9 at once, so `count` becomes 3. Starts above 9 would begin over n, and `range(1, n + 1)` ends at 9 anyway.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "run from start = 9",
              values: [9],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "9",
              result: "9",
              verdict: "match",
              verdictText: "9 = n",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "9" },
                { name: "count", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three runs sum to 9: [9], [4, 5] and [2, 3, 4]. The brute force re-adds terms from every start - correct, but it repeats a lot of work.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "9 · 4+5 · 2+3+4" },
          ],
        },
      ],
    },
    {
      id: "enumerate-lengths",
      name: "Enumerate run lengths",
      tagline: "For each length k, the start is forced: a = (n − k(k−1)/2) / k. Check whether it divides evenly.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "count, k = 0, 1",
        "while k * (k - 1) // 2 < n:",
        "    rest = n - k * (k - 1) // 2",
        "    if rest % k == 0:",
        "        count += 1",
        "    k += 1",
        "return count",
      ],
      code: `def consecutive_numbers_sum(n):
    count, k = 0, 1
    while k * (k - 1) // 2 < n:
        rest = n - k * (k - 1) // 2
        if rest % k == 0:
            count += 1
        k += 1
    return count`,
      steps: [
        {
          title: "Enumerate lengths, not starts",
          body:
            "A run of k terms starting at a sums to k·a + k(k-1)/2 = n, so solving for the start gives a = (n - k(k-1)/2) / k.\n\nInstead of guessing a, guess the length k = 1, 2, 3, ...: `triangle = k(k-1)/2` is the extra the run gains by counting up, and the loop stops once triangle ≥ n: the start must be at least 1, so once the triangle alone reaches n there is no room left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "triangle", value: "0" },
                { name: "count", value: "0" },
                { name: "n", value: "9" },
              ],
            },
          ],
        },
        {
          title: "k = 1: rest = 9 − 0",
          body:
            "First the while condition: triangle = 1·0/2 = 0 < 9, so k = 1 is allowed. `rest = n - triangle = 9 - 0 = 9` is what the k terms must cover after the counting-up part.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "0", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "triangle", value: "0" },
                { name: "rest", value: "9" },
              ],
            },
          ],
        },
        {
          title: "9 % 1 = 0 → count = 1",
          body:
            "`rest % k == 0`, so a = 9 // 1 = 9 is a whole number: the run [9]. `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "÷",
              right: "1",
              result: "9",
              verdict: "match",
              verdictText: "remainder 0 → a = 9",
            },
            { kind: "array", label: "run", values: [9], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "k = 2: rest = 9 − 1",
          body: "k = 2 gives triangle = 2·1/2 = 1 < 9, so continue: rest = 9 - 1 = 8.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "triangle", value: "1" },
                { name: "rest", value: "8" },
              ],
            },
          ],
        },
        {
          title: "8 % 2 = 0 → count = 2",
          body: "8 is even, so a = 8 // 2 = 4: the run [4, 5]. `count` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "÷",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "remainder 0 → a = 4",
            },
            { kind: "array", label: "run", values: [4, 5], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "k = 3: rest = 9 − 3",
          body: "triangle = 3·2/2 = 3 < 9 → rest = 9 - 3 = 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "triangle", value: "3" },
                { name: "rest", value: "6" },
              ],
            },
          ],
        },
        {
          title: "6 % 3 = 0 → count = 3",
          body: "a = 6 // 3 = 2 → the run [2, 3, 4]. `count` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "÷",
              right: "3",
              result: "2",
              verdict: "match",
              verdictText: "remainder 0 → a = 2",
            },
            { kind: "array", label: "run", values: [2, 3, 4], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "k = 4: rest = 9 − 6",
          body: "triangle = 4·3/2 = 6 < 9 → rest = 9 - 6 = 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "6", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "triangle", value: "6" },
                { name: "rest", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 % 4 ≠ 0 → k = 5 stops",
          body:
            "3 // 4 = 0 with remainder 3, so no run has length 4. `k` becomes 5 and triangle = 5·4/2 = 10 is no longer < 9 - the loop ends.\n\nWhile the loop runs, rest is always positive, so a = 0 never slips through as a start.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "÷", right: "4", result: "0 r 3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "triangle", value: "10" },
                { name: "10 < 9", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Lengths 1, 2 and 3 worked → [9], [4, 5] and [2, 3, 4]. Only about √(2n) lengths are examined, each with O(1) arithmetic.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "[9] · [4,5] · [2,3,4] · O(√n) time" },
          ],
        },
      ],
    },
    {
      id: "odd-divisors",
      name: "Count odd divisors",
      tagline: "Each run corresponds to exactly one odd divisor of n - factor the odd part and multiply exponents + 1.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "result = 1",
        "while n % 2 == 0:",
        "    n //= 2",
        "i = 3",
        "while i * i <= n:",
        "    count = 0",
        "    while n % i == 0:",
        "        n //= i",
        "        count += 1",
        "    result *= count + 1",
        "    i += 2",
        "if n != 1:",
        "    result *= 2",
        "return result",
      ],
      code: `def consecutive_numbers_sum(n):
    result = 1
    while n % 2 == 0:
        n //= 2
    i = 3
    while i * i <= n:
        count = 0
        while n % i == 0:
            n //= i
            count += 1
        result *= count + 1
        i += 2
    if n != 1:
        result *= 2
    return result`,
      steps: [
        {
          title: "Count odd divisors instead",
          body:
            "A run of length k starting at a sums to k(2a+k-1)/2 = n. Exactly one of k and 2a+k-1 is odd, it divides n, and mapping back each odd divisor of n produces exactly one run - so the answer is the number of odd divisors of n.\n\nPowers of 2 never matter: strip them with `while n % 2 == 0: n //= 2`. For 9 (odd) nothing is stripped; its odd divisors are 1, 3, 9.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "odd divisor → run",
              entries: [
                { key: "1", value: "[9]" },
                { key: "3", value: "[2, 3, 4]" },
                { key: "9", value: "[4, 5]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "result", value: "1" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 3 × 3 = 9 ≤ 9",
          body:
            "Now factor the odd part by trial division, i = 3, 5, 7, ... The loop runs while `i * i <= n` - if i² already exceeds n, n is prime (or 1) and has no smaller factor.\n\n3 × 3 = 9 ≤ 9, so 3 is tested.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "9 ≤ 9 → test i = 3" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "n", value: "9" },
              ],
            },
          ],
        },
        {
          title: "9 ÷ 3 = 3 → count = 1",
          body: "9 is divisible by 3: divide it out (n becomes 3) and record one factor.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "9", op: "÷", right: "3", result: "3", verdict: "match", verdictText: "remainder 0 → divide" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "3 ÷ 3 = 1 → count = 2",
          body: "Still divisible: 3 ÷ 3 = 1, count = 2. Now n = 1, so the inner loop ends - 1 % 3 is not 0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "÷", right: "3", result: "1", verdict: "match", verdictText: "remainder 0 → divide" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "result = 1 × 3 = 3",
          body:
            "Two factors of 3 mean the exponent is 2: there are 2 + 1 = 3 choices of exponent (0, 1, 2), i.e. divisors 1, 3, 9. `result *= count + 1` multiplies those choices in - the classic divisor-count formula.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "found" },
                { name: "i", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 25 > 1 → stop",
          body:
            "After `i += 2`, i = 5. The loop condition is checked against n = 1: 5 × 5 = 25 > 1, so trial division ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "5", op: "×", right: "5", result: "25", verdict: "too-big", verdictText: "25 > 1 → exit loop" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "n = 1 → nothing left",
          body:
            "A leftover n > 1 would be a prime with exponent 1 and would double `result`. Here n = 1, so the `if` is skipped and result stays 3.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "n != 1", value: "no", state: "muted" },
                { name: "result", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three odd divisors → three runs. Only odd trial divisors up to √n are examined, so the whole thing is O(√n) time and O(1) space.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "odd divisors 1, 3, 9" },
          ],
        },
      ],
    },
  ],
};
