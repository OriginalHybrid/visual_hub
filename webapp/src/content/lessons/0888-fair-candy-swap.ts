import type { Lesson } from "../../lib/types";

export const fairCandySwap: Lesson = {
  question: 888,
  statement:
    "Alice and Bob each have a box of candy bars, `aliceSizes` and `bobSizes`. They want to swap exactly one bar each so both boxes end up with the same total. Return `[a, b]` - the size Alice gives and the size Bob gives. Any valid answer is accepted.",
  example: {
    input: "aliceSizes = [1,1], bobSizes = [2,2]",
    output: "[1, 2]",
    explanation: "Alice gives a 1 and receives a 2: 2 − 1 + 2 = 3. Bob gives a 2 and receives a 1: 4 − 2 + 1 = 3. Both hold 3.",
  },
  tags: ["Array", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of candy bars and check whether that swap makes both boxes equal.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "sumA, sumB = sum(alice), sum(bob)",
        "for a in alice:",
        "    for b in bob:",
        "        if sumA - a + b == sumB - b + a:",
        "            return [a, b]",
        "return []",
      ],
      code: `def fair_candy_swap(alice, bob):
    sumA, sumB = sum(alice), sum(bob)
    for a in alice:
        for b in bob:
            if sumA - a + b == sumB - b + a:
                return [a, b]
    return []`,
      steps: [
        {
          title: "Totals first: 2 and 4",
          body:
            "A swap only moves candy between the boxes, so the grand total never changes: 2 + 4 = 6. A fair end state holds 3 in each box.\n\nBefore trying anything, compute the current totals: `sumA = 1 + 1 = 2`, `sumB = 2 + 2 = 4` - Bob starts 2 ahead.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "aliceSizes", values: [1, 1] },
            { kind: "array", label: "bobSizes", values: [2, 2] },
            {
              kind: "vars",
              label: "totals",
              items: [
                { name: "sumA", value: "1 + 1 = 2" },
                { name: "sumB", value: "2 + 2 = 4" },
                { name: "fair target", value: "(2 + 4) / 2 = 3" },
              ],
            },
          ],
        },
        {
          title: "Try a = 1, b = 2",
          body:
            "The outer loop picks `a = alice[0] = 1`; the inner loop picks `b = bob[0] = 2`. A swap means Alice loses `a` and gains `b`, while Bob loses `b` and gains `a`.\n\nCompute both resulting totals - the comparison comes only after this.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "aliceSizes",
              values: [1, 1],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "bobSizes",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "Alice after swap: 2 − 1 + 2", left: "2 − 1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "Bob after swap: 4 − 2 + 1", left: "4 − 2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "3 == 3 → return [1, 2]",
          body:
            "Both new totals are 3, so the equality holds and the swap is fair: return `[a, b] = [1, 2]`.\n\nIn the canonical example every pair matches because all candies are interchangeable. Usually the equality fails and the loops simply move on to the next pair.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "aliceSizes",
              values: [1, 1],
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "bobSizes",
              values: [2, 2],
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
                { name: "Alice", value: "3", state: "found" },
                { name: "Bob", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cost: m × n pairs",
          body:
            "Every combination is checked - 2 × 2 = 4 here, `m × n` in general - and each check is a handful of additions. No extra memory is used, but large boxes make this quadratic.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "2 × 2 = 4" },
                { name: "extra memory", value: "none" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "first fair pair" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "A fair swap always has the same candy difference - sort both boxes and hunt that difference with two pointers.",
      time: "O(m log m + n log n)",
      space: "O(m + n)",
      pseudocode: [
        "diff = (sumA - sumB) // 2",
        "A, B = sorted(alice), sorted(bob)",
        "i = j = 0",
        "while i < len(A) and j < len(B):",
        "    d = A[i] - B[j]",
        "    if d == diff: return [A[i], B[j]]",
        "    if d < diff: i += 1",
        "    else: j += 1",
        "return []",
      ],
      code: `def fair_candy_swap(alice, bob):
    diff = (sum(alice) - sum(bob)) // 2
    A, B = sorted(alice), sorted(bob)
    i = j = 0
    while i < len(A) and j < len(B):
        d = A[i] - B[j]
        if d == diff:
            return [A[i], B[j]]
        if d < diff:
            i += 1
        else:
            j += 1
    return []`,
      steps: [
        {
          title: "Every fair swap needs a − b = −1",
          body:
            "A fair swap means `sumA − a + b = sumB − b + a`, which rearranges to `2(a − b) = sumA − sumB`. So the difference between the two swapped bars is fixed: `diff = (2 − 4) // 2 = −1`.\n\nThe question becomes: which pair has exactly that difference?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "diff = (sumA − sumB) // 2", left: "2 − 4", op: "÷", right: "2", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "requirement", value: "a − b = diff" },
                { name: "diff", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Sort both boxes",
          body:
            "Sorted arrays line every value up in order: `A = [1, 1]` and `B = [2, 2]`. That order is what lets pointers discard values safely in the next steps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "A = sorted(alice)", values: [1, 1] },
            { kind: "array", label: "B = sorted(bob)", values: [2, 2] },
          ],
        },
        {
          title: "Pointers at 0 and 0",
          body:
            "`i` walks A, `j` walks B, and the candidate pair is `(A[i], B[j])`. Because both arrays are sorted, moving a pointer only ever increases the value it points at - that is the property the whole approach relies on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "A", values: [1, 1], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "B", values: [2, 2], pointers: [{ name: "j", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "Compute d = 1 − 2 = −1",
          body:
            "The while condition holds (0 < 2 and 0 < 2), so compute the difference of the current pair: `d = A[i] − B[j] = 1 − 2 = −1`.\n\nOnly now compare it with `diff`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "A",
              values: [1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "B",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "d = A[i] − B[j]", left: "1", op: "−", right: "2", result: "−1" },
          ],
        },
        {
          title: "d == diff → match",
          body:
            "`−1 == −1`: this pair has exactly the required difference, so no pointer needs to move.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why moving is safe",
            text:
              "If d < diff, A[i] is too small for every remaining B value, so i may advance. If d > diff, B[j] is too big for every remaining A value, so j may advance. Each move discards a full row or column.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "−1" },
                { name: "diff", value: "−1" },
                { name: "d == diff?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [A[i], B[j]] = [1, 2]",
          body:
            "Return the two candy sizes: `[1, 2]`. Sorting dominates the cost, the scan itself is linear.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "A", values: [1, 1], states: { 0: "found", 1: "muted" } },
            { kind: "array", label: "B", values: [2, 2], states: { 0: "found", 1: "muted" } },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(m log m + n log n) time" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set of the difference",
      tagline: "Store Alice's candies once, then every Bob candy needs a single O(1) lookup: does b + diff exist?",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "diff = (sum(alice) - sum(bob)) // 2",
        "have = set(alice)",
        "for b in bob:",
        "    a = b + diff",
        "    if a in have:",
        "        return [a, b]",
        "return []",
      ],
      code: `def fair_candy_swap(alice, bob):
    diff = (sum(alice) - sum(bob)) // 2
    have = set(alice)
    for b in bob:
        a = b + diff
        if a in have:
            return [a, b]
    return []`,
      steps: [
        {
          title: "Fix the needed difference: −1",
          body:
            "Same algebra as before: a fair swap needs `a − b = (sumA − sumB) / 2 = −1`. So for each bar `b` Bob could give, the only partner worth checking is `a = b + diff`.\n\nCompute `diff` once - after that, every `b` costs exactly one lookup.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "diff = (sumA − sumB) // 2", left: "2 − 4", op: "÷", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "for each b", value: "check a = b + diff" }] },
          ],
        },
        {
          title: "Put Alice's candies in a set",
          body:
            "`have = set(alice) = {1}`. A set answers \"is this exact value present?\" in O(1) on average - far cheaper than rescanning the array for every `b`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "have = set(alice)", entries: [{ key: "1", value: "present" }] },
            { kind: "vars", items: [{ name: "size", value: "1" }] },
          ],
        },
        {
          title: "b = 2 → needed a = 2 + (−1) = 1",
          body:
            "Take `b = bob[0] = 2`. The partner must satisfy `a − 2 = −1`, so `a = 2 + (−1) = 1`.\n\nCompute the needed value first - the lookup is the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bobSizes",
              values: [2, 2],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "calc", label: "a = b + diff", left: "2", op: "+", right: "−1", result: "1" },
          ],
        },
        {
          title: "Look 1 up: found",
          body:
            "`1 in have` → True, because 1 is in the set. That is the decision this computation enables.\n\nIf it had been missing, the loop would just try the next `b` - one cheap lookup each.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bobSizes",
              values: [2, 2],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "hash", label: "have", entries: [{ key: "1", value: "in set", state: "found" }] },
            { kind: "vars", items: [{ name: "1 in have?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Return [1, 2]",
          body:
            "Return `[a, b] = [1, 2]`. Building the set is O(m) and the loop is n lookups - O(m + n) time, O(m) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "[1, 2]", sub: "O(m + n) time · O(m) space" }],
        },
      ],
    },
  ],
};
