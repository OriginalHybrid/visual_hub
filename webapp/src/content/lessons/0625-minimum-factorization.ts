import type { Lesson } from "../../lib/types";

export const minimumFactorization: Lesson = {
  question: 625,
  statement:
    "Given a positive integer `a`, find the smallest positive integer `b` whose digits multiply to exactly `a`. Return 0 if no such number exists or it does not fit in a 32-bit signed integer.",
  example: {
    input: "a = 48",
    output: "68",
    explanation: "48 = 6 × 8, and 68 is the smallest number whose digits multiply to 48 (86 is larger).",
  },
  tags: ["Math", "Greedy"],
  approaches: [
    {
      id: "dfs-factorization",
      name: "Explore every factorization",
      tagline: "Recursively split a into single digits, collect every digit sequence, keep the smallest number.",
      time: "exponential",
      space: "O(log a)",
      pseudocode: [
        "if a < 2: return a",
        "best = None",
        "def dfs(rest, digits):",
        "    if rest == 1:",
        "        candidate = int(sorted digits joined)",
        "        best = min(best, candidate)",
        "        return",
        "    for d in 2..9:",
        "        if rest % d == 0:",
        "            dfs(rest // d, digits + [d])",
        "dfs(a, [])",
        "return best if best < 2**31 else 0",
      ],
      code: `def smallest_factorization(a):
    if a < 2:
        return a
    best = [None]
    def dfs(rest, digits):
        if rest == 1:
            candidate = int("".join(map(str, sorted(digits))))
            if best[0] is None or candidate < best[0]:
                best[0] = candidate
            return
        for d in range(2, 10):
            if rest % d == 0:
                dfs(rest // d, digits + [d])
    dfs(a, [])
    return best[0] if best[0] and best[0] < 2 ** 31 else 0`,
      steps: [
        {
          title: "Explore every factorization",
          body:
            "The definition says: b's digits multiply to a. So try every way to split `a` into digits 2..9 by recursion - `dfs(rest, digits)` keeps a partial product and the digits chosen so far.\n\n`best` remembers the smallest number found; it starts empty.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "rest=48, digits=[]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "48 % 2 = 0 → try digit 2",
          body:
            "At `rest = 48`, the first digit candidate is 2. `48 % 2 = 0`, so 2 divides the product and we may include it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "48", op: "%", right: "2", result: "0", verdict: "match", verdictText: "divisible → recurse" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "rest=48, digits=[]", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse with digits [2]",
          body:
            "The branch calls `dfs(24, [2])` - the product still to explain is 24, and 2 is already chosen.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "rest=24, digits=[2]", state: "active" },
                { name: "dfs", args: "rest=48, digits=[]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep halving: 24 → 12 → 6 → 3",
          body:
            "Every level still has `rest % 2 = 0`, so the 2-branch digs deeper and deeper. The stack now holds the whole chain.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "rest=3, digits=[2,2,2,2]", state: "active" },
                { name: "dfs", args: "rest=6, digits=[2,2,2]", state: "waiting" },
                { name: "dfs", args: "rest=12, digits=[2,2]", state: "waiting" },
                { name: "dfs", args: "rest=24, digits=[2]", state: "waiting" },
                { name: "dfs", args: "rest=48, digits=[]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "digits so far", value: "2 × 2 × 2 × 2 = 16" }] },
          ],
        },
        {
          title: "3 % 3 = 0 → reach rest = 1",
          body:
            "At `rest = 3`, 2 does not divide, but 3 does: `3 % 3 = 0`. Choosing 3 leaves `rest = 1`, which is the leaf condition.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "divisible → recurse" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "rest=3, digits=[2,2,2,2]", state: "active" },
                { name: "dfs", args: "rest=6, digits=[2,2,2]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First leaf: candidate 22223",
          body:
            "`rest == 1` means the digits multiply to `a`. Sort them and join: `[2,2,2,2,3]` → 22223.\n\n`best` was None, so it becomes 22223 - a first upper bound.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "2 × 2 × 2 × 2 × 3 = 48",
            },
            { kind: "vars", items: [{ name: "candidate", value: "22223" }, { name: "best", value: "22223", state: "new" }] },
          ],
        },
        {
          title: "A shorter branch: 2226",
          body:
            "Backtracking tries other digit choices. At `rest = 6` the digit 6 itself reaches 1, giving `[2,2,2,6]` → 2226.\n\n2226 < 22223, so `best` improves.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2226",
              op: "<",
              right: "22223",
              result: "true",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "digits", value: "[2,2,2,6]" }, { name: "best", value: "2226", state: "found" }] },
          ],
        },
        {
          title: "Three digits: 238",
          body:
            "Another branch is `48 = 3 × 2 × 8` → digits `[2,3,8]` → 238. Fewer digits means a smaller number, so `best` drops again.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "238", op: "<", right: "2226", result: "true", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "digits", value: "[2,3,8]" }, { name: "best", value: "238", state: "found" }] },
          ],
        },
        {
          title: "The 6 × 8 branch wins",
          body:
            "At the top level the digit 6 leads to `dfs(8, [6])`, and 8 finishes it: `[6,8]` → 68. Later the 8-branch produces 86, which is larger.\n\n68 is a two-digit number, and no one-digit number can hold 48 - nothing can beat it.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "8", result: "48", verdict: "match", verdictText: "one 2-digit factorization" },
            { kind: "vars", items: [{ name: "best", value: "68", state: "found" }] },
          ],
        },
        {
          title: "Return 68",
          body:
            "The recursion is exhausted and `best = 68`, which fits in 32 bits - return it.\n\nCorrect, but it wandered through a huge number of branches to get there.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "68", sub: "48 = 6 × 8" }],
        },
      ],
    },
    {
      id: "memoized-search",
      name: "Memoized search",
      tagline: "Same recursion, but remember the best digit string for each remainder so no branch is solved twice.",
      time: "O(divisors × 8)",
      space: "O(divisors)",
      pseudocode: [
        "if a < 2: return a",
        "memo = {1: ''}",
        "def best(x):",
        "    if x in memo:",
        "        return memo[x]",
        "    answer = None",
        "    for d in 2..9:",
        "        if x % d == 0:",
        "            rest = best(x // d)",
        "            if rest is None: continue",
        "            candidate = sorted(d + rest)",
        "            answer = min(answer, candidate)   # by (length, value)",
        "    memo[x] = answer",
        "    return answer",
        "digits = best(a)",
        "return int(digits) if int(digits) < 2**31 else 0",
      ],
      code: `def smallest_factorization(a):
    if a < 2:
        return a
    memo = {1: ""}
    def best(x):
        if x in memo:
            return memo[x]
        answer = None
        for d in range(2, 10):
            if x % d == 0:
                rest = best(x // d)
                if rest is None:
                    continue
                candidate = "".join(sorted(str(d) + rest))
                if answer is None or (len(candidate), candidate) < (len(answer), answer):
                    answer = candidate
        memo[x] = answer
        return answer
    digits = best(a)
    value = int(digits) if digits else 0
    return value if value < 2 ** 31 else 0`,
      steps: [
        {
          title: "Base case: memo[1] = ''",
          body:
            "A remainder of 1 needs no more digits, so the empty string is the answer for 1. Everything else is computed once and cached in `memo`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "1", value: '""', state: "new" }] },
            { kind: "vars", items: [{ name: "a", value: "48" }] },
          ],
        },
        {
          title: "best(48): d = 2 → best(24) misses",
          body:
            "For the first divisor 2, the remainder is 24. `24 in memo` is false, so the call recurses - exactly like the brute force so far.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=24", state: "active" },
                { name: "best", args: "x=48", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: '""' }] },
          ],
        },
        {
          title: "Deeper and deeper to best(3)",
          body:
            "best(24) → best(12) → best(6) → best(3), each via d = 2. Nothing is memoized yet except the base case.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=3", state: "active" },
                { name: "best", args: "x=6", state: "waiting" },
                { name: "best", args: "x=12", state: "waiting" },
                { name: "best", args: "x=24", state: "waiting" },
                { name: "best", args: "x=48", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "best(3): candidate '3'",
          body:
            "At x = 3 only d = 3 divides: `3 % 3 = 0`, and `best(1)` is the cached empty string, so the candidate is `'3'`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdict: "match", verdictText: "only divisor" },
            { kind: "vars", items: [{ name: "candidate", value: "3", state: "new" }] },
          ],
        },
        {
          title: "memo[3] = '3'",
          body: "The best candidate for 3 is stored, so any later branch that needs it gets it in O(1).",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "1", value: '""' }, { key: "3", value: '"3"', state: "new" }] },
          ],
        },
        {
          title: "best(6): reuse best(3)",
          body:
            "x = 6 tries d = 2: `best(3)` is already in the memo - no recursion, just a lookup returning `'3'` → candidate `'23'`.\n\nThat reuse is the whole point: without the memo, the 3-subtree would be solved again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: '""' },
                { key: "3", value: '"3"', state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "candidate", value: "23" }, { name: "memo hit", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "One digit beats two: memo[6] = '6'",
          body:
            "The divisor 6 reaches 1 directly: candidate `'6'`. Comparing `(len, value)`, one digit beats `'23'`, so `memo[6] = '6'`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "len 1", op: "<", right: "len 2", result: "true", verdict: "match", verdictText: "'6' beats '23'" },
            { kind: "hash", label: "memo", entries: [{ key: "6", value: '"6"', state: "new" }, { key: "3", value: '"3"' }] },
          ],
        },
        {
          title: "best(8) = '8'",
          body:
            "x = 8: d = 2 gives `best(4) = '4'` → `'24'`, but d = 8 jumps straight to 1 → `'8'`. Shortest wins, `memo[8] = '8'`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "8", value: '"8"', state: "new" },
                { key: "6", value: '"6"' },
                { key: "3", value: '"3"' },
              ],
            },
          ],
        },
        {
          title: "best(48): d = 6 hits memo[8]",
          body:
            "Back at the top, d = 6 gives remainder 8 - already cached! Candidate `sorted('6' + '8') = '68'`. The divisor 8 hits `memo[6]` and produces `'68'` too.\n\nBest of 48 is `'68'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "8", result: "48", verdict: "match", verdictText: "cached factors" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "8", value: '"8"', state: "found" },
                { key: "6", value: '"6"', state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "answer", value: "68", state: "found" }] },
          ],
        },
        {
          title: "Return 68",
          body:
            "Convert the digit string to 68 and check the 32-bit bound - it fits. Each remainder is solved once, so this is dramatically faster than the plain DFS.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "68", sub: "memoized: every subproblem once" }],
        },
      ],
    },
    {
      id: "greedy-nine-down",
      name: "Greedy from 9 down",
      tagline: "Divide by the largest digits first: big digits mean fewer digits, and fewer digits mean a smaller number.",
      time: "O(log a)",
      space: "O(1)",
      pseudocode: [
        "if a < 2: return a",
        "result, mul = 0, 1",
        "for d in 9 down to 2:",
        "    while a % d == 0:",
        "        a //= d",
        "        result = mul * d + result",
        "        mul *= 10",
        "return result if a == 1 and result < 2**31 else 0",
      ],
      code: `def smallest_factorization(a):
    if a < 2:
        return a
    result, mul = 0, 1
    for d in range(9, 1, -1):
        while a % d == 0:
            a //= d
            result = mul * d + result
            mul *= 10
    return result if a == 1 and result < 2 ** 31 else 0`,
      steps: [
        {
          title: "Pack into the biggest digits",
          body:
            "Any 2-digit number is smaller than any 3-digit number, so the goal is the **fewest digits**. A large digit absorbs more of the product, so try 9 first, then 8, down to 2.\n\nDigits are collected from large to small and prepended into `result` - so they end up ascending.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "48" },
                { name: "d", value: "9" },
                { name: "result", value: "0" },
                { name: "mul", value: "1" },
              ],
            },
          ],
        },
        {
          title: "d = 9: 48 % 9 = 3",
          body: "The remainder is 3, not 0 - 9 does not divide 48, so nothing happens and d moves on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "48", op: "%", right: "9", result: "3", verdictText: "≠ 0 → skip" },
            { kind: "vars", items: [{ name: "a", value: "48" }, { name: "d", value: "9", state: "muted" }] },
          ],
        },
        {
          title: "d = 8: 48 % 8 = 0 → divide",
          body: "8 divides 48, so we enter the while loop and shrink the product: `a = 48 // 8 = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "48", op: "%", right: "8", result: "0", verdict: "match", verdictText: "divisible" },
            { kind: "vars", items: [{ name: "a", value: "6", state: "new" }, { name: "digit taken", value: "8" }] },
          ],
        },
        {
          title: "Prepend 8: result = 8",
          body:
            "`result = mul * d + result = 1 × 8 + 0 = 8`, then `mul` shifts to 10 so the next digit lands in front.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "mul × d + result", left: "1 × 8", op: "+", right: "0", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "8", state: "new" },
                { name: "mul", value: "10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 8 and 7 miss on 6",
          body: "The while loop re-checks 8 against the new `a = 6`: `6 % 8 = 6`. Then d = 7 gives `6 % 7 = 6`. Neither divides, so we keep descending.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "8", result: "6", verdictText: "≠ 0 → next d" },
            { kind: "vars", items: [{ name: "a", value: "6" }, { name: "d", value: "8 → 7", state: "muted" }] },
          ],
        },
        {
          title: "d = 6: 6 % 6 = 0 → divide",
          body: "6 divides 6: `a = 1`. The product is fully explained by the digits 8 and 6.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "6", op: "%", right: "6", result: "0", verdict: "match", verdictText: "divisible" },
            { kind: "vars", items: [{ name: "a", value: "1", state: "new" }, { name: "digit taken", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Prepend 6: result = 68",
          body:
            "`result = 10 × 6 + 8 = 68` - the 6 is placed in front of the 8. `mul` becomes 100, ready for a third digit that never comes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "mul × d + result", left: "10 × 6", op: "+", right: "8", result: "68" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "68", state: "found" },
                { name: "mul", value: "100" },
              ],
            },
          ],
        },
        {
          title: "a = 1: the rest all fail",
          body:
            "With `a = 1`, `1 % d` is 1 for every remaining d (5, 4, 3, 2), so the loop finishes without taking anything else.\n\nIf `a` were still greater than 1 (say 13), no digit could explain it and the answer would be 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "a", value: "1", state: "muted" }, { name: "d", value: "5 → 2", state: "muted" }] },
            { kind: "hash", label: "digit counts", entries: [{ key: "8", value: "× 1" }, { key: "6", value: "× 1" }] },
          ],
        },
        {
          title: "Check the bound and return",
          body:
            "`a == 1` confirms the product was fully factored, and `68 < 2^31` fits a signed 32-bit int - return 68.\n\nWhy is it smallest? Using the largest digits minimizes the digit count, and prepending puts the smaller digits first, which is the smallest arrangement of those digits.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why 9 first is safe",
            text: "Every digit must be a divisor of what is left, and a digit can only hold 2..9. Taking the largest divisor first packs the product into the fewest digits - and fewer digits always means a smaller number.",
          },
          visual: [
            { kind: "answer", label: "return", value: "68", sub: "O(log a) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
