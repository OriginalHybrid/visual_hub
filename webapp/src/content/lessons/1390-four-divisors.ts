import type { Lesson } from "../../lib/types";

export const fourDivisors: Lesson = {
  question: 1390,
  statement:
    "Given an integer array `nums`, return the sum of the divisors of every integer in `nums` that has exactly four divisors. If no such integer exists, return 0.",
  example: {
    input: "nums = [21, 4, 7]",
    output: "32",
    explanation:
      "21 has exactly four divisors (1, 3, 7, 21) → 32. 4 has three (1, 2, 4) and 7 has two (1, 7), so they contribute nothing.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every number, test every candidate divisor from 1 to the number itself.",
      time: "O(n · max(nums))",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for num in nums:",
        "    divs = []",
        "    for d in 1..num:",
        "        if num % d == 0: divs.append(d)",
        "    if len(divs) == 4: total += sum(divs)",
        "return total",
      ],
      code: `def sum_four_divisors(nums):
    total = 0
    for num in nums:
        divs = []
        for d in range(1, num + 1):
            if num % d == 0:
                divs.append(d)
        if len(divs) == 4:
            total += sum(divs)
    return total`,
      steps: [
        {
          title: "Start with num = 21",
          body:
            "Go through the array one number at a time. For `21`, `divs` starts empty and `d` will run from 1 to 21.\n\nEach candidate is tested with one modulo: `21 % d == 0` means `d` divides 21.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "num", value: "21" },
                { name: "divs", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "d = 1 divides 21",
          body:
            "`21 % 1 = 0`, so the check passes and `d = 1` is appended to `divs`.\n\nEvery integer is divisible by 1, so the first divisor is free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → append",
            },
            {
              kind: "array",
              label: "divs",
              values: [1],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "d = 2 does not divide 21",
          body:
            "`21 % 2 = 1`. A non-zero remainder means 2 is not a divisor, so nothing is appended and the loop moves on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "2",
              result: "1",
            },
            {
              kind: "array",
              label: "divs",
              values: [1],
            },
          ],
        },
        {
          title: "d = 3 divides 21",
          body:
            "`21 % 3 = 0` → append 3. Its partner 7 will show up later, when `d` reaches 7.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → append",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 3],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Keep scanning up to 21",
          body:
            "The loop keeps testing every `d` up to `num`. At `d = 7` it appends 7, and at `d = 21` it appends 21 itself.\n\nFinal list: `[1, 3, 7, 21]` - exactly four divisors.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 3, 7, 21],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "4" },
                { name: "sum(divs)", value: "32" },
              ],
            },
          ],
        },
        {
          title: "Exactly 4 → total += 32",
          body:
            "`len(divs) == 4`, so 21 qualifies: add `1 + 3 + 7 + 21 = 32` to `total`.\n\nAny other count would skip the number entirely.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "4" },
                { name: "sum(divs)", value: "32" },
                { name: "total", value: "32", state: "new" },
              ],
            },
          ],
        },
        {
          title: "num = 4 → only three",
          body:
            "Divisors of 4 are `[1, 2, 4]`: 2 is listed once because `2 * 2 = 4`. Three divisors is not four, so `total` is untouched.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 2, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "3", state: "muted" },
                { name: "total", value: "32" },
              ],
            },
          ],
        },
        {
          title: "num = 7 → only two",
          body:
            "7 is prime, so its divisors are just `[1, 7]`. Rejected as well - `total` stays 32.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "2", state: "muted" },
                { name: "total", value: "32" },
              ],
            },
          ],
        },
        {
          title: "Return 32",
          body:
            "The array is exhausted. Only 21 had exactly four divisors, so `total = 32` is returned.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "32",
              sub: "21 → 1 + 3 + 7 + 21",
            },
          ],
        },
      ],
    },
    {
      id: "sqrt-scan",
      name: "Scan up to √num",
      tagline:
        "Divisors come in pairs d and num // d, so test d only while d * d <= num and stop early once more than four appear.",
      time: "O(n · √max(nums))",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for num in nums:",
        "    divs, d = [], 1",
        "    while d * d <= num:",
        "        if num % d == 0:",
        "            divs.append(d)",
        "            if d != num // d: divs.append(num // d)",
        "            if len(divs) > 4: break",
        "        d += 1",
        "    if len(divs) == 4: total += sum(divs)",
        "return total",
      ],
      code: `def sum_four_divisors(nums):
    total = 0
    for num in nums:
        divs, d = [], 1
        while d * d <= num:
            if num % d == 0:
                divs.append(d)
                if d != num // d:
                    divs.append(num // d)
                    if len(divs) > 4:
                        break
            d += 1
        if len(divs) == 4:
            total += sum(divs)
    return total`,
      steps: [
        {
          title: "num = 21, d = 1",
          body:
            "Divisors come in pairs: if `d` divides `num`, so does `num // d`. Testing only `d * d <= num` covers every pair from its smaller half.\n\nAt `d = 1`: `1 * 1 <= 21` and `21 % 1 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisor",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "divs", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Pair 1 with 21",
          body:
            "Append the small half, then its partner `21 // 1 = 21` since the two differ.\n\n`divs = [1, 21]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "21",
              op: "÷",
              right: "1",
              result: "21",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 21],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "d = 2 → not a divisor",
          body:
            "`4 <= 21` but `21 % 2 = 1`, so nothing is appended. `d` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "2",
              result: "1",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 21],
            },
          ],
        },
        {
          title: "d = 3 divides 21",
          body:
            "`9 <= 21` and `21 % 3 = 0` → append 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisor",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 21, 3],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Pair 3 with 7",
          body:
            "`3 != 21 // 3 = 7`, so 7 is appended too. `divs = [1, 21, 3, 7]` now has four entries - the early exit only fires when there are more than four.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "21",
              op: "÷",
              right: "3",
              result: "7",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 21, 3, 7],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "d = 4, then the loop stops",
          body:
            "`d = 4`: `16 <= 21` but `21 % 4 = 1`. Next `d = 5`: `25 > 21`, so the while condition fails and the scan ends.\n\nWe never test 6..21 - their partners were already recorded.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "5 × 5 = 25",
              op: ">",
              right: "21",
              result: "True → stop",
            },
            {
              kind: "vars",
              items: [{ name: "d", value: "5" }],
            },
          ],
        },
        {
          title: "Four divisors → total = 32",
          body:
            "`len(divs) == 4` → add the sum (order does not matter): `1 + 21 + 3 + 7 = 32`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "divs",
              values: [1, 21, 3, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "4" },
                { name: "sum(divs)", value: "32" },
                { name: "total", value: "32", state: "new" },
              ],
            },
          ],
        },
        {
          title: "num = 4: d = 1 pairs 4",
          body:
            "New number, so `d` resets to 1: append 1, and the partner `4 // 1 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "1",
              result: "0",
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 4],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "d = 2 pairs with itself",
          body:
            "`4 % 2 = 0` → append 2, but `2 == 4 // 2`, so the partner is the same number and is appended only once.\n\nNext `d = 3`: `9 > 4` → stop. `len(divs) = 3`, so 4 is rejected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "divs",
              values: [1, 4, 2],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "4 // 2",
              result: "True",
              verdictText: "append once",
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "3", state: "muted" },
                { name: "total", value: "32" },
              ],
            },
          ],
        },
        {
          title: "num = 7 → rejected",
          body:
            "`d = 1` gives `[1, 7]`; `d = 2` fails (`7 % 2 = 1`) and `d = 3` stops (`9 > 7`). Only two divisors, so nothing is added.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "divs",
              values: [1, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "len(divs)", value: "2", state: "muted" },
                { name: "total", value: "32" },
              ],
            },
          ],
        },
        {
          title: "Return 32",
          body:
            "The loop over `nums` ends. Only 21 contributed, so the answer is 32.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "32",
              sub: "O(n · √max) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "prime-factorization",
      name: "Prime factorization",
      tagline:
        "Four divisors means the number is p³ or p·q for distinct primes - factorize and test the shape.",
      time: "O(n · √max(nums))",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for num in nums:",
        "    x, d, factors = num, 2, []",
        "    while d * d <= x:",
        "        e = 0",
        "        while x % d == 0: x //= d; e += 1",
        "        if e: factors.append((d, e))",
        "        d += 1 if d == 2 else 2",
        "    if x > 1: factors.append((x, 1))",
        "    if len(factors) == 1 and factors[0][1] == 3: total += 1 + p + p² + p³",
        "    elif len(factors) == 2 and both exponents 1: total += (1 + p) * (1 + q)",
        "return total",
      ],
      code: `def sum_four_divisors(nums):
    total = 0
    for num in nums:
        x, d, factors = num, 2, []
        while d * d <= x:
            e = 0
            while x % d == 0:
                x //= d
                e += 1
            if e:
                factors.append((d, e))
            d += 1 if d == 2 else 2
        if x > 1:
            factors.append((x, 1))
        if len(factors) == 1 and factors[0][1] == 3:
            p = factors[0][0]
            total += 1 + p + p**2 + p**3
        elif len(factors) == 2 and factors[0][1] == factors[1][1] == 1:
            p, q = factors[0][0], factors[1][0]
            total += (1 + p) * (1 + q)
    return total`,
      steps: [
        {
          title: "Factorize 21: d = 2",
          body:
            "The number of divisors is decided by the prime factorization. Start with `x = 21` and `d = 2`.\n\n`21 % 2 = 1`: `e` stays 0, nothing is recorded, and `d` moves to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "21",
              op: "%",
              right: "2",
              result: "1",
            },
            {
              kind: "hash",
              label: "factors · prime → exponent",
              entries: [],
              emptyHint: "no prime factors yet",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "21" },
                { name: "d", value: "2" },
                { name: "e", value: "0" },
              ],
            },
          ],
        },
        {
          title: "d = 3 divides → x = 7",
          body:
            "`21 % 3 = 0`, so divide it out: `x = 21 // 3 = 7`, `e = 1`. Then `7 % 3 = 1` stops the inner loop.\n\nRecord the factor `(3, 1)` - 3 appears with exponent 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "21",
              op: "÷",
              right: "3",
              result: "7",
            },
            {
              kind: "hash",
              label: "factors · prime → exponent",
              entries: [{ key: "3", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "7" },
                { name: "d", value: "3" },
                { name: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "d = 5 > √7 → stop",
          body:
            "`25 > 7`, so the while loop ends. Since `x = 7 > 1`, the leftover 7 is prime and is recorded with exponent 1.\n\n`factors = [(3, 1), (7, 1)]`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "5 × 5 = 25",
              op: ">",
              right: "7",
              result: "True → exit",
            },
            {
              kind: "hash",
              label: "factors · prime → exponent",
              entries: [
                { key: "3", value: "1" },
                { key: "7", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "x", value: "7" }, { name: "d", value: "5" }],
            },
          ],
        },
        {
          title: "Two distinct primes → (1+3)(1+7)",
          body:
            "If `num = p * q` with distinct primes, the divisors are exactly `1, p, q, pq` - four of them, summing to `(1 + p)(1 + q)`.\n\nHere `(1 + 3) * (1 + 7) = 4 * 8 = 32`, added to `total`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "factors",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "7", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "(1 + 3)",
              op: "×",
              right: "(1 + 7)",
              result: "32",
              verdict: "match",
              verdictText: "four divisors → add",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "32", state: "new" }],
            },
          ],
        },
        {
          title: "num = 4: 2 divides twice",
          body:
            "`4 % 2 = 0` → `x = 2`, `e = 1`; still `2 % 2 = 0` → `x = 1`, `e = 2`. The factor `(2, 2)` is recorded.\n\n`d = 3`: `9 > 1` → stop, and `x = 1` is not recorded again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "factors · prime → exponent",
              entries: [{ key: "2", value: "2", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "d", value: "3" },
                { name: "e", value: "2" },
              ],
            },
          ],
        },
        {
          title: "p² has three divisors → reject",
          body:
            "One prime with exponent 2 gives the divisors `1, 2, 4` - three, not four. The shape test needs exponent 3 (`p³`) or two distinct primes, so 4 is skipped.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "divisors of 4",
              values: [1, 2, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "len(divisors)", value: "3", state: "muted" },
                { name: "total", value: "32" },
              ],
            },
          ],
        },
        {
          title: "num = 7: leftover prime → reject",
          body:
            "`d = 2` fails and `d = 3` exceeds √7, so the leftover `x = 7` is recorded as `(7, 1)`. One prime with exponent 1 is not `p³` - rejected.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [21, 4, 7],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "factors · prime → exponent",
              entries: [{ key: "7", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "32" }],
            },
          ],
        },
        {
          title: "Return 32",
          body:
            "Only 21 matched a valid shape (`p * q`), so `total = 32` is returned.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "32",
              sub: "21 = 3 × 7 → (1+3)(1+7)",
            },
          ],
        },
      ],
    },
  ],
};
