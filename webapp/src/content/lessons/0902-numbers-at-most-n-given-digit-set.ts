import type { Lesson } from "../../lib/types";

export const numbersAtMostNGivenDigitSet: Lesson = {
  question: 902,
  statement:
    "Given a sorted array of distinct digits `digits` (each between `'1'` and `'9'`) and an integer `n`, return how many positive integers at most `n` can be written using only digits from `digits`. Digits may be reused any number of times.",
  example: {
    input: 'digits = ["1","3","5","7"], n = 100',
    output: "20",
    explanation:
      "4 one-digit numbers + 4² = 16 two-digit numbers = 20. Every three-digit number built from these digits is at least 111 > 100.",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "check-every-number",
      name: "Check every number",
      tagline: "Test each x from 1 to n: are all of its digits allowed?",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "allowed = set(digits)",
        "count = 0",
        "for x from 1 to n:",
        "    if every digit of str(x) is in allowed: count += 1",
        "return count",
      ],
      code: `def at_most_n(digits, n):
    allowed = set(digits)
    count = 0
    for x in range(1, n + 1):
        if all(ch in allowed for ch in str(x)):
            count += 1
    return count`,
      steps: [
        {
          title: "Only 1, 3, 5, 7 are allowed",
          body:
            "The digit set never changes, so store it once as a set. Every candidate `x` is judged by one rule: each character of `str(x)` must be in `allowed`.\n\nStart the counter at 0 and walk `x` from 1 to `n = 100`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", chars: true, values: ["1", "3", "5", "7"] },
            { kind: "vars", items: [{ name: "n", value: "100" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "x = 1: look up '1'",
          body:
            "`str(1)` is just `'1'`. Look it up in `allowed`: it is present, so every digit of `x` is allowed and the condition will pass.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(1)", chars: true, values: ["1"], states: { 0: "found" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓", state: "found" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }] },
            { kind: "vars", items: [{ name: "x", value: "1" }, { name: "lookup", value: "hit", state: "found" }] },
          ],
        },
        {
          title: "All digits pass → count = 1",
          body:
            "The `if` is true, so `count` grows by one. `x = 1` is the first number that survives.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "str(1)", chars: true, values: ["1"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }, { name: "x", value: "1" }] },
          ],
        },
        {
          title: "x = 2: '2' is missing",
          body:
            "`str(2)` is `'2'`, and 2 is not in the digit set. One bad digit is enough - the condition fails and `x = 2` contributes nothing.\n\nNote that 2 ≤ 100: the bound is not the problem here, the digit is.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(2)", chars: true, values: ["2"], states: { 0: "out" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }], emptyHint: "'2' is not in the set" },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "lookup", value: "miss", state: "muted" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "x = 10: '1' passes, '0' fails",
          body:
            "Multi-digit numbers are checked character by character: `'1'` is allowed but `'0'` is not, so `x = 10` is rejected.\n\nAny number containing 0, 2, 4, 6, 8 or 9 dies here - for `n = 100` that rules out every number with a zero.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(10)", chars: true, values: ["1", "0"], states: { 0: "found", 1: "out" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }] },
            { kind: "vars", items: [{ name: "x", value: "10" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "x = 77: both digits allowed",
          body:
            "`'7'` and `'7'` are both in the set, so 77 is counted.\n\n77 is the largest two-digit number these digits can form, so after it every allowed two-digit number has been tried.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(77)", chars: true, values: ["7", "7"], states: { 0: "found", 1: "found" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓", state: "found" }] },
            { kind: "vars", items: [{ name: "x", value: "77" }] },
          ],
        },
        {
          title: "count = 4 + 16 = 20",
          body:
            "By `x = 77` the counter holds every survivor so far: 4 one-digit numbers (1, 3, 5, 7) and 16 two-digit numbers (4 choices per position) - all of them ≤ 100.\n\nNo three-digit number made of these digits is ≤ 100: the smallest is 111.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "16", result: "20" },
            { kind: "vars", items: [{ name: "count", value: "20", state: "found" }] },
          ],
        },
        {
          title: "x = 100: n itself is rejected",
          body:
            "The loop's last candidate is `n = 100`. `'1'` is allowed, but the two zeros are not - so even `n` itself is not counted.\n\nThe answer stays at 20.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(100)", chars: true, values: ["1", "0", "0"], states: { 0: "found", 1: "out", 2: "out" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }] },
          ],
        },
        {
          title: "Return count = 20",
          body:
            "The loop ends after `x = 100` and returns the counter.\n\nCorrect but expensive: each `x` costs O(log x) digit checks, and there are `n` candidates - far too slow when n has many digits.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "20", sub: "4 one-digit + 16 two-digit" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP (tight bound)",
      tagline: "Build the number left to right while tracking whether the prefix still equals n's prefix.",
      time: "O(len(n) · d)",
      space: "O(len(n))",
      pseudocode: [
        "s = str(n); allowed = int digits",
        "total = d^1 + d^2 + ... + d^(len(s)-1)",
        "def count(pos, tight):",
        "    if pos == len(s): return 1",
        "    if (pos, tight) was solved: return it",
        "    limit = s[pos] if tight else 9",
        "    ways = 0",
        "    for dig in allowed:",
        "        if dig <= limit:",
        "            ways += count(pos+1, tight and dig == limit)",
        "    remember ways for (pos, tight)",
        "    return ways",
        "return total + count(0, True)",
      ],
      code: `def at_most_n(digits, n):
    s = str(n)
    allowed = [int(c) for c in digits]
    d = len(digits)
    total = sum(d ** k for k in range(1, len(s)))
    memo = {}
    def count(pos, tight):
        if pos == len(s):
            return 1
        if (pos, tight) in memo:
            return memo[(pos, tight)]
        limit = int(s[pos]) if tight else 9
        ways = 0
        for dig in allowed:
            if dig <= limit:
                ways += count(pos + 1, tight and dig == limit)
        memo[(pos, tight)] = ways
        return ways
    return total + count(0, True)`,
      steps: [
        {
          title: "s = '100', four allowed digits",
          body:
            "The bound `n` is easier to respect digit by digit, left to right. Write `s = str(n) = '100'`: a number is ≤ n if at some position it goes **below** s, or if it matches s the whole way.\n\nThe DP state is `(pos, tight)`, where `tight` says whether the prefix built so far is exactly s's prefix.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"] },
            { kind: "array", label: "allowed", chars: true, values: ["1", "3", "5", "7"] },
            { kind: "vars", items: [{ name: "d", value: "4" }] },
          ],
        },
        {
          title: "Shorter numbers are all safe",
          body:
            "A number with fewer digits than `s` is automatically < n, so count them in bulk: with `d = 4` digits there are `4^1 = 4` one-digit and `4^2 = 16` two-digit numbers.\n\n`total = 4 + 16 = 20` before the DP even starts.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "16", result: "20" },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "count(0, tight=True): limit = 1",
          body:
            "Now count the 3-digit numbers ≤ 100. At `pos = 0` the prefix is empty and tight, so the next digit may not exceed `s[0] = '1'`.\n\nCompare every allowed digit with the limit: only 1 fits.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 0: "active" } },
            { kind: "array", label: "allowed", chars: true, values: ["1", "3", "5", "7"], states: { 0: "compare", 1: "out", 2: "out", 3: "out" } },
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, tight=True)", args: "limit = 1", state: "active" }] },
            { kind: "vars", items: [{ name: "limit", value: "1" }, { name: "ways", value: "0" }] },
          ],
        },
        {
          title: "dig = 1 keeps tight True",
          body:
            "Choosing `dig = 1` uses the whole limit, so the prefix still equals s: the recursive call is `count(1, tight=True)`.\n\nDigits 3, 5 and 7 were skipped - they exceed the limit.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "count(1, tight=True)", args: "pos = 1", state: "active" }, { name: "count(0, tight=True)", args: "waiting", state: "waiting" }] },
            { kind: "vars", items: [{ name: "dig", value: "1" }, { name: "tight and dig == limit", value: "True", state: "found" }] },
          ],
        },
        {
          title: "count(1, tight=True): limit = 0",
          body:
            "At `pos = 1` the bound digit is `s[1] = '0'`. No allowed digit is ≤ 0, so the loop body never runs: `ways` stays 0.\n\nIf `tight` were False the limit would be 9 and all four digits would fit - that is the whole point of the flag.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "allowed", chars: true, values: ["1", "3", "5", "7"], states: { 0: "out", 1: "out", 2: "out", 3: "out" } },
            { kind: "frames", label: "call stack", frames: [{ name: "count(1, tight=True)", args: "limit = 0", state: "active" }] },
            { kind: "vars", items: [{ name: "limit", value: "0" }, { name: "ways", value: "0" }] },
          ],
        },
        {
          title: "Remember 0 for (1, True)",
          body:
            "The answer for this state is stored in `memo` under the key `(1, True)`, so a later call with the same state returns instantly instead of recomputing.\n\nFor `n` with many digits this is what keeps the DP at O(len(n) · d).",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(1, True)", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Unwind: count(0, True) returns 0",
          body:
            "`count(1, True)` returns 0, so the caller's `ways` becomes `0 + 0 = 0` and `count(0, True)` returns 0 as well.\n\nNo 3-digit number built from 1, 3, 5, 7 is ≤ 100 - the smallest is 111.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "count(0, tight=True)", args: "returning 0", state: "returning" }] },
            { kind: "calc", label: "ways += count(1, True)", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "total + 0 = 20",
          body:
            "Add the two parts: 20 shorter numbers plus 0 three-digit numbers.\n\nThe DP only ever visits states `(pos, tight)` once each and tries at most `d` digits per state - a huge improvement over testing all n numbers.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "20", op: "+", right: "0", result: "20" },
            { kind: "answer", label: "return", value: "20", sub: "O(len(n) · d) time" },
          ],
        },
      ],
    },
    {
      id: "count-by-position",
      name: "Count by digit position",
      tagline: "Count all shorter numbers at once, then walk n's digits counting allowed digits that are smaller.",
      time: "O(len(n) · d)",
      space: "O(len(n))",
      pseudocode: [
        "s = str(n); d = len(digits)",
        "total = d^1 + ... + d^(len(s)-1)",
        "i = 0",
        "while i < len(s):",
        "    smaller = number of digits < s[i]",
        "    total += smaller * d^(len(s)-i-1)",
        "    if s[i] not in digits: break",
        "    i += 1",
        "return total + (i == len(s))",
      ],
      code: `def at_most_n(digits, n):
    s = str(n)
    allowed = set(digits)
    d = len(digits)
    total = sum(d ** k for k in range(1, len(s)))
    i = 0
    while i < len(s):
        smaller = sum(c < s[i] for c in digits)
        total += smaller * d ** (len(s) - i - 1)
        if s[i] not in allowed:
            break
        i += 1
    return total + (i == len(s))`,
      steps: [
        {
          title: "Walk n's digits, position by position",
          body:
            "Instead of a DP, count directly: every valid number either has fewer digits than `n`, or the same length and first differs from `n` at some position, or equals `n`.\n\n`s = '100'`, `d = 4`. The index `i` will walk s from left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"] },
            { kind: "vars", items: [{ name: "d", value: "4" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Shorter lengths: 4 + 16 = 20",
          body:
            "Any 1- or 2-digit number made of allowed digits is < 100 automatically: `4^1 + 4^2 = 4 + 16 = 20`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "16", result: "20" },
            { kind: "vars", items: [{ name: "total", value: "20", state: "found" }] },
          ],
        },
        {
          title: "i = 0: how many digits are < '1'?",
          body:
            "Same-length numbers that are strictly below n: at position 0 pick an allowed digit smaller than `s[0] = '1'`, then fill the rest freely.\n\nCompare each allowed digit with '1': none is smaller, so `smaller = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 0: "active" } },
            { kind: "array", label: "digits", chars: true, values: ["1", "3", "5", "7"], states: { 0: "compare", 1: "out", 2: "out", 3: "out" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "smaller", value: "0" }] },
          ],
        },
        {
          title: "Add 0 × 4² = 0",
          body:
            "Each smaller digit would allow `d^(len(s)-i-1) = 4^2 = 16` completions for the remaining positions. With 0 smaller digits the contribution is `0 × 16 = 0`.\n\n`total` stays 20.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "×", right: "16", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "20" }] },
          ],
        },
        {
          title: "'1' is in the set → advance i",
          body:
            "The membership check `s[0] in allowed` passes, so a number equal to n's prefix is still possible: `i` moves to 1.\n\nA single digit outside the set would stop the walk immediately.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 0: "visited", 1: "active" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓", state: "found" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }] },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: how many digits are < '0'?",
          body:
            "At position 1 the allowed digits are compared with `s[1] = '0'`. Every allowed digit is at least 1, so none is smaller: `smaller = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 1: "active" } },
            { kind: "array", label: "digits", chars: true, values: ["1", "3", "5", "7"], states: { 0: "out", 1: "out", 2: "out", 3: "out" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "smaller", value: "0" }] },
          ],
        },
        {
          title: "Add 0 × 4¹ = 0",
          body:
            "One position remains after i = 1, so each smaller digit would be worth `4^1 = 4` completions. Zero smaller digits: `0 × 4 = 0`, `total` still 20.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "×", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "20" }] },
          ],
        },
        {
          title: "'0' is not in the set → break",
          body:
            "`s[1] = '0'` is not an allowed digit, so no same-length number can match n beyond this point - the walk stops.\n\nAll same-length numbers below n were already counted at earlier positions.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "0", "0"], states: { 1: "out" } },
            { kind: "hash", label: "allowed", entries: [{ key: "1", value: "✓" }, { key: "3", value: "✓" }, { key: "5", value: "✓" }, { key: "7", value: "✓" }], emptyHint: "'0' is not here" },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "i == len(s)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return 20 + 0 = 20",
          body:
            "The final `+ (i == len(s))` adds n itself only when every digit matched: here `i = 1` but `len(s) = 3`, so 0 is added.\n\n`20 + 0 = 20`. One pass over the digits of n, no table needed.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "20", op: "+", right: "0", result: "20" },
            { kind: "answer", label: "return", value: "20", sub: "O(len(n) · d) time · no DP table" },
          ],
        },
      ],
    },
  ],
};
