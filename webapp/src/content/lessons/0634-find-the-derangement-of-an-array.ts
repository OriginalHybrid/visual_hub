import type { Lesson } from "../../lib/types";

export const findTheDerangementOfAnArray: Lesson = {
  question: 634,
  statement:
    "Given an array `nums` of distinct integers, return the number of derangements of `nums` modulo `10^9 + 7`. A derangement is a permutation in which no element stays at its original index - so only the length of `nums` matters.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "2",
    explanation: "The two derangements are [2, 3, 1] and [3, 1, 2].",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-permutations",
      name: "Enumerate permutations",
      tagline: "Try every ordering and keep the ones where no index still holds its original value.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for every permutation p of nums:",
        "    if p[i] != nums[i] for every i:",
        "        count += 1",
        "return count % (10^9 + 7)",
      ],
      code: `from itertools import permutations
def find_derangement(nums):
    MOD = 10**9 + 7
    count = 0
    for p in permutations(nums):
        if all(p[i] != nums[i] for i in range(len(nums))):
            count += 1
    return count % MOD`,
      steps: [
        {
          title: "Six orderings, one rule",
          body:
            "A derangement is a permutation with no fixed point: every value must move. For `nums = [1, 2, 3]` there are 6 permutations, and the brute force checks each one.\n\n`count` starts at 0. Each index is labeled with its original position - a value landing on its own index disqualifies the permutation.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              caption: "index i must not receive nums[i] again",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "[1, 2, 3]: everything fixed",
          body:
            "The identity keeps all three values in place: `p[0] = 1`, `p[1] = 2`, `p[2] = 3` all equal `nums[i]`. The `all(...)` check fails immediately, so nothing is counted.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [1, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "hash", label: "checked", entries: [{ key: "[1, 2, 3]", value: "3 fixed", state: "muted" }] },
          ],
        },
        {
          title: "[1, 3, 2]: 1 is stuck",
          body:
            "2 and 3 swapped, but `p[0] = 1` still matches index 0. One fixed point is enough to disqualify the permutation.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [1, 3, 2],
              indexLabels: [0, 1, 2],
              states: { 0: "out", 1: "active", 2: "compare" },
            },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "[2, 1, 3]: 3 is stuck",
          body:
            "The first two values moved (1 and 2 traded places), but 3 stayed at index 2. Rejected again.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [2, 1, 3],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "compare", 2: "out" },
            },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
                { key: "[2, 1, 3]", value: "1 fixed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "[2, 3, 1]: a derangement → count = 1",
          body:
            "Everything moved: 1 went to index 2, 2 to index 0, 3 to index 1. The check passes, so `count` becomes 1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [2, 3, 1],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
                { key: "[2, 1, 3]", value: "1 fixed", state: "muted" },
                { key: "[2, 3, 1]", value: "0 fixed ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[3, 1, 2]: the second survivor",
          body:
            "A cyclic shift the other way: `p = [3, 1, 2]` has no index holding its own value either. `count` becomes 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [3, 1, 2],
              indexLabels: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
                { key: "[2, 1, 3]", value: "1 fixed", state: "muted" },
                { key: "[2, 3, 1]", value: "0 fixed ✓", state: "found" },
                { key: "[3, 1, 2]", value: "0 fixed ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[3, 2, 1]: the middle stays",
          body:
            "The last permutation swaps the ends but leaves 2 at index 1. Rejected - the tally stays at 2.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              values: [3, 2, 1],
              indexLabels: [0, 1, 2],
              states: { 0: "active", 1: "out", 2: "active" },
            },
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
                { key: "[2, 1, 3]", value: "1 fixed", state: "muted" },
                { key: "[2, 3, 1]", value: "0 fixed ✓", state: "found" },
                { key: "[3, 1, 2]", value: "0 fixed ✓", state: "found" },
                { key: "[3, 2, 1]", value: "1 fixed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Only two of the six permutations are derangements, so the answer is 2. Notice that the values themselves never mattered - only the length of `nums`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "final tally",
              entries: [
                { key: "[1, 2, 3]", value: "3 fixed", state: "muted" },
                { key: "[1, 3, 2]", value: "1 fixed", state: "muted" },
                { key: "[2, 1, 3]", value: "1 fixed", state: "muted" },
                { key: "[2, 3, 1]", value: "0 fixed ✓", state: "found" },
                { key: "[3, 1, 2]", value: "0 fixed ✓", state: "found" },
                { key: "[3, 2, 1]", value: "1 fixed", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "2 derangements out of 6 permutations" },
          ],
        },
      ],
    },
    {
      id: "inclusion-exclusion",
      name: "Inclusion-exclusion",
      tagline: "Count all n! orderings, then alternately subtract and add back the ones with fixed points.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, mul = 0, 1              # mul will hold n! / i!",
        "for i from n down to 0:",
        "    sign = +1 if i is even else -1",
        "    total += sign * mul",
        "    mul *= i                  # next term needs n! / (i - 1)!",
        "return total % (10^9 + 7)",
      ],
      code: `def find_derangement(n):
    MOD = 10**9 + 7
    total, mul = 0, 1
    for i in reversed(range(n + 1)):
        sign = 1 if i % 2 == 0 else -1
        total = (total + sign * mul) % MOD
        mul = (mul * i) % MOD
    return total`,
      steps: [
        {
          title: "Count all, then correct the overcount",
          body:
            "There are `n!` permutations and we want the ones with no fixed point, so start from `n!` and remove the bad ones. Subtract the permutations fixing at least one position (`n · (n-1)!`) - but those fixing two positions were removed twice, so add `C(n,2) · (n-2)!` back, subtract three, and so on alternating.\n\nCollapsing the binomials gives `D(n) = Σ (-1)^i · n!/i!`. The loop walks `i` from `n` down to 0 while `mul` holds `n!/i!` - no factorials needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], indexLabels: [0, 1, 2] },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "total", value: "0" }, { name: "mul", value: "1" }] },
          ],
        },
        {
          title: "i = 3: subtract n!/3! = 1",
          body:
            "At `i = 3`, `mul = 1 = 3!/3!` and the sign is negative because 3 is odd: `total = 0 - 1 = -1`.\n\nThis is the first term of the alternating sum.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "sign", value: "−1" },
                { name: "mul", value: "1" },
                { name: "total", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Prepare the next term: mul = 3",
          body:
            "`mul *= i` turns `3!/3!` into `3!/2! = 3`: multiplying by 3 restores the factor we just removed from the denominator.\n\nNow `i` can drop to 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "mul", value: "3", state: "active" }] },
          ],
        },
        {
          title: "i = 2: add 3 back",
          body:
            "2 is even, so the sign is +: `total = -1 + 3 = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "−1", op: "+", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "sign", value: "+1" },
                { name: "total", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mul = 3 × 2 = 6",
          body:
            "`mul` becomes `3!/1! = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "mul", value: "6", state: "active" }] },
          ],
        },
        {
          title: "i = 1: subtract 6",
          body:
            "1 is odd: `total = 2 - 6 = -4`.\n\nIn the code `% MOD` runs after every term, so a negative total is wrapped into `[0, MOD)` - here `1000000003`. The trace keeps small signed values for readability; the final result is the same.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the modulo is safe",
            text: "Addition and subtraction commute with the modulo, so reducing every step gives the same answer as reducing once at the end.",
          },
          visual: [
            { kind: "calc", left: "2", op: "−", right: "6", result: "−4" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "sign", value: "−1" },
                { name: "total", value: "−4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: add 6, total = 2",
          body:
            "0 is even: `total = -4 + 6 = 2`. The final `mul` update multiplies by 0 and is never used again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "−4", op: "+", right: "6", result: "2" },
            {
              kind: "hash",
              label: "terms of D(3)",
              entries: [
                { key: "i = 3", value: "−1" },
                { key: "i = 2", value: "+3" },
                { key: "i = 1", value: "−6" },
                { key: "i = 0", value: "+6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return total = 2",
          body:
            "The alternating sum is `-1 + 3 - 6 + 6 = 2` - the number of derangements of three elements.\n\nThe loop touches each `i` once, so this is O(n) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "derangement-recurrence",
      name: "Derangement recurrence",
      tagline: "Element i has i-1 partners; each choice splits into a swap or a smaller derangement.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n == 0: return 1",
        "prev2, prev1 = 1, 0            # D(0), D(1)",
        "for i in 2..n:",
        "    cur = (i - 1) * (prev1 + prev2)",
        "    prev2, prev1 = prev1, cur",
        "return prev1",
      ],
      code: `def find_derangement(n):
    MOD = 10**9 + 7
    if n == 0:
        return 1
    prev2, prev1 = 1, 0
    for i in range(2, n + 1):
        cur = (i - 1) * (prev1 + prev2) % MOD
        prev2, prev1 = prev1, cur
    return prev1`,
      steps: [
        {
          title: "The last element picks a partner",
          body:
            "Element `i` cannot stay home, so it must land in one of the first `i - 1` positions: `i - 1` choices. Say it lands where element `x` was.\n\nThen either `x` moves into position `i` - the two just swap and `i - 2` elements remain to derange, `D(i-2)` ways - or `x` refuses position `i`, and the remaining `i - 1` elements must avoid their spots, `D(i-1)` ways.\n\nSo `D(i) = (i - 1) · (D(i-1) + D(i-2))`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "positions", values: [1, 2, 3], indexLabels: [1, 2, 3] },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Base cases: D(0) = 1, D(1) = 0",
          body:
            "The empty array has exactly one permutation - the empty one - and it trivially has no fixed point, so `D(0) = 1`. A single element can only stay put, so `D(1) = 0`.\n\nThese seed `prev2` and `prev1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "base cases",
              entries: [
                { key: "D(0)", value: "1", state: "found" },
                { key: "D(1)", value: "0", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "prev2", value: "1" }, { name: "prev1", value: "0" }] },
          ],
        },
        {
          title: "i = 2: D(1) + D(0) = 1",
          body:
            "`prev1` holds D(1) = 0 and `prev2` holds D(0) = 1 - add them first: `0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "prev2", value: "1" }, { name: "prev1", value: "0" }] },
          ],
        },
        {
          title: "Shift: D(2) = 1",
          body:
            "Multiply by `i - 1 = 1`: `cur = 1`. Then the shift `prev2, prev1 = prev1, cur` stores it - D(2) = 1, and indeed [2, 1] is the only derangement of two elements.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "prev2", value: "0", state: "muted" }, { name: "prev1", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 3: D(2) + D(1) = 1",
          body:
            "Now `prev1 = 1` (D(2)) and `prev2 = 0` (D(1)): the sum is `1 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "prev2", value: "0" }, { name: "prev1", value: "1" }] },
          ],
        },
        {
          title: "Shift: D(3) = 2",
          body:
            "Multiply by `i - 1 = 2`: `cur = 2 × 1 = 2`, and the shift stores it in `prev1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "prev2", value: "1", state: "muted" }, { name: "prev1", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return D(3) = 2",
          body:
            "The loop ends and `prev1` holds D(3) = 2, matching `[2, 3, 1]` and `[3, 1, 2]`.\n\nOnly two numbers are ever kept, so this is O(n) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
