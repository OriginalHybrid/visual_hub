import type { Lesson } from "../../lib/types";

export const countWaysToMakeArrayWithProduct: Lesson = {
  question: 1735,
  statement:
    "You are given `queries`, where `queries[i] = [n_i, k_i]`. For each query, count the arrays of `n_i` positive integers whose product is exactly `k_i`, modulo `10^9 + 7`, and return one answer per query.",
  example: {
    input: "queries = [[2,6],[5,1],[73,660]]",
    output: "[4,1,50734910]",
    explanation:
      "[2,6]: 4 arrays - [1,6],[2,3],[3,2],[6,1]. [5,1]: 1 array - [1,1,1,1,1]. [73,660]: 1,050,734,917 ways, and 1,050,734,917 mod (10^9+7) = 50,734,910.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "enumerate-arrays",
      name: "Enumerate every array",
      tagline: "Fill the slots one by one, trying every divisor of what is left of the product.",
      time: "O(number of valid arrays)",
      space: "O(n)",
      pseudocode: [
        "def count(slots, rest):",
        "    if slots == 0:",
        "        return 1 if rest == 1 else 0",
        "    total = 0",
        "    for d in divisors(rest):",
        "        total += count(slots - 1, rest // d)",
        "    return total",
      ],
      code: `def ways_to_fill(n, k):
    def count(slots, rest):
        if slots == 0:
            return 1 if rest == 1 else 0
        total = 0
        for d in range(1, rest + 1):
            if rest % d == 0:
                total += count(slots - 1, rest // d)
        return total

    return count(n, k)`,
      steps: [
        {
          title: "Query [2,6]: two slots, product 6",
          body:
            "We need an array of `n = 2` positive integers whose product is `k = 6`. The most literal plan: choose the first slot, then recursively solve what is left.\n\n`count(slots, rest)` returns the number of ways to fill `slots` slots with product `rest`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [2, 6],
                [5, 1],
                [73, 660],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is one independent query",
            },
            {
              kind: "array",
              label: "array being built",
              values: ["?", "?"],
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "k", value: "6" }] },
          ],
        },
        {
          title: "First slot = 1 → count(1, 6)",
          body:
            "The loop tries every `d` from 1 to `rest`. `1` divides `6`, so a slot holding `1` is legal and the remaining product is `6 ÷ 1 = 6`.\n\nThe problem shrinks to one slot with product 6 - a recursive call.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["1", "?"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "rest // d", left: "6", op: "÷", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "One slot left: [1,6] → +1",
          body:
            "With `slots = 1`, the only divisor that leaves `rest = 1` for the empty call is `d = 6`. So `count(1, 6) = 1` and the first array is `[1, 6]`.\n\nThe call stack shows the base case returning to its caller.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["1", "6"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(0, 1)", args: "slots = 0 · rest = 1", state: "returning" },
                { name: "count(1, 6)", args: "slots = 1 · rest = 6", state: "active" },
                { name: "count(2, 6)", args: "slots = 2 · rest = 6", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "First slot = 2 → [2,3] → +1",
          body:
            "Back in the top call, `d = 2` also divides `6`: `6 ÷ 2 = 3`, so `count(1, 3)` is explored. Its single slot must hold `3`, giving `[2, 3]`.\n\n`total` becomes `1 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["2", "3"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "rest // d", left: "6", op: "÷", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "First slot = 3 → [3,2] → +1",
          body:
            "`d = 3` divides `6`, so `count(1, 2)` is called and its slot is forced to `2`: another array, `[3, 2]`, and `total = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["3", "2"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "rest // d", left: "6", op: "÷", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "active" }] },
          ],
        },
        {
          title: "First slot = 6 → [6,1] → +1",
          body:
            "The last divisor is `d = 6`: `6 ÷ 6 = 1`, one slot with product 1, array `[6, 1]`. Now `total = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["6", "1"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "rest // d", left: "6", op: "÷", right: "6", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "No divisor is left, so `count(2, 6)` returns `4` - the four arrays we listed. This is correct but expensive: it visits every valid array, and for `[73, 660]` that is more than a billion leaves.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "The blow-up",
            text: "The work is proportional to the answer itself. The next approach notices that many branches ask the same sub-question.",
          },
          visual: [
            {
              kind: "array",
              label: "array being built",
              values: ["6", "1"],
              states: { 0: "muted", 1: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "[1,6], [2,3], [3,2], [6,1]" },
          ],
        },
      ],
    },
    {
      id: "divisor-dp",
      name: "Memoized divisor DP",
      tagline: "Same recursion, but every (slots, rest) state is computed once and cached.",
      time: "O(n · k · d(k))",
      space: "O(n · d(k))",
      pseudocode: [
        "memo = {}",
        "def ways(slots, rest):",
        "    if slots == 0:",
        "        return 1 if rest == 1 else 0",
        "    if (slots, rest) in memo:",
        "        return memo[(slots, rest)]",
        "    total = 0",
        "    for d in divisors(rest):",
        "        total += ways(slots - 1, rest // d)",
        "    memo[(slots, rest)] = total",
        "    return total",
      ],
      code: `def ways_to_fill(n, k):
    memo = {}

    def ways(slots, rest):
        if slots == 0:
            return 1 if rest == 1 else 0
        if (slots, rest) in memo:
            return memo[(slots, rest)]
        total = 0
        for d in range(1, rest + 1):
            if rest % d == 0:
                total += ways(slots - 1, rest // d)
        memo[(slots, rest)] = total
        return total

    return ways(n, k)`,
      steps: [
        {
          title: "Start ways(2, 6) with an empty memo",
          body:
            "The recursion tree repeats itself: different first slots can leave the same `(slots, rest)` sub-problem. Store each result in a dictionary the first time it is computed.\n\n`memo` starts empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [2, 6],
                [5, 1],
                [73, 660],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no state solved yet" },
            { kind: "vars", items: [{ name: "slots", value: "2" }, { name: "rest", value: "6" }] },
          ],
        },
        {
          title: "d = 1 → ways(1, 6) = 1",
          body:
            "The first recursive call is `ways(1, 6)`: one slot must hold the whole product, so there is exactly one way. Before returning, the callee stores its own result as `memo[(1, 6)] = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(1, 6)", value: "1", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "ways(1, 6)", args: "slots = 1 · rest = 6", state: "active" },
                { name: "ways(2, 6)", args: "slots = 2 · rest = 6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "d = 2 → ways(1, 3) = 1",
          body:
            "`6 ÷ 2 = 3`, so the next call is `ways(1, 3)` - again one slot, one way. `total` is now `1 + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 3)", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "d = 3 → ways(1, 2) = 1",
          body:
            "`6 ÷ 3 = 2` gives `ways(1, 2) = 1`, and `total` grows to `3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 3)", value: "1" },
                { key: "(1, 2)", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "d = 6 → ways(1, 1) = 1",
          body:
            "`6 ÷ 6 = 1` gives the last call `ways(1, 1) = 1`. All four branches of `ways(2, 6)` are now known: `1 + 1 + 1 + 1 = 4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 3)", value: "1" },
                { key: "(1, 2)", value: "1" },
                { key: "(1, 1)", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "1 + 1 + 1", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Cache the answer for (2, 6)",
          body:
            "Store the sum under its state key: `memo[(2, 6)] = 4`. If any other branch ever asks for `ways(2, 6)`, it gets the answer in O(1).\n\nThat is why the work depends on the number of states, not on the number of arrays.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 3)", value: "1" },
                { key: "(1, 2)", value: "1" },
                { key: "(1, 1)", value: "1" },
                { key: "(2, 6)", value: "4", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "states for [73,660]", value: "73 × 24 = 1752", state: "active" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The result is returned up the stack. For `[73, 660]` the same code touches at most `73 × 24 = 1752` states instead of a billion arrays - but each state still scans every value up to `rest` (O(k) work, `d(k)` = divisors of k), and the count is computed exactly, so the optimal approach does better.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 6)", value: "1" },
                { key: "(1, 3)", value: "1" },
                { key: "(1, 2)", value: "1" },
                { key: "(1, 1)", value: "1" },
                { key: "(2, 6)", value: "4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "same answer, far fewer calls" },
          ],
        },
      ],
    },
    {
      id: "prime-factors-stars-bars",
      name: "Prime factors + stars and bars",
      tagline: "Factor k once; for each prime, spread its exponent over the n slots with C(n+e-1, e).",
      time: "O(sqrt(k)) per query",
      space: "O(1)",
      pseudocode: [
        "for each query (n, k):",
        "    total = 1",
        "    p = 2",
        "    while p * p <= k:                # factor k",
        "        e = 0",
        "        while k % p == 0:",
        "            k //= p",
        "            e += 1",
        "        total *= comb(n + e - 1, e)  # spread e copies over n slots",
        "        p += 1",
        "    if k > 1:                       # leftover prime",
        "        total *= comb(n, 1)",
        "    answers.append(total)",
        "return answers",
      ],
      code: `from math import comb

def ways_to_fill(queries):
    MOD = 10**9 + 7
    answers = []
    for n, k in queries:
        total = 1
        p = 2
        while p * p <= k:
            e = 0
            while k % p == 0:
                k //= p
                e += 1
            if e:
                total = total * comb(n + e - 1, e) % MOD
            p += 1
        if k > 1:
            total = total * comb(n, 1) % MOD
        answers.append(total)
    return answers`,
      steps: [
        {
          title: "Query [2,6]: n = 2, k = 6",
          body:
            "A slot's value is exactly a product of prime powers, so think of `k` as a pile of prime copies that must be handed out to the `n` slots.\n\nStart with `total = 1` (the empty product) and the smallest prime `p = 2`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [2, 6],
                [5, 1],
                [73, 660],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "k", value: "6" },
                { name: "total", value: "1" },
                { name: "p", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2·2 = 4 ≤ 6 → start factoring",
          body:
            "The loop keeps going only while `p * p <= k` - once `p` is bigger than the square root of what is left, the remainder must itself be prime.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "p * p <= k", left: "2 × 2", op: "≤", right: "6", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "6" },
                { name: "p", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Divide out 2: 6 → 3, e = 1",
          body:
            "`6 % 2 == 0`, so take one 2 out: `k = 3`, `e = 1`. Now `3 % 2 != 0`, so the inner loop stops. The factor `2` was found once.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "factors of 6",
              entries: [{ key: "2", value: "1", state: "new" }],
            },
            { kind: "calc", label: "k // p", left: "6", op: "÷", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "e", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Spread one 2 over two slots: C(2,1) = 2",
          body:
            "The prime `2` appears `e = 1` time and there are `n = 2` slots. Distributing identical copies into slots is combinations with repetition: `C(n + e - 1, e) = C(2, 1) = 2` - the 2 can go to slot 1 or slot 2.\n\n`total = 1 × 2 = 2`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "C(n + e − 1, e)", left: "C(2 + 1 − 1, 1)", op: "=", right: "C(2, 1)", result: "2" },
            { kind: "calc", label: "total", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "p = 3: 3·3 > 3 → stop",
          body:
            "Increment `p` to 3 and test again: `3 × 3 = 9` is bigger than the remaining `k = 3`, so the while loop ends. Whatever is left (`3`) must be a prime.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "p * p <= k", left: "3 × 3", op: "≤", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "k", value: "3", state: "active" }, { name: "p", value: "3" }] },
          ],
        },
        {
          title: "Leftover prime 3: C(2,1) = 2",
          body:
            "`k = 3 > 1`, so it is a prime factor with exponent 1. It gets the same treatment: `C(2 + 1 - 1, 1) = 2`.\n\n`total = 2 × 2 = 4`, the answer for `[2, 6]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "factors of 6", entries: [{ key: "2", value: "1" }, { key: "3", value: "1", state: "new" }] },
            { kind: "calc", label: "total", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "final answer for [2,6]" },
          ],
        },
        {
          title: "Next query [5,1]: nothing to factor",
          body:
            "For `k = 1` the while loop never runs and there is no leftover prime, so `total` stays `1`: only `[1,1,1,1,1]` works.\n\n`answers` is now `[4, 1]`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [2, 6],
                [5, 1],
                [73, 660],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "answers",
              values: [4, 1],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Query [73,660]: 660 = 2²·3·5·11",
          body:
            "The same factorization loop gives four primes: `2` twice, then `3`, `5` and `11` once each (the final `11` is the leftover).\n\nEach exponent is spread independently over the 73 slots.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "factors of 660",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "found" },
                { key: "5", value: "1", state: "found" },
                { key: "11", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "73" }, { name: "p", value: "11" }] },
          ],
        },
        {
          title: "Multiply the spreads",
          body:
            "For the two copies of `2`: `C(73 + 2 − 1, 2) = C(74, 2) = 2701`. For each single copy of `3`, `5`, `11`: `C(73, 1) = 73`.\n\n`2701 × 73³ = 1,050,734,917`, which is larger than the modulus - so reduce it: `1,050,734,917 mod 1,000,000,007 = 50,734,910`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "C(74,2)", value: "2701" },
                { name: "C(73,1) × 3", value: "73³ = 389017" },
                { name: "product", value: "1050734917" },
              ],
            },
            {
              kind: "calc",
              label: "mod 10⁹ + 7",
              left: "1050734917",
              op: "mod",
              right: "1000000007",
              result: "50734910",
              verdict: "match",
              verdictText: "fits in the required range",
            },
          ],
        },
        {
          title: "Return [4,1,50734910]",
          body:
            "Each query is factored once - at most `sqrt(k)` trial divisions - and each prime contributes one combination. No array is ever built, so the work does not depend on how large the answer is.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "answers",
              values: [4, 1, 50734910],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 1, 50734910]",
              sub: "O(sqrt(k)) per query · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
