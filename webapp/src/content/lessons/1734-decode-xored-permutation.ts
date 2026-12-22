import type { Lesson } from "../../lib/types";

export const decodeXORedPermutation: Lesson = {
  question: 1734,
  statement:
    "`perm` is a permutation of the integers `1..n` (where `n` is odd). It was encoded into `encoded`, of length `n - 1`, with `encoded[i] = perm[i] XOR perm[i + 1]`. Given `encoded`, reconstruct and return the original permutation `perm`.",
  example: {
    input: "encoded = [3, 1]",
    output: "[1, 2, 3]",
    explanation: "n = 3, and 1 XOR 2 = 3, 2 XOR 3 = 1.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "try-every-first",
      name: "Try every first value",
      tagline:
        "perm[0] must be one of 1..n - guess it, rebuild, and keep the guess that produces a real permutation.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "def decode(encoded):",
        "    n = len(encoded) + 1",
        "    for first in 1..n:",
        "        perm = [first]",
        "        for x in encoded:",
        "            perm.append(perm[-1] ^ x)",
        "        if sorted(perm) == [1..n]:",
        "            return perm",
        "    return []",
      ],
      code: `def decode(encoded):
    n = len(encoded) + 1
    for first in range(1, n + 1):
        perm = [first]
        for x in encoded:
            perm.append(perm[-1] ^ x)
        if sorted(perm) == list(range(1, n + 1)):
            return perm
    return []`,
      steps: [
        {
          title: "n = len(encoded) + 1 = 3",
          body:
            "`perm` has one more element than `encoded`. With `encoded = [3, 1]`, `n = 3`, so `perm` is some order of `{1, 2, 3}`.\n\nThat means the first element can only be 1, 2 or 3 - three guesses to try.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "array", label: "encoded", values: [3, 1] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "first can be", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "Try first = 1",
          body:
            "Start the chain with the guessed value: `perm = [1]`. Everything after it is forced, because each `encoded[i]` links two neighbours.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm (building)",
              values: [1],
              pointers: [{ name: "first", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "guess", value: "1", state: "active" }],
            },
          ],
        },
        {
          title: "x = 3 → 1 ^ 3 = 2",
          body:
            "XOR is its own inverse: from `encoded[0] = perm[0] ^ perm[1]` we get `perm[1] = perm[0] ^ encoded[0]`.\n\n`1 ^ 3 = 2`, so append 2.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "encoded", values: [3, 1], states: { 0: "active" } },
            { kind: "calc", label: "perm[-1] ^ x", left: "1", op: "^", right: "3", result: "2" },
            { kind: "array", label: "perm", values: [1, 2], states: { 1: "active" } },
          ],
        },
        {
          title: "x = 1 → 2 ^ 1 = 3",
          body:
            "Second link: `perm[2] = perm[1] ^ encoded[1] = 2 ^ 1 = 3`.\n\nThe chain is complete: `[1, 2, 3]`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "encoded", values: [3, 1], states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "perm[-1] ^ x", left: "2", op: "^", right: "1", result: "3" },
            { kind: "array", label: "perm", values: [1, 2, 3], states: { 0: "found", 1: "found", 2: "active" } },
          ],
        },
        {
          title: "Validate the guess",
          body:
            "`sorted([1, 2, 3]) == [1, 2, 3]` - every value from 1 to n appears exactly once, so this guess is correct.\n\nIf we had started with `first = 2`, the chain would be `[2, 1, 0]`: 0 is outside `1..3`, the check fails, and the loop moves to the next guess. The problem guarantees the answer is unique, so exactly one start survives.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm (first = 1)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "sorted → [1, 2, 3] ✓",
            },
            {
              kind: "array",
              label: "perm (first = 2)",
              values: [2, 1, 0],
              states: { 2: "out" },
              caption: "0 is outside 1..3 - rejected",
            },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "The first valid reconstruction is returned immediately. Trying every start costs `O(n² log n)` with the sort inside the loop - correct, but we can do much better.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "the only valid reconstruction" },
          ],
        },
      ],
    },
    {
      id: "xor-total-walk-back",
      name: "XOR everything, walk back",
      tagline:
        "The XOR of 1..n is the XOR of all perm elements - cancel the known tail to get the last value.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "def decode(encoded):",
        "    n = len(encoded) + 1",
        "    total = xor of 1..n",
        "    rest = xor of encoded[0], encoded[2], ...",
        "    perm = [0] * n",
        "    perm[n-1] = total ^ rest",
        "    for i from n-2 down to 0:",
        "        perm[i] = perm[i+1] ^ encoded[i]",
        "    return perm",
      ],
      code: `def decode(encoded):
    n = len(encoded) + 1
    total = 0
    for x in range(1, n + 1):
        total ^= x
    rest = 0
    for i in range(0, len(encoded), 2):
        rest ^= encoded[i]
    perm = [0] * n
    perm[-1] = total ^ rest
    for i in range(n - 2, -1, -1):
        perm[i] = perm[i + 1] ^ encoded[i]
    return perm`,
      steps: [
        {
          title: "total = 1 ^ 2 ^ 3 = 0",
          body:
            "`perm` contains exactly the numbers `1..n`, so XORing every element of `perm` gives the same value as XORing `1..n` - just in a different order.\n\nCompute that total once: `1 ^ 2 ^ 3 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "total", left: "1 ^ 2", op: "^", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "rest = encoded[0] ^ encoded[2] ^ ...",
          body:
            "XORing all of `encoded` telescopes to `perm[0] ^ perm[n-1]` - not useful. But taking only the even indexes pairs each element exactly once: `(perm[0]^perm[1]) ^ (perm[2]^perm[3]) ^ ...` = `perm[0] ^ ... ^ perm[n-2]`.\n\nWith n = 3 there is a single even index: `rest = encoded[0] = 3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [3, 1],
              states: { 0: "active", 1: "muted" },
              caption: "even indexes are consumed",
            },
            { kind: "vars", items: [{ name: "rest", value: "3", state: "active" }] },
          ],
        },
        {
          title: "last = total ^ rest = 0 ^ 3 = 3",
          body:
            "XOR the tail out of the total: every element cancels except `perm[n-1]`.\n\n`0 ^ 3 = 3`, so `perm[2] = 3` - the only value we know so far.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "3", result: "3" },
            {
              kind: "array",
              label: "perm",
              values: ["·", "·", 3],
              states: { 2: "found" },
              caption: "· = not known yet",
            },
          ],
        },
        {
          title: "i = 1: perm[1] = 3 ^ 1 = 2",
          body:
            "Now walk backwards using the same identity: `perm[i] = perm[i+1] ^ encoded[i]`.\n\n`3 ^ 1 = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "^", right: "1", result: "2" },
            {
              kind: "array",
              label: "perm",
              values: ["·", 2, 3],
              states: { 1: "active", 2: "found" },
            },
            { kind: "array", label: "encoded", values: [3, 1], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 0: perm[0] = 2 ^ 3 = 1",
          body:
            "One more step: `perm[0] = perm[1] ^ encoded[0] = 2 ^ 3 = 1`.\n\nThe array is fully filled: `[1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "Three linear passes - build `total`, collect `rest`, then fill `perm` - and only a few integers of extra memory. `O(n)` time, `O(1)` extra space.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "find-first-walk-forward",
      name: "Find the first, walk forward",
      tagline:
        "The same cancellation on the odd indexes gives perm[0] - then simply prefix-XOR to the end.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "def decode(encoded):",
        "    n = len(encoded) + 1",
        "    total = xor of 1..n",
        "    rest = xor of encoded[1], encoded[3], ...",
        "    perm = [total ^ rest]        # the first element",
        "    for x in encoded:",
        "        perm.append(perm[-1] ^ x)",
        "    return perm",
      ],
      code: `def decode(encoded):
    n = len(encoded) + 1
    total = 0
    for x in range(1, n + 1):
        total ^= x
    rest = 0
    for i in range(1, len(encoded), 2):
        rest ^= encoded[i]
    perm = [total ^ rest]
    for x in encoded:
        perm.append(perm[-1] ^ x)
    return perm`,
      steps: [
        {
          title: "total = 1 ^ 2 ^ 3 = 0",
          body:
            "Same invariant as before: XOR of all `perm` elements equals XOR of `1..n`, because `perm` is just `1..n` shuffled.\n\n`1 ^ 2 ^ 3 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "total", left: "1 ^ 2", op: "^", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "rest = encoded[1] ^ encoded[3] ^ ...",
          body:
            "This time take the odd indexes: `(perm[1]^perm[2]) ^ (perm[3]^perm[4]) ^ ...` covers `perm[1]` through `perm[n-1]` exactly.\n\nWith n = 3: `rest = encoded[1] = 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: [3, 1],
              states: { 0: "muted", 1: "active" },
              caption: "odd indexes are consumed",
            },
            { kind: "vars", items: [{ name: "rest", value: "1", state: "active" }] },
          ],
        },
        {
          title: "first = total ^ rest = 0 ^ 1 = 1",
          body:
            "Everything except `perm[0]` cancels, leaving the first element: `0 ^ 1 = 1`.\n\nNow the rest is a plain prefix XOR - no index arithmetic needed.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            { kind: "array", label: "perm", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 3 → 1 ^ 3 = 2",
          body:
            "For each `x` in `encoded`, append `perm[-1] ^ x`.\n\nFirst link: `1 ^ 3 = 2`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            { kind: "array", label: "perm", values: [1, 2], states: { 0: "found", 1: "active" } },
            { kind: "array", label: "encoded", values: [3, 1], states: { 0: "active" } },
          ],
        },
        {
          title: "x = 1 → 2 ^ 1 = 3",
          body:
            "Second link: `2 ^ 1 = 3`. The permutation is complete: `[1, 2, 3]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "^", right: "1", result: "3" },
            { kind: "array", label: "perm", values: [1, 2, 3], states: { 0: "found", 1: "found", 2: "active" } },
            { kind: "array", label: "encoded", values: [3, 1], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Return [1, 2, 3]",
          body:
            "One pass to compute `total`, one to compute `rest`, one to build the answer - all linear, with a single growing list. This is the cleanest form of the XOR trick.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[1, 2, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
