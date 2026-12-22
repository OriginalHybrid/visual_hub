import type { Lesson } from "../../lib/types";

export const primePalindrome: Lesson = {
  question: 866,
  statement:
    "Given an integer `n`, return the smallest prime palindrome greater than or equal to `n`. A number is a palindrome when it reads the same forwards and backwards (101), and prime when its only divisors are 1 and itself. Note that 1 is not prime.",
  example: {
    input: "n = 6",
    output: "7",
    explanation: "7 is both a palindrome and prime, and nothing from 6 upward satisfies both before it. Two more cases: n = 8 → 11 and n = 13 → 101.",
  },
  tags: ["Math", "Number Theory"],
  approaches: [
    {
      id: "scan-every-number",
      name: "Scan every number",
      tagline: "Try n, n+1, n+2 ... and return the first number that is both a palindrome and prime.",
      time: "O(k√k), k = answer",
      space: "O(1)",
      pseudocode: [
        "x = n",
        "while True:",
        "    if x is a palindrome:",
        "        if x has no divisor in 2..√x:",
        "            return x",
        "    x += 1",
      ],
      code: `def is_prime(x):
    if x < 2:
        return False
    for d in range(2, int(x ** 0.5) + 1):
        if x % d == 0:
            return False
    return True

def prime_palindrome(n):
    x = n
    while True:
        if str(x) == str(x)[::-1]:
            if is_prime(x):
                return x
        x += 1`,
      steps: [
        {
          title: "Start at x = 6",
          body:
            "We need the first prime palindrome at or after `n`, so keep a counter `x` starting at `n` and test every integer in order.\n\nEach candidate gets two tests: is it a palindrome, is it prime? Palindrome first - reversing digits is cheap and rules most numbers out.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "x", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Is 6 a palindrome?",
          body:
            "Reverse the digits - a single digit reversed is itself - and compare: `\"6\" == \"6\"` → yes.\n\nThe candidate survives the first filter, so primality is next.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "x", chars: true, values: ["6"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reversed", value: "6" },
                { name: "palindrome?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Is 6 prime? 6 % 2 = 0",
          body:
            "Trial division: try every `d` from 2 up to √6 ≈ 2.4 - just `d = 2` here.\n\n`6 % 2 = 0`, so 2 divides 6 (6 = 2 × 3): not prime. Reject it and increment.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "2 divides 6 → not prime" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "6" },
                { name: "next x", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 7: palindrome again",
          body:
            "Increment to 7 and repeat the cheap test first: `\"7\" == \"7\"` → yes.\n\nNow the primality test finally has a chance to pass.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "x", chars: true, values: ["7"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reversed", value: "7" },
                { name: "palindrome?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Is 7 prime? 7 % 2 = 1",
          body:
            "√7 ≈ 2.6, so again only `d = 2`: `7 % 2 = 1`. The loop runs out of divisors without ever hitting `return False`, so `is_prime(7)` returns True.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "7", op: "%", right: "2", result: "1", verdictText: "remainder 1 → 2 is not a divisor" },
            { kind: "vars", items: [{ name: "divisors found", value: "none", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Both tests passed: 7 is a palindrome and prime. It is the first candidate ≥ 6 that is, so it is the answer.\n\nBrute force is correct but blind: it re-tests every number, even whole ranges that can never contain a prime palindrome.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [6, 7, 8, 9, 10, 11],
              states: { 0: "out", 1: "found" },
              caption: "6 rejected, 7 accepted - we stop here",
            },
            { kind: "answer", label: "return", value: "7", sub: "smallest prime palindrome ≥ 6" },
          ],
        },
      ],
    },
    {
      id: "skip-even-length",
      name: "Skip even-length blocks",
      tagline: "Every even-length palindrome except 11 is divisible by 11, so jump over whole even-length ranges.",
      time: "O(k√k), ~10× fewer candidates",
      space: "O(1)",
      pseudocode: [
        "x = n",
        "while True:",
        "    if x > 11 and digits(x) is even:",
        "        x = 10 ^ digits(x)",
        "        continue",
        "    if x is a palindrome and x is prime:",
        "        return x",
        "    x += 1",
      ],
      code: `def is_prime(x):
    if x < 2:
        return False
    for d in range(2, int(x ** 0.5) + 1):
        if x % d == 0:
            return False
    return True

def prime_palindrome(n):
    x = n
    while True:
        if x > 11 and len(str(x)) % 2 == 0:
            x = 10 ** len(str(x))
            continue
        if str(x) == str(x)[::-1] and is_prime(x):
            return x
        x += 1`,
      steps: [
        {
          title: "Start at x = 13",
          body:
            "Same scan, but look at the digit count before testing anything else. `x = 13` has two digits - an even length.\n\nEven length is a special kind of hopeless, as the next step shows.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            { kind: "array", label: "x", chars: true, values: ["1", "3"], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "n", value: "13" }, { name: "x", value: "13", state: "active" }, { name: "digits", value: "2" }] },
          ],
        },
        {
          title: "Even length → divisible by 11",
          body:
            "Write an even-length palindrome as `ab...ba`. Its alternating digit sum cancels in pairs, so it is always a multiple of 11: `22 = 2 × 11`, `77 = 7 × 11`, `99 = 9 × 11`.\n\nThe only prime even-length palindrome is 11 itself - that is why the skip only applies when `x > 11`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "even-length palindromes",
              entries: [
                { key: "22", value: "2 × 11" },
                { key: "77", value: "7 × 11" },
                { key: "99", value: "9 × 11" },
                { key: "11", value: "prime - the only exception", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "x > 11?", value: "yes" }, { name: "even digits?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Jump: 10^2 = 100",
          body:
            "The next number that could possibly work has the next (odd) digit count, so jump straight to `10 ** digits = 10 ** 2 = 100`.\n\nOne assignment replaces 87 candidates: 13 through 99 are never tested.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "next odd length", left: "10", op: "^", right: "2", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "13 → 100", state: "new" },
                { name: "skipped", value: "87 numbers" },
              ],
            },
          ],
        },
        {
          title: "x = 100: not a palindrome",
          body:
            "Now test normally again. Reverse `100` → `001`, which differs from `100`.\n\nNot a palindrome, so increment to 101.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            { kind: "array", label: "x", chars: true, values: ["1", "0", "0"], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "reversed", value: "001" },
                { name: "palindrome?", value: "no", state: "muted" },
                { name: "next x", value: "101", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 101: palindrome",
          body:
            "Reverse `101` → `101`: the outer 1s mirror each other around the 0.\n\nFirst test passed - now the prime test decides.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "x",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "mirror", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "reversed", value: "101" },
                { name: "palindrome?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Is 101 prime? d = 2, 3, 5, 7",
          body:
            "√101 ≈ 10, so trial division checks `d` up to 10. Every prime `d` leaves a non-zero remainder - and a composite `d` can only divide 101 if its prime factors do.\n\nNo divisor found → 101 is prime.",
          pseudoLine: 6,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "trial division",
              entries: [
                { key: "2", value: "101 % 2 = 1" },
                { key: "3", value: "101 % 3 = 2" },
                { key: "5", value: "101 % 5 = 1" },
                { key: "7", value: "101 % 7 = 3", state: "active" },
              ],
            },
            { kind: "calc", left: "101", op: "%", right: "7", result: "3", verdictText: "remainder 3 → 7 is not a divisor" },
          ],
        },
        {
          title: "Return 101",
          body:
            "Palindrome and prime, so `return x` gives 101 - the blind scan reaches it only after testing 89 numbers (13..101); this one tested 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "101", sub: "smallest prime palindrome ≥ 13" },
          ],
        },
      ],
    },
    {
      id: "build-from-half",
      name: "Build palindromes from the half",
      tagline: "Construct palindromes by mirroring the front half, then test only those for primality.",
      time: "O(k) worst case, k = answer",
      space: "O(log k)",
      pseudocode: [
        "if 8 <= n <= 11: return 11",
        "half = 10 ^ (digits(n) // 2)",
        "while True:",
        "    p = mirror(half)",
        "    if p >= n and p is prime:",
        "        return p",
        "    half += 1",
      ],
      code: `def is_prime(x):
    if x < 2:
        return False
    for d in range(2, int(x ** 0.5) + 1):
        if x % d == 0:
            return False
    return True

def prime_palindrome(n):
    if 8 <= n <= 11:
        return 11
    half = 10 ** (len(str(n)) // 2)
    while True:
        p = int(str(half) + str(half)[-2::-1])
        if p >= n and is_prime(p):
            return p
        half += 1`,
      steps: [
        {
          title: "Mirror the front half",
          body:
            "Instead of testing numbers, *construct* palindromes: keep a half, reverse all of it except the last digit, and append. `half = 123` → `\"123\" + \"21\"` → 12321.\n\nThis only ever builds odd-length palindromes (or single digits), so the even-length composites from before are never even generated.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "built palindrome",
              chars: true,
              values: ["1", "2", "3", "2", "1"],
              states: { 2: "active" },
              connectors: [
                { from: 0, to: 4, label: "mirror", tone: "amber" },
                { from: 1, to: 3, label: "mirror", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "123" },
                { name: "tail", value: "21" },
              ],
            },
          ],
        },
        {
          title: "Where does half start? 10^0 = 1",
          body:
            "We must not start below `n`, so begin with a half about half as long as `n`: `half = 10 ** (len(str(n)) // 2)`.\n\nFor `n = 6`: 1 digit → `10 ** 0 = 1`.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "half", left: "10", op: "^", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "digits(n)", value: "1" }] },
          ],
        },
        {
          title: "half = 1 → p = 1: too small",
          body:
            "Mirror 1: a 1-digit half has no tail, so `p = 1`.\n\n`1 >= 6` is false - and 1 is not prime anyway - so increment the half.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "half", value: "1" },
                { name: "p", value: "1" },
                { name: "p >= 6?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "half = 6 → p = 6: big enough, not prime",
          body:
            "Halves 2-5 build p = 2-5, all still below 6. At `half = 6` the mirror gives 6, which finally passes `p >= n`.\n\nBut `6 % 2 = 0` - 6 is composite, so the half increments again.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "2 divides 6 → not prime" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "6" },
                { name: "p >= 6?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "half = 7 → p = 7: prime ✓",
          body:
            "Mirror 7 → 7. Now `7 >= 6`, and trial division finds nothing: `7 % 2 = 1`, and √7 < 3 stops the loop.\n\nThe condition `p >= n and is_prime(p)` is true.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "7", op: "%", right: "2", result: "1", verdictText: "no divisors left" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "7" },
                { name: "is_prime(p)", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "Only a handful of candidates were constructed, and each was tested once. On large inputs the gap explodes: about `√k` halves instead of `k` numbers.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "smallest prime palindrome ≥ 6" },
          ],
        },
      ],
    },
  ],
};
