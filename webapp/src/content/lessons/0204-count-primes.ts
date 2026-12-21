import type { Lesson } from "../../lib/types";

export const countPrimes: Lesson = {
  question: 204,
  statement:
    "Given an integer `n`, return the number of prime numbers that are strictly less than `n`. A prime is a number greater than 1 whose only divisors are 1 and itself.",
  example: {
    input: "n = 10",
    output: "4",
    explanation: "The primes below 10 are 2, 3, 5 and 7.",
  },
  tags: ["Math", "Enumeration", "Number Theory"],
  approaches: [
    {
      id: "trial-division",
      name: "Trial division",
      tagline: "For every candidate, try all divisors up to its square root.",
      time: "O(n√n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for m in 2 .. n-1:",
        "    is_prime = True",
        "    for d in 2 .. isqrt(m):",
        "        if m % d == 0:",
        "            is_prime = False",
        "            break",
        "    if is_prime:",
        "        count += 1",
        "return count",
      ],
      code: `def count_primes(n):
    count = 0
    for m in range(2, n):
        is_prime = True
        for d in range(2, int(m ** 0.5) + 1):
            if m % d == 0:
                is_prime = False
                break
        if is_prime:
            count += 1
    return count`,
      steps: [
        {
          title: "Test every number below n",
          body:
            "The plan is literal: for each `m` from 2 to n-1, decide whether it is prime and count the ones that are.\n\nOnly divisors `d ≤ √m` matter - if `m = a · b` with `a ≤ b`, then `a ≤ √m`, so the small factor is always found early.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "m", index: 0 }],
              caption: "the numbers 2..9 for n = 10",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "n", value: "10" }] },
          ],
        },
        {
          title: "m = 2: √2 ≈ 1.41 → no divisors",
          body:
            "`range(2, int(√2) + 1)` is `range(2, 2)` - empty. There is no `d` to try, so nothing can divide 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "m", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "√m", value: "1.41" },
                { name: "divisors tried", value: "none" },
              ],
            },
          ],
        },
        {
          title: "2 survives → count = 1",
          body:
            "`is_prime` was never set to False, so the `if` fires and `count` grows to 1. First prime found.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found" },
              pointers: [{ name: "m", index: 0 }],
            },
            { kind: "hash", label: "primes", entries: [{ key: "2", value: "prime", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "m = 4: try d = 2",
          body:
            "Skip ahead to 4, the first composite. `√4 = 2`, so `d = 2` is in range. Compute the remainder first: `4 % 2 = 0`.\n\nA zero remainder means 2 divides 4 exactly.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "m", index: 2 }],
            },
            {
              kind: "calc",
              label: "m % d",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 2 divides 4",
            },
          ],
        },
        {
          title: "4 has a divisor → not prime",
          body:
            "`is_prime = False` and `break`: once one divisor is found, trying more cannot change the verdict.\n\n`count` stays 2 - cell 4 is marked composite.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "m", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "is_prime", value: "False", state: "muted" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "m = 9: 9 % 2 = 1, then 9 % 3 = 0",
          body:
            "Jump to 9, the last composite below 10. `√9 = 3`, so both 2 and 3 are tried: the first remainder is 1, the second is 0.\n\nIn between, 5 and 7 had no divisor at all and were counted - so `count` is already 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "out", 7: "active" },
              pointers: [{ name: "m", index: 7 }],
            },
            { kind: "calc", left: "9", op: "%", right: "2", result: "1" },
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → 3 divides 9",
            },
          ],
        },
        {
          title: "9 is composite → not counted",
          body:
            "`is_prime = False` again. The count is still 4: the primes below 10 are exactly 2, 3, 5 and 7.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "out", 7: "out" },
              pointers: [{ name: "m", index: 7 }],
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "Return count = 4",
          body:
            "Every candidate has been tested once and the loop ends. Return `count`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "out", 7: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "primes: 2, 3, 5, 7" },
          ],
        },
      ],
    },
    {
      id: "primes-only",
      name: "Trial division by found primes",
      tagline: "Keep every prime found so far and divide only by those - composites are already proved useless.",
      time: "O(n · π(√n))",
      space: "O(π(n))",
      pseudocode: [
        "primes = []",
        "for m in 2 .. n-1:",
        "    is_prime = True",
        "    for p in primes:",
        "        if p * p > m: break",
        "        if m % p == 0:",
        "            is_prime = False",
        "            break",
        "    if is_prime: primes.append(m)",
        "return len(primes)",
      ],
      code: `def count_primes(n):
    primes = []
    for m in range(2, n):
        is_prime = True
        for p in primes:
            if p * p > m:
                break
            if m % p == 0:
                is_prime = False
                break
        if is_prime:
            primes.append(m)
    return len(primes)`,
      steps: [
        {
          title: "m = 2: primes is empty",
          body:
            "No prime has been found yet, so the inner loop has nothing to try - 2 is prime without any division.\n\nAppend it: `primes = [2]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active" },
              pointers: [{ name: "m", index: 0 }],
            },
            { kind: "hash", label: "primes", entries: [{ key: "2", value: "prime", state: "new" }] },
            { kind: "vars", items: [{ name: "len(primes)", value: "1" }] },
          ],
        },
        {
          title: "m = 3: p·p = 4 > 3 → stop",
          body:
            "For `m = 3` the first prime is `p = 2`. Before dividing, compute `p·p = 4`.\n\nSince `4 > 3`, 2 is already past √3 - break instead of dividing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "m", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > m = 3 → break",
            },
          ],
        },
        {
          title: "3 is prime → append",
          body:
            "No divisor was tested, so `is_prime` stays True and 3 joins the list: `primes = [2, 3]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "m", index: 1 }],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "prime" },
                { key: "3", value: "prime", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(primes)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "m = 4: 4 % 2 = 0",
          body:
            "Now `2·2 = 4` does **not** exceed 4, so the guard does not fire and we actually divide: `4 % 2 = 0`.\n\nA zero remainder proves 4 is composite.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "m", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdictText: "4 ≤ 4 → keep going",
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divides",
            },
          ],
        },
        {
          title: "4 is rejected",
          body:
            "`4 % 2 == 0`, so `is_prime = False`, `break`, and 4 is **not** appended. `primes` stays `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "m", index: 2 }],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "prime" },
                { key: "3", value: "prime" },
              ],
            },
            { kind: "vars", items: [{ name: "is_prime", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "m = 9: 9 % 2 = 1, 9 % 3 = 0",
          body:
            "Jump to 9. `p = 2`: `2·2 = 4 ≤ 9`, remainder `9 % 2 = 1`. Then `p = 3`: `3·3 = 9 ≤ 9`, remainder `9 % 3 = 0` → composite.\n\nThe list only holds 2, 3, 5 and 7, so those are the only divisors ever tried.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found", 6: "out", 7: "active" },
              pointers: [{ name: "m", index: 7 }],
            },
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "prime" },
                { key: "3", value: "prime" },
                { key: "5", value: "prime" },
                { key: "7", value: "prime" },
              ],
            },
            { kind: "calc", left: "9", op: "%", right: "2", result: "1" },
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divides",
            },
          ],
        },
        {
          title: "Return len(primes) = 4",
          body:
            "Candidates 2..9 left the list `[2, 3, 5, 7]`, so the answer is 4.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "primes (final)",
              entries: [
                { key: "2", value: "prime" },
                { key: "3", value: "prime" },
                { key: "5", value: "prime" },
                { key: "7", value: "prime" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "len([2, 3, 5, 7])" },
          ],
        },
      ],
    },
    {
      id: "sieve",
      name: "Sieve of Eratosthenes",
      tagline: "Assume everyone is prime, then strike out the multiples of each surviving prime.",
      time: "O(n log log n)",
      space: "O(n)",
      pseudocode: [
        "if n < 3: return 0",
        "is_prime = [True] * n",
        "is_prime[0] = is_prime[1] = False",
        "for p in 2 .. floor(sqrt(n)):",
        "    if is_prime[p]:",
        "        for multiple in p*p, p*p+p, ... < n:",
        "            is_prime[multiple] = False",
        "return count of True in is_prime",
      ],
      code: `def count_primes(n):
    if n < 3:
        return 0
    is_prime = [True] * n
    is_prime[0] = is_prime[1] = False
    for p in range(2, int(n ** 0.5) + 1):
        if is_prime[p]:
            for multiple in range(p * p, n, p):
                is_prime[multiple] = False
    return sum(is_prime)`,
      steps: [
        {
          title: "Build the flag array",
          body:
            "`is_prime` has one boolean per number `0..9`, all True. Then 0 and 1 are set to False - neither is prime.\n\nEverything else is only *assumed* prime for now.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out" },
              caption: "True by default, except 0 and 1",
            },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "p = 2: flag is True → prime",
          body:
            "The outer loop starts at `p = 2`. Check the flag first: `is_prime[2]` is True, so 2 is prime and its multiples must be struck.\n\nIf the flag were False we would skip - that is how composites stop doing work.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "vars", items: [{ name: "is_prime[2]", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Strike 4, 6, 8",
          body:
            "Multiples of 2 start at `p·p = 4`: any smaller multiple has a factor below p and was already struck. Step by p = 2 while below 10: 4, 6, 8.\n\nEach one is set to False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "active", 4: "compare", 6: "compare", 8: "compare" },
              pointers: [{ name: "p", index: 2 }],
              connectors: [
                { from: 2, to: 4, label: "×2", tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
                { from: 2, to: 8, tone: "muted" },
              ],
            },
          ],
        },
        {
          title: "p = 3: flag still True → prime",
          body:
            "Next `p = 3`: `is_prime[3]` was never struck (no smaller prime divides 3), so 3 is prime too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active", 4: "out", 6: "out", 8: "out" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "vars", items: [{ name: "is_prime[3]", value: "True", state: "found" }] },
          ],
        },
        {
          title: "3·3 = 9 → strike 9",
          body:
            "Multiples of 3 start at `3·3 = 9`; the next one is 12, already outside `0..9`. So exactly one cell changes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active", 4: "out", 6: "out", 8: "out", 9: "compare" },
              pointers: [{ name: "p", index: 3 }],
              connectors: [{ from: 3, to: 9, label: "×3", tone: "muted" }],
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
          ],
        },
        {
          title: "Loop ends after p = 3",
          body:
            "`√10 ≈ 3.16`, so the range only yields p = 2 and p = 3. Any composite below 10 has a factor ≤ √10, and all of those were already processed.\n\nNo further strikes are needed - 5 and 7 were simply never touched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "out", 6: "out", 8: "out", 9: "out" },
              caption: "struck: 4, 6, 8, 9 · untouched: 2, 3, 5, 7",
            },
            { kind: "calc", left: "√10", op: "≈", right: "3.16", result: "3", verdictText: "floor(3.16) = 3 → last p" },
          ],
        },
        {
          title: "Count the survivors → 4",
          body:
            "`sum(is_prime)` adds 1 for each True: positions 2, 3, 5 and 7 give **4**.\n\nThe composites 4, 6, 8 and 9 are False, exactly as struck.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out", 5: "found", 6: "out", 7: "found", 8: "out", 9: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log log n) · O(n) space" },
          ],
        },
      ],
    },
  ],
};
