import type { Lesson } from "../../lib/types";

export const beautifulArray: Lesson = {
  question: 932,
  statement:
    "An array `nums` of length `n` is beautiful if it is a permutation of `[1, n]` and for every `i < k < j` it is **not** true that `nums[k] * 2 == nums[i] + nums[j]`. Given `n`, return any beautiful array of length `n`.",
  example: {
    input: "n = 4",
    output: "[2, 1, 4, 3]",
    explanation:
      "One valid answer. Check both middles: 2·1 = 2, never equal to 2+4 = 6 or 2+3 = 5; 2·4 = 8, never equal to 2+3 = 5 or 1+3 = 4. LeetCode accepts any valid permutation.",
  },
  tags: ["Array", "Divide and Conquer", "Math"],
  approaches: [
    {
      id: "try-every-permutation",
      name: "Try every permutation",
      tagline: "Enumerate all n! orders and keep the first one with no bad triple.",
      time: "O(n! · n³)",
      space: "O(n)",
      pseudocode: [
        "for perm in permutations(1..n):",
        "    for every triple i < k < j:",
        "        if perm[k] * 2 == perm[i] + perm[j]:",
        "            reject perm",
        "    keep perm if no triple rejected it",
        "return the first kept perm",
      ],
      code: `from itertools import permutations

def is_beautiful(a):
    for i in range(len(a)):
        for k in range(i + 1, len(a)):
            for j in range(k + 1, len(a)):
                if a[k] * 2 == a[i] + a[j]:
                    return False
    return True

def beautiful_array(n):
    for perm in permutations(range(1, n + 1)):
        if is_beautiful(perm):
            return list(perm)`,
      steps: [
        {
          title: "24 candidates for n = 4",
          body:
            "Every permutation of `1..4` is a candidate - that is `4! = 24` arrays. Start with the first in lexicographic order, `[1, 2, 3, 4]`.\n\nThe checker will test every triple `i < k < j`: is the middle value exactly the average of the two ends?",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            { kind: "array", label: "perm", values: [1, 2, 3, 4] },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "24" },
                { name: "current", value: "[1, 2, 3, 4]" },
              ],
            },
          ],
        },
        {
          title: "Triple 1, 2, 3: add both sides",
          body:
            "Take `i = 0`, `k = 1`, `j = 2`: the values are 1, 2 and 3. Before judging anything, compute both sides of the test: `2 × 2 = 4` and `1 + 3 = 4`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
                { name: "j", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "4 = 4 → reject",
          body:
            "Both sides are 4: the middle value 2 is exactly the average of 1 and 3, so `[1, 2, 3, 4]` is not beautiful. Drop it and move to the next permutation, `[1, 2, 4, 3]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "out", 2: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 2, label: "rejected", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "verdict", value: "reject", state: "muted" },
                { name: "next", value: "[1, 2, 4, 3]" },
              ],
            },
          ],
        },
        {
          title: "[1, 2, 4, 3]: first triple passes",
          body:
            "The next candidate is `[1, 2, 4, 3]`. Its first triple is 1, 2, 4: `2 × 2 = 4` but `1 + 4 = 5` - different, so this triple is fine. Then `j` slides to 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3],
              states: { 0: "active", 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
                { name: "j", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 4", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "But 1, 2, 3 fails → reject",
          body:
            "With `j = 3` the ends are 1 and 3: `2 × 2 = 4` and `1 + 3 = 4`. Equal again - `[1, 2, 4, 3]` is rejected too, and the next candidate is `[1, 3, 2, 4]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
                { name: "j", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "verdict", value: "reject", state: "muted" },
                { name: "next", value: "[1, 3, 2, 4]" },
              ],
            },
          ],
        },
        {
          title: "[1, 3, 2, 4]: k = 1, j = 2",
          body:
            "Now test `[1, 3, 2, 4]`. Middle is 3: `2 × 3 = 6`, ends are 1 and 2: `1 + 2 = 3`. Not equal - this triple survives.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2, 4],
              states: { 0: "active", 1: "compare", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
                { name: "j", index: 2, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "k = 1, j = 3: 6 ≠ 5",
          body:
            "Slide `j` to 3: the ends are 1 and 4, so `1 + 4 = 5`, still not 6. The middle 3 is never the average of the ends.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2, 4],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
                { name: "j", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 4", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "k = 2: the last two triples",
          body:
            "`i = 0, k = 2, j = 3`: `2 × 2 = 4` against `1 + 4 = 5`. Then `i = 1, k = 2, j = 3`: `2 × 2 = 4` against `3 + 4 = 7`. Both pass - every triple of the permutation has been checked.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2, 4],
              states: { 0: "active", 1: "visited", 2: "compare", 3: "active" },
              pointers: [
                { name: "k", index: 2, tone: "mint" },
                { name: "j", index: 3, tone: "muted" },
              ],
              connectors: [{ from: 1, to: 3, label: "3 + 4", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "2×2 vs 1+4", value: "4 ≠ 5" },
                { name: "2×2 vs 3+4", value: "4 ≠ 7" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 3, 2, 4]",
          body:
            "The first surviving permutation is `[1, 3, 2, 4]`. LeetCode accepts any beautiful array - the canonical example `[2, 1, 4, 3]` is equally valid.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 3, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 2, 4]", sub: "first valid permutation" },
          ],
        },
      ],
    },
    {
      id: "divide-odds-evens",
      name: "Divide into odds and evens",
      tagline: "Put every odd number first, then every even. Each half is a smaller beautiful array in disguise.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if n == 1: return [1]",
        "half_odd  = beautiful((n + 1) // 2)",
        "odds  = [2*x - 1 for x in half_odd]",
        "half_even = beautiful(n // 2)",
        "evens = [2*x for x in half_even]",
        "return odds + evens",
      ],
      code: `def beautiful_array(n):
    if n == 1:
        return [1]
    odds = [2 * x - 1 for x in beautiful_array((n + 1) // 2)]
    evens = [2 * x for x in beautiful_array(n // 2)]
    return odds + evens`,
      steps: [
        {
          title: "Base case: n = 1",
          body:
            "The recursion halves `n` until it reaches 1, where the answer is simply `[1]` - one element can never contain a bad triple.\n\nEach level above will map this result to odd numbers, then to even numbers.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "beautiful_array(1)", args: "n = 1", state: "active" },
                { name: "beautiful_array(2)", args: "n = 2", state: "waiting" },
                { name: "beautiful_array(4)", args: "n = 4", state: "waiting" },
              ],
            },
            { kind: "array", label: "returned", values: [1] },
          ],
        },
        {
          title: "n = 2: odds = 2·1 − 1 = 1",
          body:
            "Unwind one level: `n = 2` needs `(2 + 1) // 2 = 1` odd number. Map the base result to odds with `2x − 1`: `2 × 1 − 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "half_odd",
              values: [1],
              states: { 0: "compare" },
              caption: "beautiful(1)",
            },
            { kind: "calc", left: "2 × 1", op: "−", right: "1", result: "1" },
            { kind: "array", label: "odds", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "n = 2: evens = 2·1 = 2",
          body:
            "Same input, even mapping `2x`: `2 × 1 = 2`. Both halves now exist - only now can they be joined.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "half_even",
              values: [1],
              states: { 0: "compare" },
              caption: "beautiful(1)",
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "array", label: "evens", values: [2], states: { 0: "active" } },
          ],
        },
        {
          title: "Join → [1, 2]",
          body:
            "`odds + evens = [1] + [2] = [1, 2]` - beautiful for `n = 2`. This is what the parent call receives.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "beautiful(2)",
              values: [1, 2],
              states: { 0: "visited", 1: "active" },
            },
          ],
        },
        {
          title: "n = 4: odds from [1, 2]",
          body:
            "The top level needs `(4 + 1) // 2 = 2` odds and `4 // 2 = 2` evens, so it maps `[1, 2]` twice. Odds first: `2 × 1 − 1 = 1` and `2 × 2 − 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "half_odd",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
              caption: "beautiful(2)",
            },
            { kind: "calc", left: "2 × 1", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "2 × 2", op: "−", right: "1", result: "3" },
            { kind: "array", label: "odds", values: [1, 3], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "n = 4: evens from [1, 2]",
          body: "Now the even mapping on the same input: `2 × 1 = 2` and `2 × 2 = 4`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "half_even",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
              caption: "beautiful(2)",
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "array", label: "evens", values: [2, 4], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Join → [1, 3, 2, 4]",
          body:
            "`[1, 3] + [2, 4] = [1, 3, 2, 4]`. All odds first, then all evens - and every value of `1..4` appears exactly once.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "beautiful(4)",
              values: [1, 3, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
              window: { from: 0, to: 1 },
              caption: "odd block, then even block",
            },
          ],
        },
        {
          title: "Why a cross triple is impossible",
          body:
            "Take any `i < k < j`. If `nums[i]` and `nums[j]` have different parity, their sum is odd - but `2 × nums[k]` is always even, so it can never match.\n\nIf both ends are odd, all three values sit in the odd block and mapping `x → (x + 1) // 2` reduces the claim to the smaller beautiful array. Same for evens. Example: `1 + 4 = 5` is odd while `2 × 2 = 4` is even.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "beautiful(4)",
              values: [1, 3, 2, 4],
              states: { 0: "active", 2: "compare", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "1 + 4", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
          ],
        },
        {
          title: "Answer [1, 3, 2, 4]",
          body:
            "Each level does a linear pass over its own array and the sizes halve, so the total work is `O(n log n)`. Any beautiful array is accepted - `[2, 1, 4, 3]` from the example is just as valid.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "beautiful(4)",
              values: [1, 3, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 2, 4]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "grow-by-doubling",
      name: "Grow by doubling",
      tagline: "Start at [1] and double the array each round - odds first, evens second - until it is long enough.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = [1]",
        "while len(result) < n:",
        "    odds  = [2*x - 1 for x in result]",
        "    evens = [2*x for x in result]",
        "    result = odds + evens",
        "return [x for x in result if x <= n]",
      ],
      code: `def beautiful_array(n):
    result = [1]
    while len(result) < n:
        result = [x * 2 - 1 for x in result] + [x * 2 for x in result]
    return [x for x in result if x <= n]`,
      steps: [
        {
          title: "Start: result = [1]",
          body:
            "The iterative version keeps one beautiful array and doubles it. A single element is trivially beautiful, and `len(result) = 1 < 4`, so the loop runs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "result", values: [1] },
            {
              kind: "vars",
              items: [
                { name: "len", value: "1" },
                { name: "n", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Round 1: map 1 to odds and evens",
          body:
            "Each value `x` is mapped twice: `2x − 1` goes to the odd half, `2x` to the even half. For `x = 1`: `2 × 1 − 1 = 1` and `2 × 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "result", values: [1], states: { 0: "active" } },
            { kind: "calc", left: "2 × 1", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "Join → [1, 2]",
          body:
            "Odds first, evens second: `[1] + [2] = [1, 2]`. Still shorter than 4, so the loop runs again.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            { kind: "array", label: "result", values: [1, 2], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "len", value: "2" }] },
          ],
        },
        {
          title: "Round 2: [1, 2] → odds",
          body: "Map each value with `2x − 1`: `2 × 1 − 1 = 1`, `2 × 2 − 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "2 × 1", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "2 × 2", op: "−", right: "1", result: "3" },
            { kind: "array", label: "odds", values: [1, 3], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Round 2: [1, 2] → evens",
          body: "And with `2x`: `2 × 1 = 2`, `2 × 2 = 4`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "array", label: "evens", values: [2, 4], states: { 0: "active", 1: "active" } },
          ],
        },
        {
          title: "Join → [1, 3, 2, 4]",
          body:
            "`[1, 3] + [2, 4] = [1, 3, 2, 4]` - the same array the recursive version built, produced by one flat loop.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "len = 4 → stop",
          body: "`len(result) = 4` is not less than `n = 4`, so the while loop exits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 2, 4] },
            {
              kind: "vars",
              items: [
                { name: "len", value: "4" },
                { name: "n", value: "4" },
                { name: "loop", value: "stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Filter values ≤ n",
          body:
            "The doubling can overshoot: for `n = 5` the next round would give `[1, 5, 3, 7, 2, 6, 4, 8]`, which the filter trims to `[1, 5, 3, 2, 4]`. With `n = 4` nothing is removed.",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            { kind: "array", label: "result", values: [1, 3, 2, 4], caption: "all values ≤ 4" },
            { kind: "vars", items: [{ name: "removed", value: "0" }] },
          ],
        },
        {
          title: "Answer [1, 3, 2, 4]",
          body:
            "Each round copies the current array once and the sizes go `1, 2, 4, ...`, so the total is under `2n` - this is `O(n)`.",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 2, 4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
