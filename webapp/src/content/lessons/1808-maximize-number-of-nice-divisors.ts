import type { Lesson } from "../../lib/types";

export const maximizeNumberOfNiceDivisors: Lesson = {
  question: 1808,
  statement:
    "You are given a positive integer `primeFactors`. Build a positive integer `n` with exactly `primeFactors` prime factors (counted with multiplicity) so that `n` has as many **nice divisors** as possible. A divisor is nice when it is divisible by every prime factor of `n`. Return the maximum number of nice divisors, modulo `10⁹ + 7`.",
  example: {
    input: "primeFactors = 5",
    output: "6",
    explanation: "Split the five prime factors as 3 + 2: n = 2³·3² has 3 × 2 = 6 nice divisors.",
  },
  tags: ["Math", "Greedy"],
  approaches: [
    {
      id: "enumerate-splits",
      name: "Enumerate every split",
      tagline: "Try every way to group the prime factors into exponent buckets and keep the largest product.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "def search(remaining, cap, product):",
        "    if remaining == 0:",
        "        best = max(best, product)",
        "        return",
        "    for part in min(cap, remaining) down to 1:",
        "        search(remaining - part, part, product * part)",
        "search(primeFactors, primeFactors, 1)",
        "return best",
      ],
      code: `def max_nice_divisors(prime_factors):
    best = 0
    def search(remaining, cap, product):
        nonlocal best
        if remaining == 0:
            best = max(best, product)
            return
        for part in range(min(cap, remaining), 0, -1):
            search(remaining - part, part, product * part)
    search(prime_factors, prime_factors, 1)
    return best`,
      steps: [
        {
          title: "Score every split",
          body:
            "If the exponent buckets have sizes `a, b, c, ...`, then `n = p₁ᵃ·p₂ᵇ·...` has exactly `a·b·c·...` nice divisors: a nice divisor takes at least one copy of every prime, so it has `a` choices for the first exponent, `b` for the second, and so on.\n\nSo the whole problem is: split `primeFactors` into parts and maximize their product. `best` keeps the champion, starting at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "primeFactors", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Start the search",
          body:
            "`search(remaining, cap, product)` tries every part from `min(cap, remaining)` down to 1: picking `part` spends that much budget and multiplies it into the product.\n\nThe `cap` keeps splits non-increasing (`3 + 2`, never `2 + 3` again), so each split is visited exactly once. The first call has the full budget and no cap.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search", args: "remaining=5 · cap=5 · product=1", state: "active" }],
            },
          ],
        },
        {
          title: "Split [5] → product 5",
          body:
            "The loop picks `part = 5` first. The next call has `remaining = 0`, so it hits the base case with `product = 5`: one bucket of size 5 means `n = p⁵` and 5 nice divisors.\n\n`5 > 0`, so `best` becomes 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=5 · product=5", state: "active" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "split", values: [5], states: { 0: "active" } },
            { kind: "calc", left: "5", op: ">", right: "0", result: "True", verdict: "match", verdictText: "best = 5" },
          ],
        },
        {
          title: "Split [4, 1] → product 4",
          body:
            "Backtrack: the `part = 5` branch is done, so the loop tries `part = 4`, then the inner call spends the leftover 1. The split is `4 + 1` and the product is `4 × 1 = 4`.\n\n`4 > 5` is false - `best` stays 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=1 · product=4", state: "active" },
                { name: "search", args: "remaining=1 · cap=4 · product=4", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "split", values: [4, 1], states: { 0: "active", 1: "active" } },
            {
              kind: "calc",
              left: "4 × 1",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "best stays 5",
            },
          ],
        },
        {
          title: "Split [3, 2] → new best 6",
          body:
            "The next branch starts with `part = 3`, and the best it can do with the rest is a second bucket of 2. The product is `3 × 2 = 6`.\n\nThis time `6 > 5`, so `best` jumps to 6. It is already the best split of 5 - the remaining branches will all be smaller.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=2 · product=6", state: "active" },
                { name: "search", args: "remaining=2 · cap=3 · product=3", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "split", values: [3, 2], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              left: "3 × 2",
              op: ">",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "new best = 6",
            },
          ],
        },
        {
          title: "Split [3, 1, 1] → product 3",
          body:
            "Still inside the `part = 3` branch, the next option spends the remaining 2 as `1 + 1`. The product is `3 × 1 × 1 = 3`.\n\n`3 > 6` is false - no change.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=1 · product=3", state: "active" },
                { name: "search", args: "remaining=1 · cap=1 · product=3", state: "waiting" },
                { name: "search", args: "remaining=2 · cap=3 · product=3", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "split", values: [3, 1, 1], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "calc",
              left: "3 × 1 × 1",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "best stays 6",
            },
          ],
        },
        {
          title: "Split [2, 2, 1] → product 4",
          body:
            "Now the top-level loop tries `part = 2`. The best completion is `2 + 2 + 1`, product `2 × 2 × 1 = 4`.\n\n`4 > 6` is false.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=1 · product=4", state: "active" },
                { name: "search", args: "remaining=1 · cap=2 · product=4", state: "waiting" },
                { name: "search", args: "remaining=3 · cap=2 · product=2", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            { kind: "array", label: "split", values: [2, 2, 1], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "calc",
              left: "2 × 2 × 1",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "best stays 6",
            },
          ],
        },
        {
          title: "Split [2, 1, 1, 1] → product 2",
          body:
            "The same branch, forcing smaller parts: `2 × 1 × 1 × 1 = 2`.\n\nFar below 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=1 · product=2", state: "active" },
                { name: "search", args: "remaining=1 · cap=1 · product=2", state: "waiting" },
                { name: "search", args: "remaining=2 · cap=1 · product=2", state: "waiting" },
                { name: "search", args: "remaining=3 · cap=2 · product=2", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "split",
              values: [2, 1, 1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "calc",
              left: "2 × 1 × 1 × 1",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "best stays 6",
            },
          ],
        },
        {
          title: "Last split: all ones → 1",
          body:
            "The final split is all ones - product 1. Every non-increasing split of 5 has now been visited: `[5], [4,1], [3,2], [3,1,1], [2,2,1], [2,1,1,1], [1,1,1,1,1]`.\n\n`best` is still 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search", args: "remaining=0 · cap=1 · product=1", state: "active" },
                { name: "search", args: "remaining=1 · cap=1 · product=1", state: "waiting" },
                { name: "search", args: "remaining=2 · cap=1 · product=1", state: "waiting" },
                { name: "search", args: "remaining=3 · cap=1 · product=1", state: "waiting" },
                { name: "search", args: "remaining=4 · cap=1 · product=1", state: "waiting" },
                { name: "search", args: "remaining=5 · cap=5 · product=1", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "split",
              values: [1, 1, 1, 1, 1],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            {
              kind: "calc",
              left: "1 × 1 × 1 × 1 × 1",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "best stays 6",
            },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Every call has finished, so the stack is empty and the outer function returns `best = 6` - the answer for `primeFactors = 5`, from the split `3 + 2`.\n\nCorrect, but the search visited every split: the number of splits is the partition count p(n).",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Exponential search",
            text: "p(5) = 7, p(20) = 627, p(50) = 204,226 - the number of splits grows exponentially, so this does not scale.",
          },
          visual: [
            { kind: "frames", label: "call stack", frames: [] },
            { kind: "array", label: "winning split", values: [3, 2], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "split 3 + 2 → 3 × 2 nice divisors" },
          ],
        },
      ],
    },
    {
      id: "integer-break-dp",
      name: "Integer-break DP",
      tagline: "Reuse smaller budgets: dp[s] is the best product for s, filled from 1 up to primeFactors.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * (primeFactors + 1)",
        "dp[0] = 1",
        "for budget in 1..primeFactors:",
        "    for part in 1..budget:",
        "        dp[budget] = max(dp[budget], part * dp[budget - part])",
        "return dp[primeFactors]",
      ],
      code: `def max_nice_divisors(prime_factors):
    dp = [0] * (prime_factors + 1)
    dp[0] = 1
    for budget in range(1, prime_factors + 1):
        for part in range(1, budget + 1):
            dp[budget] = max(dp[budget], part * dp[budget - part])
    return dp[prime_factors]`,
      steps: [
        {
          title: "Build the table bottom-up",
          body:
            "`dp[s]` is the best product obtainable from a budget of `s`. Any split of `s` either continues with some first part `part` - then the rest is solved optimally by `dp[s - part]` - or it is a single bucket of `s` (`dp[0] = 1` covers that). Hence `dp[s] = max(part × dp[s - part])` over `part = 1..s`.\n\n`dp[0] = 1` is the empty product, the identity for multiplication. The table has `primeFactors + 1` slots.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0, 0],
              states: { 0: "found" },
              caption: "index = budget s",
            },
            {
              kind: "vars",
              items: [
                { name: "primeFactors", value: "5" },
                { name: "dp[0]", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "budget = 1 → dp[1] = 1",
          body: "Only `part = 1` fits: `1 × dp[0] = 1 × 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dp", values: [1, 1, 0, 0, 0, 0], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: "×", right: "dp[0] = 1", result: "1", verdictText: "dp[1] = 1" },
          ],
        },
        {
          title: "budget = 2 → dp[2] = 2",
          body:
            "`part = 1` gives `1 × dp[1] = 1`. `part = 2` gives `2 × dp[0] = 2 × 1 = 2`.\n\nThe maximum is 2 - one bucket of 2 beats two buckets of 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "dp[0] = 1",
              result: "2",
              verdict: "match",
              verdictText: "beats 1 → dp[2] = 2",
            },
          ],
        },
        {
          title: "budget = 3 → dp[3] = 3",
          body:
            "Candidates: `1 × dp[2] = 2`, `2 × dp[1] = 2`, `3 × dp[0] = 3`.\n\nThe single bucket of 3 wins: `dp[3] = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 3, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "dp[0] = 1",
              result: "3",
              verdict: "match",
              verdictText: "beats 2 → dp[3] = 3",
            },
          ],
        },
        {
          title: "budget = 4 → dp[4] = 4",
          body:
            "Candidates: `1 × dp[3] = 3`, `2 × dp[2] = 4`, `3 × dp[1] = 3`, `4 × dp[0] = 4`.\n\nThe best is 4 - reached by `2 + 2` and by a single bucket of 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 3, 4, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "dp[2] = 2",
              result: "4",
              verdictText: "ties 4 × dp[0] = 4 → dp[4] = 4",
            },
          ],
        },
        {
          title: "budget = 5 → dp[5] = 6",
          body:
            "Candidates: `1 × dp[4] = 4`, `2 × dp[3] = 6`, `3 × dp[2] = 6`, `4 × dp[1] = 4`, `5 × dp[0] = 5`.\n\nThe maximum is 6, reached by `2 + 3` and by `3 + 2` - the same split in another order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "dp[2] = 2",
              result: "6",
              verdict: "match",
              verdictText: "ties 2 × dp[3] = 6 → dp[5] = 6",
            },
          ],
        },
        {
          title: "Return dp[5] = 6",
          body:
            "The last cell holds the answer for the full budget: 6.\n\nEach cell does O(n) work, so the table costs O(n²) - far better than enumerating splits, but the pattern in the table hints at something even faster.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "dp[5] · O(n²) time, O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-threes-fast-pow",
      name: "Greedy 3s + fast pow",
      tagline: "Use as many 3s as possible, one or two 2s for the remainder, and modular exponentiation.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "if primeFactors <= 3: return primeFactors",
        "threes, remainder = divmod(primeFactors, 3)",
        "if remainder == 0:",
        "    return pow(3, threes, MOD)",
        "if remainder == 1:",
        "    return 4 * pow(3, threes - 1, MOD) % MOD",
        "return 2 * pow(3, threes, MOD) % MOD",
      ],
      code: `def max_nice_divisors(prime_factors):
    MOD = 10**9 + 7
    if prime_factors <= 3:
        return prime_factors
    threes, remainder = divmod(prime_factors, 3)
    if remainder == 0:
        return pow(3, threes, MOD)
    if remainder == 1:
        return 4 * pow(3, threes - 1, MOD) % MOD
    return 2 * pow(3, threes, MOD) % MOD`,
      steps: [
        {
          title: "Small budgets: return as is",
          body:
            "For `primeFactors ≤ 3` the best split is a single bucket: 1 → 1, 2 → 2, 3 → 3. Even 3 cannot be improved - `2 × 1 = 2` is smaller, and a bucket of 3 is worth 3 nice divisors.\n\nThe early return handles these three inputs before any division happens.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "small inputs",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "2 × 1",
              result: "True",
              verdictText: "no split of 3 beats 3",
            },
          ],
        },
        {
          title: "Only 2s and 3s survive",
          body:
            "Any part `k ≥ 5` should be split as `3 + (k − 3)`: the product changes from `k` to `3(k − 3)`, and `3(k − 3) > k` whenever `k > 4.5`. For `k = 5`: `3 × 2 = 6 > 5`.\n\nA 1 is never useful either: `3 + 1` multiplies to 3, while `2 + 2` multiplies to 4. And three 2s (8) lose to two 3s (9), so at most two 2s appear. An optimal split is all 3s, plus one 2 or two 2s depending on the remainder.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3 × 2",
              op: ">",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "split every part ≥ 5",
            },
            { kind: "calc", left: "2 × 2", op: ">", right: "3 × 1", result: "True", verdictText: "no 1s" },
            { kind: "calc", left: "3 × 3", op: ">", right: "2 × 2 × 2", result: "True", verdictText: "at most two 2s" },
          ],
        },
        {
          title: "n = 5: divmod(5, 3)",
          body:
            "`threes` counts how many 3s fit, `remainder` is what is left: `5 // 3 = 1` and `5 % 3 = 2`.\n\nSo the split is one 3 and one 2 - exactly `3 + 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "5", op: "//", right: "3", result: "1", verdictText: "full 3s" },
            { kind: "calc", left: "5", op: "%", right: "3", result: "2", verdictText: "leftover" },
            {
              kind: "vars",
              items: [
                { name: "threes", value: "1", state: "active" },
                { name: "remainder", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Remainder 2 → 2 × 3 = 6",
          body:
            "`remainder = 2` falls through to the last line: keep one 2 and `threes` copies of 3. `pow(3, 1, MOD) = 3`, so the count is `2 × 3 = 6`.\n\nThat matches the official answer for 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "chosen parts", values: [3, 2], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "primeFactors = 5 → 6",
            },
          ],
        },
        {
          title: "Check n = 8 → 18",
          body:
            "`8 // 3 = 2` and `8 % 3 = 2`: two 3s and one 2. `2 × 3² = 2 × 9 = 18` - the second official example.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "3", result: "2" },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "3² = 9",
              result: "18",
              verdict: "match",
              verdictText: "official: 8 → 18",
            },
          ],
        },
        {
          title: "Remainder 1: prefer 2 + 2",
          body:
            "`7 = 3 + 3 + 1` would give `3 × 3 × 1 = 9` - a wasted 1. `7 = 3 + 2 + 2` gives `3 × 2 × 2 = 12`.\n\nThat is why the remainder-1 branch returns `4 × 3^(threes − 1)`: it drops one 3 and turns `3 + 1` into `2 + 2 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3 + 3 + 1",
              op: "→",
              right: "3 × 3 × 1",
              result: "9",
              verdict: "too-small",
              verdictText: "wastes the 1",
            },
            {
              kind: "calc",
              left: "3 + 2 + 2",
              op: "→",
              right: "3 × 2 × 2",
              result: "12",
              verdict: "match",
              verdictText: "4 × 3 = 12",
            },
          ],
        },
        {
          title: "Remainder 0 → all 3s",
          body:
            "`6 // 3 = 2` with remainder 0, so the first branch returns `pow(3, 2, MOD) = 9`.\n\nPure 3s: `3 + 3` beats `3 + 2 + 1 = 6` and `2 + 2 + 2 = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "6", op: "//", right: "3", result: "2" },
            { kind: "calc", left: "3", op: "^", right: "2", result: "9", verdict: "match", verdictText: "n = 6 → 9" },
          ],
        },
        {
          title: "pow: O(log exp) multiplications",
          body:
            "`pow(3, threes, MOD)` is square-and-multiply: it builds `3¹, 3², 3⁴, 3⁸, ...` by squaring and multiplies the powers whose exponent bit is set. That is O(log `threes`) multiplications instead of `threes`.\n\nFor `primeFactors = 10⁹` the naive loop does ~333 million multiplications; `pow` does about 30. `MOD` keeps every intermediate value small.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "powers of 3 (by squaring)",
              entries: [
                { key: "3¹", value: "3" },
                { key: "3²", value: "9" },
                { key: "3⁴", value: "81" },
                { key: "3⁸", value: "6561" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "threes", value: "2" },
                { name: "exponent bits", value: "10" },
                { name: "result", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "For `primeFactors = 5` the function returns 6. For huge inputs the final `% MOD` keeps the answer in range - the true count can have billions of digits.\n\nThree branches, O(log n) time, O(1) space: that is the optimal shape of this problem.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "winning split", values: [3, 2], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "2 × 3¹ mod (10⁹ + 7)" },
          ],
        },
      ],
    },
  ],
};
