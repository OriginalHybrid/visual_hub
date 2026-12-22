import type { Lesson } from "../../lib/types";

export const primeArrangements: Lesson = {
  question: 1175,
  statement:
    "Given `n`, count the permutations of `1..n` in which every prime number sits on a prime position (1-indexed). Return that count modulo `10^9 + 7`.",
  example: {
    input: "n = 5",
    output: "12",
    explanation:
      "The primes {2, 3, 5} can be ordered among the prime positions {2, 3, 5} in 3! = 6 ways, and {1, 4} among the remaining positions in 2! = 2 ways: 6 · 2 = 12.",
  },
  tags: ["Math", "Combinatorics", "Prime Sieve"],
  approaches: [
    {
      id: "every-permutation",
      name: "Try every permutation",
      tagline: "Enumerate all n! orderings and keep the ones that put primes on prime positions.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for perm in permutations(1..n):",
        "    ok = True",
        "    for i in 0..n-1:",
        "        if prime(perm[i]) != prime(i + 1): ok = False",
        "    if ok: count += 1",
        "return count % MOD",
      ],
      code: `from itertools import permutations
def num_prime_arrangements(n):
    MOD = 10**9 + 7
    def is_prime(x):
        if x < 2:
            return False
        for d in range(2, int(x ** 0.5) + 1):
            if x % d == 0:
                return False
        return True
    count = 0
    for perm in permutations(range(1, n + 1)):
        if all(is_prime(perm[i]) == is_prime(i + 1) for i in range(n)):
            count += 1
    return count % MOD`,
      steps: [
        {
          title: "n = 5: check every ordering",
          body:
            "A permutation puts each number of `1..5` in exactly one position. The rule compares two properties: position `i` (1-based) must be prime exactly when the number sitting there is prime.\n\nThere are 5! = 120 orderings to test. Note that the set of prime positions and the set of prime values are the same set {2, 3, 5} - highlighted below.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found", 2: "found", 4: "found" },
              caption: "prime positions = prime values = {2, 3, 5}",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "orderings", value: "5! = 120" },
                { name: "prime slots", value: "3" },
              ],
            },
          ],
        },
        {
          title: "[1, 2, 3, 4, 5]: all checks pass",
          body:
            "Check the identity ordering. Position 2 holds 2, position 3 holds 3, position 5 holds 5 - every prime position holds a prime, shown as ✓ rows. Positions 1 and 4 hold 1 and 4, both non-prime, so nothing is misplaced either.\n\nEvery comparison passed, so `ok` stays True.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 1: "found", 2: "found", 4: "found" },
              caption: "index label = position",
            },
            {
              kind: "hash",
              label: "prime position → value",
              entries: [
                { key: "pos 2", value: "2 ✓", state: "found" },
                { key: "pos 3", value: "3 ✓", state: "found" },
                { key: "pos 5", value: "5 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "ok", value: "True", state: "found" }] },
          ],
        },
        {
          title: "ok → count = 1",
          body:
            "Because `ok` is True, the counter grows: `count = 0 + 1 = 1`.\n\nThis increment is the only place a valid ordering is counted - everything before it just sets `ok`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "ok → count += 1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "[1, 2, 4, 3, 5] fails",
          body:
            "A different ordering exposes a mismatch: position 3 is prime but holds 4, which is not prime. And 3, which is prime, sits on position 4, which is not prime.\n\nOne bad row is enough: `ok` becomes False and `count` stays 1.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 2: "compare", 3: "compare" },
            },
            {
              kind: "hash",
              label: "prime position → value",
              entries: [
                { key: "pos 2", value: "2 ✓", state: "found" },
                { key: "pos 3", value: "4 ✗", state: "active" },
                { key: "pos 5", value: "5 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "[4, 2, 5, 1, 3] passes",
          body:
            "The primes do not need to stay in order - here 2, 5 and 3 occupy positions 2, 3 and 5, while the non-primes 4 and 1 take positions 1 and 4.\n\nEvery prime position checks out again: `count = 2`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [4, 2, 5, 1, 3],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "found", 2: "found", 3: "visited", 4: "found" },
            },
            {
              kind: "hash",
              label: "prime position → value",
              entries: [
                { key: "pos 2", value: "2 ✓", state: "found" },
                { key: "pos 3", value: "5 ✓", state: "found" },
                { key: "pos 5", value: "3 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "120 orderings → 12 valid",
          body:
            "The loop finishes: 12 of the 120 orderings pass. Look at why: a valid ordering is exactly a shuffle of the 3 primes among the 3 prime positions (6 ways) times a shuffle of the 2 other numbers among the remaining positions (2 ways).\n\nThat product is the whole solution - and it needs no enumeration at all.",
          pseudoLine: 6,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "The pattern",
            text: "12 = 3! · 2! is not a coincidence. Any valid permutation splits into a prime shuffle and a non-prime shuffle, so counting beats listing.",
          },
          visual: [
            { kind: "vars", items: [{ name: "orderings", value: "120" }, { name: "valid", value: "12", state: "found" }] },
            { kind: "answer", label: "return", value: "12", sub: "12 of the 120 orderings of 1..5" },
          ],
        },
      ],
    },
    {
      id: "trial-division-factorials",
      name: "Count primes + factorials",
      tagline: "Count the primes with trial division, then multiply cnt! and (n − cnt)!.",
      time: "O(n√n)",
      space: "O(1)",
      pseudocode: [
        "cnt = 0",
        "for x in 1..n:",
        "    for d in 2..√x: if x % d == 0: skip x",
        "    if x is prime: cnt += 1",
        "ways = 1",
        "for k in 2..cnt:",
        "    ways = ways * k % MOD",
        "for k in 2..(n − cnt):",
        "    ways = ways * k % MOD",
        "return ways",
      ],
      code: `def num_prime_arrangements(n):
    MOD = 10**9 + 7
    def is_prime(x):
        if x < 2:
            return False
        for d in range(2, int(x ** 0.5) + 1):
            if x % d == 0:
                return False
        return True
    cnt = 0
    for x in range(1, n + 1):
        if is_prime(x):
            cnt += 1
    ways = 1
    for k in range(2, cnt + 1):
        ways = ways * k % MOD
    for k in range(2, n - cnt + 1):
        ways = ways * k % MOD
    return ways`,
      steps: [
        {
          title: "Only the count matters",
          body:
            "A valid ordering is built in two independent moves: place the primes into the prime positions, then fill the remaining positions with the rest. With `cnt` primes that is `cnt!` orderings for the primes and `(n − cnt)!` for everything else.\n\nSo the problem reduces to counting primes up to n - everything after that is multiplication.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found", 2: "found", 4: "found" },
              caption: "prime positions = prime values = {2, 3, 5}",
            },
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "?" },
                { name: "prime slots", value: "3" },
                { name: "primes", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 1: the guard fires",
          body:
            "Trial division tests every `d` from 2 up to √x. For `x = 1` that range is empty - but 1 is not prime by definition, so the `x < 2` guard returns False before any division.\n\n`cnt` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "x < 2 → not prime" },
            { kind: "vars", items: [{ name: "cnt", value: "0" }] },
          ],
        },
        {
          title: "x = 2: no divisor below √2",
          body:
            "√2 ≈ 1.41, so `range(2, 2)` is empty - no candidate divisor exists. Falling out of the loop returns True.\n\n`cnt = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "d tested", entries: [], emptyHint: "none: √2 ≈ 1.41 < 2" },
            { kind: "vars", items: [{ name: "prime(2)", value: "True", state: "found" }, { name: "cnt", value: "1", state: "found" }] },
          ],
        },
        {
          title: "x = 3: same empty range",
          body:
            "√3 ≈ 1.73, so again no `d` is tried and 3 passes as prime.\n\n`cnt = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "hash", label: "d tested", entries: [], emptyHint: "none: √3 ≈ 1.73 < 2" },
            { kind: "vars", items: [{ name: "prime(3)", value: "True", state: "found" }, { name: "cnt", value: "2", state: "found" }] },
          ],
        },
        {
          title: "x = 4: 4 % 2 = 0",
          body:
            "Now the range is not empty: √4 = 2, so `d = 2` is tested. `4 % 2 = 0` - a divisor exists, so 4 is composite and `cnt` stays 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdict: "match", verdictText: "divisible → not prime" },
            { kind: "vars", items: [{ name: "cnt", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "x = 5: 5 % 2 = 1 → prime",
          body:
            "√5 ≈ 2.24, so again only `d = 2` is tried. `5 % 2 = 1` - not a divisor, the loop ends and 5 is prime.\n\n`cnt = 3`: the count is complete before any factorial is computed.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers 1..5",
              values: [1, 2, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "5", op: "%", right: "2", result: "1", verdictText: "no divisor → prime" },
            { kind: "vars", items: [{ name: "cnt", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3! = 6 prime orders",
          body:
            "Now the primes are placed: 3 primes into 3 prime positions, any order. The code multiplies them one by one: `ways = 1 · 2 = 2`, then `2 · 3 = 6`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "cnt", value: "3" }, { name: "ways", value: "1" }] },
            { kind: "calc", left: "1", op: "·", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "·", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "ways", value: "6", state: "found" }] },
          ],
        },
        {
          title: "2! = 2 orders for the rest",
          body:
            "The 2 remaining numbers {1, 4} fill the 2 remaining positions: 2! = 2 orderings. Multiplying: `6 · 2 = 12`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "remaining slots", left: "5 − 3", op: "=", right: "2", result: "2" },
            { kind: "calc", left: "6", op: "·", right: "2", result: "12", verdict: "match", verdictText: "primes × the rest" },
            { kind: "vars", items: [{ name: "ways", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "For n = 5 the product is already small, so the modulo changes nothing. For large n it keeps the value in range.\n\nTrial division costs O(√x) per number, O(n√n) overall - the sieve does better.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "12", sub: "3! · 2! = 12" }],
        },
      ],
    },
    {
      id: "sieve-factorials",
      name: "Sieve of Eratosthenes",
      tagline: "Mark multiples instead of testing each number, then multiply the same two factorials.",
      time: "O(n log log n)",
      space: "O(n)",
      pseudocode: [
        "is_prime = [True] * (n + 1)",
        "is_prime[0] = is_prime[1] = False",
        "for p in 2..√n:",
        "    if is_prime[p]:",
        "        for m in p*p, p*p+p, ... ≤ n:",
        "            is_prime[m] = False",
        "cnt = number of True in is_prime",
        "ways = cnt! * (n − cnt)! % MOD",
        "return ways",
      ],
      code: `def num_prime_arrangements(n):
    MOD = 10**9 + 7
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    for p in range(2, int(n ** 0.5) + 1):
        if is_prime[p]:
            for m in range(p * p, n + 1, p):
                is_prime[m] = False
    cnt = sum(is_prime)
    ways = 1
    for k in range(2, cnt + 1):
        ways = ways * k % MOD
    for k in range(2, n - cnt + 1):
        ways = ways * k % MOD
    return ways`,
      steps: [
        {
          title: "Every number starts prime",
          body:
            "The sieve keeps one boolean per number `0..n`, all True at the start - optimistic. The loop will flip composites to False, so whatever stays True at the end is a prime.\n\nFor n = 5 that is the 6 flags below.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: ["T", "T", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "is_prime[i] = 'i is prime'",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "0 and 1 are not prime",
          body:
            "Two flags are set by hand: 0 and 1 are not prime by definition, even though the loop would never mark them.\n\nThey are removed from consideration now.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: ["F", "F", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out" },
            },
            { kind: "vars", items: [{ name: "is_prime[0]", value: "False" }, { name: "is_prime[1]", value: "False" }] },
          ],
        },
        {
          title: "p = 2: cross its multiples",
          body:
            "A composite ≤ n always has a factor ≤ √n, so `p` only needs to reach √5 ≈ 2.23 - here just `p = 2`. `is_prime[2]` is still True, so 2 is prime and its multiples are marked, starting at `2 · 2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "√5", value: "≈ 2.23" }, { name: "p", value: "2" }] },
            {
              kind: "array",
              label: "is_prime",
              values: ["F", "F", "T", "T", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "active" },
              caption: "p = 2 is still True → p is prime",
            },
            { kind: "calc", label: "first multiple", left: "2", op: "·", right: "2", result: "4", verdictText: "start at p·p, not p" },
          ],
        },
        {
          title: "m = 4 → flag False",
          body:
            "The inner loop walks 4, 6, 8, ... but only 4 ≤ 5, so one flag flips: 4 = 2 · 2 is composite. Note that 3 and 5 were never touched by 2 - no smaller multiple exists for them.\n\nThe sieve does not test divisibility; it only writes False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: ["F", "F", "T", "T", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "visited", 4: "compare" },
              connectors: [{ from: 2, to: 4, label: "×2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdictText: "multiple of 2 → composite" },
            { kind: "vars", items: [{ name: "is_prime[4]", value: "False", state: "active" }] },
          ],
        },
        {
          title: "Loop ends → count the flags",
          body:
            "The next `p` would be 3, but 3 > √5, so the sieve stops. Count what survived: 2, 3 and 5 are still True.\n\n`cnt = 3` - the prime count is ready before the factorials.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "is_prime",
              values: ["F", "F", "T", "T", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "found", 3: "found", 5: "found" },
            },
            {
              kind: "hash",
              label: "primes found",
              entries: [
                { key: "2", value: "True", state: "found" },
                { key: "3", value: "True", state: "found" },
                { key: "5", value: "True", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "cnt", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3! = 6",
          body: "Same counting as before: 3 primes fill 3 prime positions in 3! = 6 ways. The code multiplies `1 · 2 · 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "·", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "·", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "ways", value: "6", state: "found" }] },
          ],
        },
        {
          title: "2! = 2 → ways = 12",
          body: "The remaining 2 numbers fill the remaining positions in 2! = 2 ways, and `6 · 2 = 12`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "6", op: "·", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "ways", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "The sieve found the primes in O(n log log n); the two factorial loops add O(n). That is the reference solution - much better than testing each number separately.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "12", sub: "O(n log log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
