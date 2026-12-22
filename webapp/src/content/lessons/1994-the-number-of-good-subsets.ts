import type { Lesson } from "../../lib/types";

export const theNumberOfGoodSubsets: Lesson = {
  question: 1994,
  statement:
    "Given an integer array `nums`, a subset is good when the product of its elements can be written as a product of one or more distinct primes. Return the number of different good subsets modulo 10⁹ + 7. Subsets are chosen by index, so equal values in different positions count separately.",
  example: {
    input: "nums = [1,2,3,4]",
    output: "6",
    explanation:
      "The good subsets are [2], [3], [2,3], [1,2], [1,3] and [1,2,3] - every one has a square-free product above 1. Anything containing 4 has product divisible by 2².",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Bit Manipulation", "Counting"],
  approaches: [
    {
      id: "enumerate-subsets",
      name: "Enumerate every subset",
      tagline: "Try all 2ⁿ index subsets, multiply each one, and keep the square-free products.",
      time: "O(2ⁿ · n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for size in 1..len(nums):",
        "    for every index combination of that size:",
        "        product = product of the chosen values",
        "        if product is square-free and > 1:",
        "            total += 1",
        "return total mod 10^9+7",
      ],
      code: `from itertools import combinations

def is_square_free(x):
    p = 2
    while p * p <= x:
        if x % (p * p) == 0:
            return False
        p += 1
    return x > 1

def number_of_good_subsets(nums):
    total = 0
    for size in range(1, len(nums) + 1):
        for combo in combinations(range(len(nums)), size):
            product = 1
            for i in combo:
                product *= nums[i]
            if is_square_free(product):
                total += 1
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "15 non-empty subsets",
          body:
            "A subset is any choice of indices, so there are 2⁴ = 16 of them - 15 that are non-empty. The nested loops walk them by size: all singletons, then all pairs, then triples, then the whole array.\n\nEvery one gets the same treatment: multiply its values, then test the product.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            { kind: "calc", left: "2⁴", op: "−", right: "1", result: "15", verdictText: "non-empty subsets" },
            { kind: "vars", items: [{ name: "size", value: "1..4" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Size 1: 2 and 3 pass",
          body:
            "A singleton's product is the value itself. 2 and 3 are primes - good. 1 fails because the product must be one or more primes (`x > 1`), and 4 = 2·2 repeats the prime 2.\n\nThe square-free test only tries divisors up to √x: if any p has p² | x, the product is not a product of distinct primes.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
              caption: "1 fails x > 1 · 4 = 2² fails",
            },
            {
              kind: "hash",
              label: "products",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "3", state: "found" },
                { key: "4", value: "4", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Pair {1,2}: 1 × 2 = 2",
          body:
            "Now pairs. Take indices 0 and 1 - values 1 and 2 - and multiply them: 1 × 2 = 2.\n\nThe product is square-free and greater than 1, so this subset is good as well.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2", verdict: "match", verdictText: "square-free" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Pair {1,3}: 1 × 3 = 3",
          body:
            "Indices 0 and 2: 1 × 3 = 3, another prime product - good. total = 4.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 0, to: 2 },
              states: { 0: "compare", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3", verdict: "match", verdictText: "square-free" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Pair {1,4}: 1 × 4 = 4 → reject",
          body:
            "Indices 0 and 3: 1 × 4 = 4. Now the test bites - p = 2 and 2² = 4 divides 4, so the product repeats a prime.\n\nNot good: total stays 4.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 0, to: 3 },
              states: { 0: "compare", 3: "compare" },
            },
            { kind: "calc", left: "1", op: "×", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "2² divides 4?", value: "yes", state: "muted" },
                { name: "total", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Pair {2,3}: 2 × 3 = 6",
          body:
            "Indices 1 and 2: 2 × 3 = 6 = 2·3, two different primes - good. total = 5.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              window: { from: 1, to: 2 },
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "square-free" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Pairs with 4: 8 and 12 reject",
          body:
            "The last pairs are {2,4} and {3,4}: 2 × 4 = 8 and 3 × 4 = 12. Both are divisible by 4, so both repeat the prime 2.\n\nOne squared prime anywhere poisons the whole product - exactly what the test catches.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 3: "out" } },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8", verdictText: "4 divides 8 → reject" },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdictText: "4 divides 12 → reject" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Size 3: only {1,2,3} survives",
          body:
            "Triples: 1 × 2 × 3 = 6 is good (total 6), but every other triple contains 4, and a product containing 4 = 2² can never be a product of distinct primes.\n\nThe quadruple 1 × 2 × 3 × 4 = 24 = 2³·3 fails for the same reason.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "out" } },
            { kind: "calc", left: "1×2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "square-free" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Six good subsets",
          body:
            "The loops are done: 2 singletons + 3 pairs + 1 triple = 6 good subsets, matching the expected answer. Enumerating all 2ⁿ subsets is correct but hopeless once n grows - n = 30 is already a billion subsets.\n\nThe next approaches count without listing.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "counted",
              values: ["{2}", "{3}", "{2,3}", "{1,2}", "{1,3}", "{1,2,3}"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "mod 10⁹ + 7 is still 6" },
          ],
        },
      ],
    },
    {
      id: "dfs-distinct-values",
      name: "Backtrack over distinct values",
      tagline: "Group equal values, drop impossible ones, then count compatible choices with a prime mask.",
      time: "O(2^k · k) where k is the number of usable distinct values",
      space: "O(k)",
      pseudocode: [
        "count = frequencies of nums",
        "items = usable (prime mask, frequency) pairs",
        "for value, freq in count:",
        "    skip 1 and values with a repeated prime",
        "    mask = bitmask of the value's prime factors",
        "    items.append((mask, freq))",
        "dfs(i, used):",
        "    if i == len(items): return 1",
        "    ways = dfs(i + 1, used)            # skip",
        "    if used & items[i].mask == 0:",
        "        ways += freq * dfs(i + 1, used | mask)",
        "    return ways",
        "return (dfs(0, 0) - 1) * 2^count[1] mod MOD",
      ],
      code: `from collections import Counter

PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

def number_of_good_subsets(nums):
    MOD = 10**9 + 7
    count = Counter(nums)
    items = []                            # (prime mask, frequency)
    for value, freq in count.items():
        if value == 1:
            continue
        if any(value % (p * p) == 0 for p in PRIMES):
            continue                      # p^2 divides value
        mask = 0
        for bit, p in enumerate(PRIMES):
            if value % p == 0:
                mask |= 1 << bit
        items.append((mask, freq))

    def dfs(i, used):
        if i == len(items):
            return 1                      # take nothing more
        ways = dfs(i + 1, used)            # skip this value
        mask, freq = items[i]
        if used & mask == 0:               # primes do not clash
            ways += freq * dfs(i + 1, used | mask)
        return ways

    return (dfs(0, 0) - 1) * pow(2, count[1], MOD) % MOD`,
      steps: [
        {
          title: "Count the values first",
          body:
            "Subsets are chosen by index, but equal values behave identically - so group them: `Counter(nums)` gives value → frequency. That is already a huge win over 2ⁿ index subsets.\n\nFor [1,2,3,4] every value appears once.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Keep only square-free values",
          body:
            "A value with a repeated prime factor can never join a good subset, and 1 is special: it never changes a product, so it is handled at the end by a factor 2^(number of 1s).\n\n2 → mask 01, 3 → mask 10, while 4 = 2² is dropped.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "items",
              entries: [
                { key: "2", value: "mask 01 · freq 1", state: "new" },
                { key: "3", value: "mask 10 · freq 1", state: "new" },
                { key: "4", value: "2 × 2 → skip", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count[1]", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "dfs(0, 0): skip 2 first",
          body:
            "The recursion asks: how many compatible selections can be made from items i onward, given the primes already `used`? It first tries skipping item i, so the branch without 2 is explored before any branch with it.\n\nTaking a value multiplies by its frequency, because any of the equal copies may be the one chosen.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", state: "active" },
                { name: "dfs(0, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "used", value: "00" }] },
          ],
        },
        {
          title: "dfs(1, 0) = 2",
          body:
            "At value 3 with no primes used: skip it → 1 selection ({}), take it → used becomes 10 and 1 selection ({3}). The call returns 1 + 1 = 2.\n\nThe root frame is still waiting for this number.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", state: "returning" },
                { name: "dfs(0, 0)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "1" },
                { name: "take", value: "1" },
                { name: "return", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 1) = 2",
          body:
            "Back at the root, the take-2 branch starts with used = 01. At value 3: skip → {2}, take → 01 & 10 == 0 so allowed, {2,3}. Again 2 ways.\n\nHad the masks shared a bit, the take branch would have been pruned entirely.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1)", state: "returning" },
                { name: "dfs(0, 0)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "selections in this branch",
              entries: [
                { key: "{}", value: "skip 3" },
                { key: "{2}", value: "skip 3" },
                { key: "{2,3}", value: "01 & 10 = 0 → take", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root adds both branches: 2 + 2 = 4",
          body:
            "dfs(0, 0) = 2 + 2 = 4. The four compatible selections are {}, {3}, {2} and {2,3} - the count still includes the empty selection.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "counted",
              entries: [
                { key: "{}", value: "empty", state: "muted" },
                { key: "{2}", value: "" },
                { key: "{3}", value: "" },
                { key: "{2,3}", value: "" },
              ],
            },
          ],
        },
        {
          title: "Drop empty, add the 1s: 3 × 2 = 6",
          body:
            "Remove the empty selection (4 − 1 = 3), then each of the three non-empty selections may include the single 1 or not - multiply by 2^count[1] = 2.\n\nThe result is 6: the same answer without ever enumerating 2ⁿ index subsets.",
          pseudoLine: 13,
          codeLine: 29,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6", verdict: "match", verdictText: "3 selections × 2 choices for 1" },
            { kind: "answer", label: "return", value: "6", sub: "(4 − 1) × 2¹" },
          ],
        },
      ],
    },
    {
      id: "mask-dp",
      name: "Mask DP over primes",
      tagline: "dp[mask] counts subsets per prime set; each value slides through the table once.",
      time: "O(n + v · 2^p) with v values and p ≤ 10 primes",
      space: "O(2^p)",
      pseudocode: [
        "primes = primes <= max(nums)",
        "count = frequencies of nums",
        "dp = [0] * 2^len(primes); dp[0] = 1",
        "for value, freq in count:",
        "    skip 1 and values with a repeated prime",
        "    mask = bitmask of the value's prime factors",
        "    for state in 0..2^p-1:",
        "        if state & mask == 0:",
        "            dp[state | mask] += freq * dp[state]",
        "return (sum(dp) - 1) * 2^count[1] mod MOD",
      ],
      code: `from collections import Counter

PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]

def number_of_good_subsets(nums):
    MOD = 10**9 + 7
    primes = [p for p in PRIMES if p <= max(nums)]
    count = Counter(nums)
    dp = [0] * (1 << len(primes))
    dp[0] = 1
    for value, freq in count.items():
        if value == 1:
            continue
        mask, bad = 0, False
        for bit, p in enumerate(primes):
            if value % p == 0:
                mask |= 1 << bit
                bad = bad or value % (p * p) == 0
        if bad:
            continue
        for state in range(len(dp)):
            if state & mask == 0:
                dp[state | mask] = (dp[state | mask] + freq * dp[state]) % MOD
    return (sum(dp) - 1) * pow(2, count[1], MOD) % MOD`,
      steps: [
        {
          title: "Only primes up to max(nums) matter",
          body:
            "A subset's product is described by the set of primes it contains, so one bit per prime is enough. Values ≤ 30 use at most 10 primes - and here, with max 4, only [2, 3] can appear, so 2 bits are enough.\n\nState 00 means 'no primes yet', 01 is {2}, 10 is {3}, 11 is {2,3}.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            {
              kind: "hash",
              label: "primes",
              entries: [
                { key: "2", value: "bit 0", state: "new" },
                { key: "3", value: "bit 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Each value becomes a mask",
          body:
            "2 = 2¹ → bit 0, 3 = 3¹ → bit 1. For 4 = 2² the prime 2 shows up twice - that is the `bad` flag. 1 contributes no primes at all (mask 00), so it is skipped here and counted at the end.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "value → mask",
              entries: [
                { key: "2", value: "01" },
                { key: "3", value: "10" },
                { key: "4", value: "2 × 2 → bad", state: "muted" },
                { key: "1", value: "00 (special)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dp[0] = 1: the empty product",
          body:
            "`dp[mask]` counts the subsets whose combined prime set is exactly mask. Before processing anything, only the empty subset exists, with mask 0.\n\nThe labels under the slots show which primes each one stands for.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: ["{}", "{2}", "{3}", "{2,3}"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Process 2: dp[01] += 1 × dp[00]",
          body:
            "For value 2 (mask 01, frequency 1) every state without bit 0 can add it: state 00 donates 1 × dp[00] = 1 into state 01.\n\nStates that already contain bit 0 are skipped - that is exactly the 'no repeated prime' rule.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "hash", label: "current value", entries: [{ key: "2", value: "mask 01 · freq 1", state: "active" }] },
            { kind: "calc", label: "dp[01] += freq × dp[00]", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0],
              indexLabels: ["{}", "{2}", "{3}", "{2,3}"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Process 3 from 00: dp[10] += 1",
          body:
            "Value 3 has mask 10. From state 00 it creates state 10 - the subset {3} - so dp[10] becomes 1.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "calc", label: "dp[10] += freq × dp[00]", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 0],
              indexLabels: ["{}", "{2}", "{3}", "{2,3}"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Process 3 from 01: dp[11] += 1",
          body:
            "The same value 3 also extends state 01: 01 & 10 == 0, so state 11 receives dp[01] = 1 - the subset {2,3}.\n\nOne pass over dp per value merges all compatible prime sets at once.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "calc", label: "dp[11] += freq × dp[01]", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 1],
              indexLabels: ["{}", "{2}", "{3}", "{2,3}"],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "4 = 2 × 2 → skip",
          body:
            "For value 4 the loop over primes finds 2 twice, so `bad` is True and the value is skipped: no good subset may contain it. dp is unchanged.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 3: "out" } },
            { kind: "hash", label: "current value", entries: [{ key: "4", value: "2 × 2 → skip", state: "muted" }] },
            {
              kind: "array",
              label: "dp (unchanged)",
              values: [1, 1, 1, 1],
              indexLabels: ["{}", "{2}", "{3}", "{2,3}"],
            },
          ],
        },
        {
          title: "Sum − empty, then add the 1s",
          body:
            "sum(dp) = 4 counts every compatible selection including the empty one, so 4 − 1 = 3 non-empty ones. The single 1 doubles each of them: 3 × 2 = 6.\n\nWith all ten primes the table has 1024 slots, and each of the at most 30 distinct values scans it once - tiny and fast.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            { kind: "calc", label: "sum(dp) − 1", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "× 2^count[1]", left: "3", op: "×", right: "2", result: "6", verdict: "match", verdictText: "each subset may include the 1" },
            { kind: "answer", label: "return", value: "6", sub: "(sum(dp) − 1) × 2¹ mod 10⁹+7" },
          ],
        },
      ],
    },
  ],
};
