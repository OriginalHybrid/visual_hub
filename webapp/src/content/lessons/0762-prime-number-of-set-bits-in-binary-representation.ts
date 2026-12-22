import type { Lesson } from "../../lib/types";

export const primeNumberOfSetBits: Lesson = {
  question: 762,
  statement:
    "Given two integers `left` and `right`, return how many numbers in the inclusive range `[left, right]` have a prime number of set bits in their binary representation. The set bits of a number are the `1`s in its binary form.",
  example: {
    input: "left = 6, right = 10",
    output: "4",
    explanation:
      "6 = 110 (2 bits), 7 = 111 (3), 9 = 1001 (2) and 10 = 1010 (2) have a prime bit count; 8 = 1000 has only 1 bit.",
  },
  tags: ["Math", "Bit Manipulation"],
  approaches: [
    {
      id: "binary-string-trial-division",
      name: "Binary string + trial division",
      tagline: "Turn each number into text, count the 1s, and test that count for primality the slow way.",
      time: "O((right − left + 1) · log right)",
      space: "O(log right)",
      pseudocode: [
        "def is_prime(n):",
        "    if n < 2: return False",
        "    d = 2",
        "    while d*d <= n:",
        "        if n % d == 0: return False",
        "        d += 1",
        "    return True",
        "count = 0",
        "for x in left..right:",
        "    bits = bin(x).count('1')",
        "    if is_prime(bits): count += 1",
        "return count",
      ],
      code: `def count_prime_set_bits(left, right):
    def is_prime(n):
        if n < 2:
            return False
        d = 2
        while d * d <= n:
            if n % d == 0:
                return False
            d += 1
        return True
    count = 0
    for x in range(left, right + 1):
        bits = bin(x).count("1")
        if is_prime(bits):
            count += 1
    return count`,
      steps: [
        {
          title: "Write the range in binary",
          body:
            "Before any decision, look at the raw data. Five numbers, five bit strings, and the number of set bits in each - that last row is the only thing that matters later.\n\nThe loop will visit exactly these five values.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "the range",
              rows: [
                ["x", 6, 7, 8, 9, 10],
                ["bin", "110", "111", "1000", "1001", "1010"],
                ["#1s", 2, 3, 1, 2, 2],
              ],
              caption: "every number and its set-bit count",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6" },
                { name: "right", value: "10" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 6: count the 1s",
          body:
            "Take the first number, 6, written as `110`. The string method is as literal as it gets: convert to binary text, then count the `'1'` characters.\n\nTwo of the three characters are set, so `bits = 2`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "6 in binary",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "found", 1: "found", 2: "muted" },
              caption: "two set bits",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "6" },
                { name: "bits", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Is 2 prime? 2 × 2 = 4",
          body:
            "`is_prime(2)` starts with `d = 2` and checks `d*d <= n`: `2 × 2 = 4`, which is already bigger than 2. The loop body never runs, so no divisor is found and it returns True.\n\n2 is prime, so `count` becomes 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 2 → no divisor → prime",
            },
            {
              kind: "vars",
              items: [
                { name: "is_prime(2)", value: "True", state: "found" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7: 3 bits → prime",
          body:
            "7 is `111` - three set bits. For `is_prime(3)`, `2 × 2 = 4 > 3`, so the loop is skipped again and 3 counts as prime.\n\n`count` becomes 2.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "7 in binary",
              chars: true,
              values: ["1", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 3 → prime",
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "3" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 8: 1 bit is not prime",
          body:
            "8 is `1000`: only one set bit. This time the guard `if n < 2` fires - 1 has no divisors to test, but it is not prime by definition.\n\nSo `count` stays at 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "8 in binary",
              chars: true,
              values: ["1", "0", "0", "0"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "n < 2 → return False",
            },
            {
              kind: "vars",
              items: [
                { name: "is_prime(1)", value: "False", state: "muted" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 9: 2 bits → prime",
          body:
            "9 is `1001`, two set bits. The trial division for 2 is the same as before: `2 × 2 = 4 > 2` → prime.\n\n`count` becomes 3.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "9 in binary",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 2 → prime",
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "2" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 10: 2 bits → prime",
          body:
            "10 is `1010`, again two set bits, so it is prime-counted too. `count` reaches 4.\n\nEvery number in the range has now been tested.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "10 in binary",
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > 2 → prime",
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "2" },
                { name: "count", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop ends and the counter is returned: four numbers - 6, 7, 9 and 10 - had a prime number of set bits.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "summary",
              rows: [
                ["x", 6, 7, 8, 9, 10],
                ["#1s", 2, 3, 1, 2, 2],
                ["prime?", "yes", "yes", "no", "yes", "yes"],
              ],
              states: {
                "2,1": "found", "2,2": "found", "2,3": "out", "2,4": "found", "2,5": "found",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "count of prime set-bit numbers" },
          ],
        },
      ],
    },
    {
      id: "kernighan-prime-set",
      name: "Clear lowest bit + prime set",
      tagline: "Count bits by repeatedly clearing the lowest 1, and replace trial division with an O(1) set lookup.",
      time: "O((right − left + 1) · log right)",
      space: "O(1)",
      pseudocode: [
        "primes = {2, 3, 5, 7, 11, 13, 17, 19}",
        "count = 0",
        "for x in left..right:",
        "    n, bits = x, 0",
        "    while n:",
        "        n = n & (n - 1)     # clear the lowest set bit",
        "        bits += 1",
        "    if bits in primes: count += 1",
        "return count",
      ],
      code: `def count_prime_set_bits(left, right):
    primes = {2, 3, 5, 7, 11, 13, 17, 19}
    count = 0
    for x in range(left, right + 1):
        n, bits = x, 0
        while n:
            n &= n - 1
            bits += 1
        if bits in primes:
            count += 1
    return count`,
      steps: [
        {
          title: "Why that prime set is enough",
          body:
            "The constraints cap `right` at 10⁶, which is below 2²⁰ - so no number here has more than 20 bits. The possible bit counts are 0 to 20, and the primes among them are exactly `{2, 3, 5, 7, 11, 13, 17, 19}`.\n\nThat turns the primality test into a single set lookup.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "prime" },
                { key: "3", value: "prime" },
                { key: "5", value: "prime" },
                { key: "7", value: "prime" },
                { key: "11", value: "prime" },
                { key: "13", value: "prime" },
                { key: "17", value: "prime" },
                { key: "19", value: "prime" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "≤ 10⁶" },
                { name: "max bits", value: "20" },
              ],
            },
          ],
        },
        {
          title: "x = 6: clear the lowest 1",
          body:
            "`n & (n - 1)` is the classic trick: subtracting 1 flips the lowest set bit to 0 and everything below it to 1, so the AND wipes exactly that bit.\n\nFor `n = 6 = 110`: `n - 1 = 101`, and `110 & 101 = 100`. One bit is gone, `bits = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "n = 6",
              chars: true,
              values: ["1", "1", "0"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              caption: "the lowest set bit is about to be cleared",
            },
            {
              kind: "calc",
              left: "110",
              op: "&",
              right: "101",
              result: "100",
              verdictText: "n & (n − 1) clears the rightmost 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "bits", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "n = 4: clear again → 0",
          body:
            "`n = 4 = 100` still has a set bit: `n - 1 = 011` and `100 & 011 = 000`.\n\nNow `n` is 0, the while loop ends, and `bits = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "n = 4",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "compare", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              left: "100",
              op: "&",
              right: "011",
              result: "000",
              verdictText: "the last set bit is cleared",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "bits", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "6 → 2 bits → in the set",
          body:
            "The count stopped at 2, and `2 in primes` is a single hash lookup: True. `count` becomes 1.\n\nNo division was needed anywhere.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "in the set", state: "found" },
                { key: "3", value: "prime", state: "muted" },
                { key: "5", value: "prime", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "2" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7: 3 clears → prime",
          body:
            "`7 = 111` clears to `110`, then `100`, then `000` - three iterations, `bits = 3`. And 3 is in the prime set.\n\n`count` becomes 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n chain", value: "7 → 6 → 4 → 0" },
                { name: "bits", value: "3", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [{ key: "3", value: "in the set", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "x = 8: 1 clear → not prime",
          body:
            "`8 = 1000` becomes `0000` in one step, so `bits = 1`. The lookup `1 in primes` is False.\n\n`count` stays at 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n chain", value: "8 → 0" },
                { name: "bits", value: "1", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [{ key: "1", value: "not in the set", state: "muted" }],
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "2" }],
            },
          ],
        },
        {
          title: "x = 9: 2 clears → prime",
          body:
            "`9 = 1001` clears to `1000`, then `0000`: two iterations, `bits = 2`, which is prime.\n\n`count` becomes 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n chain", value: "9 → 8 → 0" },
                { name: "bits", value: "2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [{ key: "2", value: "in the set", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: "x = 10: 2 clears → prime",
          body:
            "`10 = 1010` clears to `1000`, then `0000`: `bits = 2` again, prime again.\n\n`count` reaches 4, the same answer as the slow approach - with far less work per number.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n chain", value: "10 → 8 → 0" },
                { name: "bits", value: "2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [{ key: "2", value: "in the set", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "count", value: "4", state: "found" }],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop is done: four numbers had a prime number of set bits. Each number cost only as many iterations as it has set bits, plus one set lookup.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O((right − left + 1) · log right) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP count",
      tagline: "Count every number ≤ x with a prime popcount at once, using binomial coefficients - no loop over the range.",
      time: "O(log² right)",
      space: "O(1)",
      pseudocode: [
        "primes = {2, 3, 5, 7, 11, 13, 17, 19}",
        "count_upto(x):                  # numbers in [0, x] with prime popcount",
        "    if x < 0: return 0",
        "    total, bits = 0, 0",
        "    for i from the highest bit of x down to 0:",
        "        if bit i of x is 1:",
        "            for k in 0..i:       # k more ones among i free bits",
        "                if bits + k in primes: total += C(i, k)",
        "            bits += 1            # x's own bit is now fixed",
        "    if bits in primes: total += 1   # x itself",
        "    return total",
        "return count_upto(right) - count_upto(left - 1)",
      ],
      code: `from math import comb
def count_prime_set_bits(left, right):
    primes = {2, 3, 5, 7, 11, 13, 17, 19}
    def count_upto(x):
        if x < 0:
            return 0
        total, bits = 0, 0
        for i in range(x.bit_length() - 1, -1, -1):
            if (x >> i) & 1:
                for k in range(i + 1):
                    if bits + k in primes:
                        total += comb(i, k)
                bits += 1
        if bits in primes:
            total += 1
        return total
    return count_upto(right) - count_upto(left - 1)`,
      steps: [
        {
          title: "Count up to a bound",
          body:
            "The range answer can be written as `F(right) - F(left - 1)`, where `F(x)` counts numbers in `[0, x]` with a prime popcount. For `[6, 10]` that is `F(10) - F(5)`.\n\nIf `F` is cheap, the whole problem is cheap - no matter how wide the range is.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "numbers 0..10",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "active", 7: "active", 8: "active", 9: "active", 10: "active" },
              window: { from: 6, to: 10 },
              caption: "[6, 10] = [0, 10] minus [0, 5]",
            },
          ],
        },
        {
          title: "x = 10: the top bit is 1",
          body:
            "Walk `x = 1010` from its highest bit down. When bit `i` is 1, every number that matches `x` above `i` but has 0 here is smaller than `x`, and its lower `i` bits are free.\n\nAt `i = 3` that is `0xxx`: pick `k` ones among 3 bits, so the popcount is `bits + k = k`. Only `k = 2` (`C(3,2) = 3` numbers) and `k = 3` (`C(3,3) = 1`) are prime - add 4. Then fix `x`'s bit: `bits = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "active" },
              pointers: [{ name: "i = 3", index: 0 }],
            },
            {
              kind: "matrix",
              label: "free bits below i = 3",
              rows: [
                ["k", 0, 1, 2, 3],
                ["C(3,k)", 1, 3, 3, 1],
                ["bits+k", 1, 2, 3, 4],
                ["prime?", "no", "yes", "yes", "no"],
              ],
              states: { "3,2": "found", "3,3": "found" },
              caption: "3 + 1 = 4 completions counted",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "found" },
                { name: "bits", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: bit 0, keep walking",
          body:
            "The bit is 0, so there is no smaller branch to count here - a number with the same prefix and a 1 at this position would be *larger* than `x`.\n\nNothing changes: `total = 4`, `bits = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "visited", 1: "muted" },
              pointers: [{ name: "i = 2", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "bits", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: one free bit",
          body:
            "Bit 1 is 1, so the branch `100x` (one free bit) covers 8 and 9 - both smaller than `x`. Now `bits = 1`, and we need `1 + k` prime: `k = 0` gives 1 (no), `k = 1` gives 2 (yes) - add `C(1,1) = 1`.\n\nFix the bit: `bits = 2`, `total = 5`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i = 1", index: 2 }],
            },
            {
              kind: "matrix",
              label: "free bits below i = 1",
              rows: [
                ["k", 0, 1],
                ["C(1,k)", 1, 1],
                ["bits+k", 1, 2],
                ["prime?", "no", "yes"],
              ],
              states: { "3,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "5", state: "found" },
                { name: "bits", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: count x itself",
          body:
            "The last bit is 0, so no branch is added. After the loop the prefix equals `x` exactly, and `bits = 2` is prime - so `x` itself is counted once more.\n\n`F(10) = 5 + 1 = 6`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "x = 10",
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "2" },
                { name: "F(10)", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "F(5): C(2,2) at i = 2",
          body:
            "Repeat for `5 = 101`. At `i = 2` the bit is 1 and the suffix has 2 free bits, with `bits = 0`: only `k = 2` makes `0 + 2 = 2` prime, so add `C(2,2) = 1`.\n\nFix the bit: `bits = 1`, `total = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "x = 5",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i = 2", index: 0 }],
            },
            {
              kind: "matrix",
              label: "free bits below i = 2",
              rows: [
                ["k", 0, 1, 2],
                ["C(2,k)", 1, 2, 1],
                ["bits+k", 0, 1, 2],
                ["prime?", "no", "no", "yes"],
              ],
              states: { "3,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "found" },
                { name: "bits", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "F(5): the last bit adds 0",
          body:
            "At `i = 0` the bit is 1, but `bits + 0 = 1` is not prime, so `C(0,0) = 1` is *not* added. After the loop `bits = 2` is prime, so 5 itself is counted.\n\n`F(5) = 1 + 0 + 1 = 2`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "bits", value: "2" },
                { name: "F(5)", value: "2", state: "found" },
              ],
            },
            {
              kind: "matrix",
              label: "both bounds",
              rows: [
                ["x", 10, 5],
                ["F(x)", 6, 2],
              ],
              states: { "1,1": "found", "1,2": "found" },
            },
          ],
        },
        {
          title: "Subtract: 6 − 2 = 4",
          body:
            "The numbers in `[6, 10]` are exactly `[0, 10]` minus `[0, 5]`, so `F(10) - F(5) = 6 - 2 = 4`.\n\nOnly `O(log right)` bit positions are visited - the width of the range never enters the cost.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "F(10) = 6",
              op: "−",
              right: "F(5) = 2",
              result: "4",
              verdict: "match",
              verdictText: "same answer as the other approaches",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(log² right) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
