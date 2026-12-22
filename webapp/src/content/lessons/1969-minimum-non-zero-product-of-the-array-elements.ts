import type { Lesson } from "../../lib/types";

export const minimumNonZeroProduct: Lesson = {
  question: 1969,
  statement:
    "You are given a positive integer `p`. The array `nums` contains every integer from `1` to `2^p - 1` exactly once. In one operation, choose two elements and swap one bit between them: pick a bit position and exchange that bit's value in the two numbers. Return the minimum non-zero product of `nums` after any number of operations, modulo `10^9 + 7`.",
  example: {
    input: "p = 3",
    output: "1512",
    explanation:
      "Best array: [1,6,1,6,1,6,7] → 6 · 6 · 6 · 7 = 1512. (p = 1 → 1, p = 2 → 6.)",
  },
  tags: ["Math", "Bit Manipulation", "Greedy"],
  approaches: [
    {
      id: "brute-state-search",
      name: "Brute force",
      tagline: "Explore every array reachable by bit swaps and keep the smallest non-zero product.",
      time: "Exponential",
      space: "Exponential",
      pseudocode: [
        "def min_non_zero_product(p):",
        "    start = (1, 2, ..., 2^p - 1)",
        "    seen, todo, answer = {start}, [start], infinity",
        "    while todo:",
        "        nums = todo.pop()",
        "        answer = min(answer, product(nums) or infinity)",
        "        for each pair (i, j):",
        "            for each bit b:",
        "                if bit b differs in nums[i], nums[j]:",
        "                    swap bit b -> next state",
        "                    if next is new: add it to todo",
        "    return answer",
      ],
      code: `import math

def min_non_zero_product(p):
    start = tuple(range(1, 2 ** p))
    seen, todo, answer = {start}, [start], math.inf
    while todo:
        nums = todo.pop()
        answer = min(answer, math.prod(nums) or math.inf)
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                for bit in range(p):
                    if (nums[i] ^ nums[j]) >> bit & 1:
                        nxt = list(nums)
                        nxt[i] ^= 1 << bit
                        nxt[j] ^= 1 << bit
                        if tuple(nxt) not in seen:
                            seen.add(tuple(nxt))
                            todo.append(tuple(nxt))
    return answer`,
      steps: [
        {
          title: "Start: [1,2,...,7]",
          body:
            "For `p = 3` the array is every integer from 1 to 7. A state is just the current tuple, and the search keeps a stack of states that have not been visited yet.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              caption: "7 = 2³ - 1 numbers, product 5040",
            },
            { kind: "vars", items: [{ name: "p", value: "3" }] },
          ],
        },
        {
          title: "Score the start state",
          body:
            "Pop the first state and take its product: 1·2·3·4·5·6·7 = 5040. It becomes the best answer seen so far.\n\n`or math.inf` matters later: a zero product must never win.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "5040" },
                { name: "answer", value: "5040", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 ^ 5 = 111₂: all bits differ",
          body:
            "Any pair may exchange any bit position where they differ. In binary `2 = 010` and `5 = 101`, so XOR gives `111` - all three bit positions, 0, 1 and 2, are usable.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 1: "active", 4: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 1, to: 4, label: "2 ^ 5", tone: "amber" }],
              caption: "2 = 010 · 5 = 101",
            },
            { kind: "vars", items: [{ name: "2 ^ 5", value: "111₂", state: "active" }] },
          ],
        },
        {
          title: "Swap bit 2 (value 4)",
          body:
            "Bit 2 is worth 4. 5 has it and 2 does not, so the swap moves 4 from 5 to 2: `2 + 4 = 6` and `5 - 4 = 1`.\n\nThe new state is [1,6,3,4,1,6,7].",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 1: "active", 4: "compare" },
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            { kind: "calc", left: "5", op: "-", right: "4", result: "1" },
          ],
        },
        {
          title: "New state, product 3024",
          body:
            "Score it: 6·3·4·6·7 = 3024, lower than 5040, so `answer` shrinks.\n\nThe state is added to the stack only if it has not been seen before.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 3, 4, 1, 6, 7],
              states: { 1: "active", 4: "active" },
              caption: "product 3024",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "3024" },
                { name: "answer", value: "3024", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next swap: bits of 3 and 4",
          body:
            "`3 = 011` and `4 = 100` differ in all three bits. Take bit 1, worth 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 3, 4, 1, 6, 7],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 2, to: 3, label: "3 ^ 4", tone: "amber" }],
              caption: "3 = 011 · 4 = 100",
            },
            { kind: "vars", items: [{ name: "3 ^ 4", value: "111₂", state: "active" }] },
          ],
        },
        {
          title: "Swap bit 1 (value 2)",
          body:
            "3 has bit 1 and 4 does not, so 2 moves from 3 to 4: `3 - 2 = 1` and `4 + 2 = 6`.\n\nNow the array is [1,6,1,6,1,6,7].",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 3, 4, 1, 6, 7],
              states: { 2: "active", 3: "compare" },
            },
            { kind: "calc", left: "3", op: "-", right: "2", result: "1" },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Best so far: 1512",
          body:
            "Scoring [1,6,1,6,1,6,7] gives 6·6·6·7 = 1512 - the minimum that LeetCode expects for `p = 3`.\n\nThe search still keeps exploring, but nothing smaller is reachable.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 6, 1, 6, 7],
              states: { 1: "found", 3: "found", 5: "found", 6: "active" },
              caption: "product 1512",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "1512" },
                { name: "answer", value: "1512", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Zero products are skipped",
          body:
            "On another branch, swapping bit 2 between 2 and 4 turns 4 into 0: `4 - 4 = 0`. The product would be 0.\n\n`or math.inf` throws that away - we only want the minimum **non-zero** product.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (other branch)",
              values: [1, 6, 3, 0, 1, 6, 7],
              states: { 3: "out" },
              caption: "a zero appeared",
            },
            { kind: "calc", left: "4", op: "-", right: "4", result: "0", verdict: "too-small", verdictText: "product 0 - ignored" },
          ],
        },
        {
          title: "Return 1512",
          body:
            "When the stack empties, every reachable state has been scored - 42,875 of them for `p = 3` alone - and 1512 is the best.\n\nFor `p = 60` the state space is astronomically large, so this literal search is only a correctness check.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "1512", sub: "verified by exhaustive search for p = 3" },
          ],
        },
      ],
    },
    {
      id: "pair-extremes-linear",
      name: "Pair extremes + linear product",
      tagline: "Every pair x and 2^p - 1 - x can be pushed to (1, 2^p - 2); multiply the result by hand.",
      time: "O(2^p)",
      space: "O(1)",
      pseudocode: [
        "def min_non_zero_product(p):",
        "    top = 2^p - 1",
        "    pairs = 2^(p-1) - 1",
        "    result = top",
        "    repeat pairs times:",
        "        result = result * (top - 1) % MOD",
        "    return result",
      ],
      code: `MOD = 10 ** 9 + 7

def min_non_zero_product(p):
    top = 2 ** p - 1
    pairs = 2 ** (p - 1) - 1
    result = top % MOD
    for _ in range(pairs):
        result = result * (top - 1) % MOD
    return result`,
      steps: [
        {
          title: "p = 3 → top = 7",
          body:
            "The array holds 1 to `2^p - 1`, so the largest value is `top = 2³ - 1 = 7`.\n\nA swap keeps `x + y` unchanged, so the total sum is fixed - only how bits are distributed changes.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4, 5, 6, 7] },
            { kind: "vars", items: [{ name: "top", value: "7", state: "active" }] },
          ],
        },
        {
          title: "Pair each x with 7 − x",
          body:
            "Bits of `x` and `7 - x` are complementary, so a pair can exchange bits freely while keeping its sum. Take 2 and 5: `2 + 5 = 7`.\n\nThere are `(2^p - 2) / 2 = 2^(p-1) - 1 = 3` pairs; 7 is left alone.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "compare", 4: "active", 5: "compare", 6: "active" },
              connectors: [
                { from: 0, to: 5, label: "7", tone: "muted" },
                { from: 1, to: 4, label: "7", tone: "amber" },
                { from: 2, to: 3, label: "7", tone: "muted" },
              ],
            },
            { kind: "calc", label: "one pair", left: "2", op: "+", right: "5", result: "7" },
            { kind: "vars", items: [{ name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "Push every pair to (1, 6)",
          body:
            "For a fixed sum the product shrinks as the two factors move apart: `2 × 5 = 10` becomes `6 × 1 = 6`, and 0 is forbidden. So each pair ends as (1, 6) and the array becomes [1,6,1,6,1,6,7].",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 6, 1, 6, 1, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "5", result: "10" },
            { kind: "calc", left: "6", op: "×", right: "1", result: "6", verdict: "too-small", verdictText: "same sum 7, smaller product" },
          ],
        },
        {
          title: "result = top = 7",
          body:
            "The product is `(2^p - 1) × (2^p - 2)^(2^(p-1) - 1)`: one 7 and three 6s.\n\nThe loop starts from `result = 7` and multiplies by 6 exactly `pairs` times.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "result", value: "7", state: "active" }, { name: "factor", value: "6" }] }],
        },
        {
          title: "7 × 6 = 42",
          body: "First pass of the loop: `result = 7 × 6 = 42`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "7", op: "×", right: "6", result: "42" },
            { kind: "vars", items: [{ name: "result", value: "42", state: "active" }] },
          ],
        },
        {
          title: "42 × 6 = 252",
          body: "Second pass: `42 × 6 = 252`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "42", op: "×", right: "6", result: "252" },
            { kind: "vars", items: [{ name: "result", value: "252", state: "active" }] },
          ],
        },
        {
          title: "252 × 6 = 1512",
          body:
            "Third and last pass: `252 × 6 = 1512`. For `p = 3` nothing overflows, so the modulo never kicks in.\n\nFor `p = 60` the loop would run 2⁵⁹ - 1 times - far too slow, which the next approach fixes.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "252", op: "×", right: "6", result: "1512" },
            { kind: "answer", label: "return", value: "1512", sub: "O(2^p) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "fast-power",
      name: "Fast power",
      tagline: "Same formula, but exponentiate by squaring: read the exponent's bits instead of multiplying 2^p times.",
      time: "O(p)",
      space: "O(1)",
      pseudocode: [
        "def min_non_zero_product(p):",
        "    top = 2^p - 1",
        "    exp = 2^(p-1) - 1",
        "    base, result = top - 1, 1",
        "    while exp > 0:",
        "        if exp is odd:",
        "            result = result * base % MOD",
        "        base = base * base % MOD",
        "        exp = exp >> 1",
        "    return result * top % MOD",
      ],
      code: `MOD = 10 ** 9 + 7

def min_non_zero_product(p):
    top = 2 ** p - 1
    exp = 2 ** (p - 1) - 1
    base, result = (top - 1) % MOD, 1
    while exp:
        if exp & 1:
            result = result * base % MOD
        base = base * base % MOD
        exp >>= 1
    return result * top % MOD`,
      steps: [
        {
          title: "Setup: 6³ × 7",
          body:
            "For `p = 3`: `top = 7`, the exponent is `2^(p-1) - 1 = 3`, and we want `6³`. Binary exponentiation reads 3 = `11₂` from the bottom bit up.\n\n`base = 6` is the current power of 6, `result = 1` accumulates.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "top", value: "7" },
                { name: "exp", value: "3 = 11₂", state: "active" },
                { name: "base", value: "6" },
                { name: "result", value: "1" },
              ],
            },
            { kind: "array", label: "optimal nums", values: [1, 6, 1, 6, 1, 6, 7], caption: "product = 7 · 6³" },
          ],
        },
        {
          title: "exp = 3 is odd",
          body: "The lowest bit of 3 is 1 (`3 & 1 = 1`), so this bit of the exponent contributes `base` to the result.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "exp", value: "3 = 11₂", state: "active" },
                { name: "exp & 1", value: "1 → odd", state: "active" },
              ],
            },
          ],
        },
        {
          title: "result = 1 × 6 = 6",
          body: "Accumulate the current power: `result = 1 × 6 = 6`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "result", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Square the base: 6 × 6 = 36",
          body:
            "Move to the next bit: `base = 6² = 36`. Squaring once per bit keeps the work logarithmic.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "6", result: "36" },
            { kind: "vars", items: [{ name: "base", value: "36", state: "active" }] },
          ],
        },
        {
          title: "Shift the exponent: 3 → 1",
          body: "`exp >>= 1` drops the bit we just used: 3 = `11₂` becomes 1 = `1₂`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "exp", value: "1 = 1₂", state: "active" }] }],
        },
        {
          title: "exp = 1 is odd → multiply",
          body:
            "The last bit is 1 again, so add the current power: `result = 6 × 36 = 216`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "36", result: "216" },
            { kind: "vars", items: [{ name: "result", value: "216", state: "active" }] },
          ],
        },
        {
          title: "Square again: 36 × 36",
          body: "The code squares `base` unconditionally: `36 × 36 = 1296`. It will not be needed, but the work is O(1) per bit.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "36", op: "×", right: "36", result: "1296" },
            { kind: "vars", items: [{ name: "base", value: "1296", state: "active" }] },
          ],
        },
        {
          title: "Shift: 1 → 0, loop ends",
          body:
            "`exp = 0` stops the `while`. Each iteration halves the exponent, so there are at most `p - 1` iterations.\n\nIf `p = 1`, `exp` starts at 0 and the loop never runs - the answer is `top = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why the exponent is a run of ones",
            text: "2^(p-1) - 1 is p-1 one-bits, so binary exponentiation always takes exactly p-1 squarings - and the exponent itself never has to be materialized.",
          },
          visual: [{ kind: "vars", items: [{ name: "exp", value: "0", state: "muted" }, { name: "result", value: "216" }] }],
        },
        {
          title: "Return 216 × 7 = 1512",
          body:
            "Finally multiply by the unpaired maximum: `216 × 7 = 1512`, matching the exhaustive search.\n\nEverything is done modulo 10⁹ + 7, which is what keeps `p = 60` in range.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "216", op: "×", right: "7", result: "1512" },
            { kind: "answer", label: "return", value: "1512", sub: "O(p) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
