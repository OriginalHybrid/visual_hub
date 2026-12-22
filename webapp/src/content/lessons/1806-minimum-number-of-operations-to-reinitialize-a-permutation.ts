import type { Lesson } from "../../lib/types";

export const minOperationsToReinitializeAPermutation: Lesson = {
  question: 1806,
  statement:
    "You are given an even integer `n` and the identity permutation `perm = [0, 1, ..., n-1]`. One operation replaces `perm` with `arr`, where `arr[i] = perm[i/2]` for even `i` and `arr[i] = perm[n/2 + (i-1)/2]` for odd `i`. Return the minimum non-zero number of operations needed for `perm` to become the identity again.",
  example: {
    input: "n = 4",
    output: "2",
    explanation: "[0,1,2,3] → [0,2,1,3] → [0,1,2,3]. For n = 2, one operation already maps [0,1] back to itself.",
  },
  tags: ["Array", "Math", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the permutation",
      tagline: "Do exactly what the statement says: rebuild the array, count operations, stop when it is the identity again.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "perm = [0, 1, ..., n-1]",
        "ops = 0",
        "while True:",
        "    arr = [0] * n",
        "    for i in range(n):",
        "        if i is even:",
        "            arr[i] = perm[i // 2]",
        "        else:",
        "            arr[i] = perm[n // 2 + (i - 1) // 2]",
        "    perm = arr",
        "    ops += 1",
        "    if perm == [0, 1, ..., n-1]:",
        "        return ops",
      ],
      code: `def reinitialize_permutation(n):
    perm = list(range(n))
    ops = 0
    while True:
        arr = [0] * n
        for i in range(n):
            if i % 2 == 0:
                arr[i] = perm[i // 2]
            else:
                arr[i] = perm[n // 2 + (i - 1) // 2]
        perm = arr
        ops += 1
        if perm == list(range(n)):
            return ops`,
      steps: [
        {
          title: "Start from the identity",
          body:
            "`perm` begins as `[0, 1, 2, 3]` for `n = 4` - every value sits at its own index. `ops` counts how many shuffles we have applied.\n\nKeep shuffling until `perm` equals that identity again, then return the count.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "perm", values: [0, 1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: even → copy perm[0]",
          body:
            "The new array starts as four empty slots. For the even index `i = 0` the rule is `arr[i] = perm[i // 2]`, so `arr[0] = perm[0] = 0`.\n\nEven positions read the first half of `perm`, in order.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "source", index: 0 }],
            },
            {
              kind: "array",
              label: "arr",
              values: ["·", "·", "·", "·"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "slot", value: "even" },
              ],
            },
          ],
        },
        {
          title: "i = 1: odd → copy perm[2]",
          body:
            "Odd positions read the second half: `arr[i] = perm[n/2 + (i-1)/2]`. At `i = 1` the source index is `2 + 0 = 2`, so `arr[1] = perm[2] = 2`.\n\nIndex 1 skips the whole first half and lands on 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "source", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, "·", "·", "·"],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "source index = n/2 + (i−1)/2",
              left: "2",
              op: "+",
              right: "0",
              result: "2",
            },
          ],
        },
        {
          title: "i = 2: even → copy perm[1]",
          body:
            "`arr[2] = perm[2 // 2] = perm[1] = 1`. The value 1 slides from index 1 to index 2.\n\nThe first half of `perm` is being dealt into the even slots.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "source", index: 1 }],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 2, "·", "·"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "i = 3: odd → copy perm[3]",
          body:
            "`arr[3] = perm[2 + 1] = perm[3] = 3`. The last slot fills, so the first operation produced `arr = [0, 2, 1, 3]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 1, 2, 3],
              states: { 3: "active" },
              pointers: [{ name: "source", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, "·"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "perm = [0, 2, 1, 3], ops = 1",
          body:
            "The new array replaces `perm` and `ops` becomes 1.\n\nNotice what the shuffle did: 2 and 1 traded places, while 0 and 3 stayed put.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 2, 1, 3],
              states: { 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "1" },
                { name: "perm", value: "[0, 2, 1, 3]" },
              ],
            },
          ],
        },
        {
          title: "Not the identity → loop again",
          body:
            "`[0, 2, 1, 3]` is not `[0, 1, 2, 3]`, so the `while` loop runs another pass.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 2, 1, 3],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "perm == identity?", value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "Pass 2: even slots",
          body:
            "Apply the same routing to `[0, 2, 1, 3]`: `arr[0] = perm[0] = 0` and `arr[2] = perm[1] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 2, 1, 3],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "arr",
              values: [0, "·", 2, "·"],
              states: { 0: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Pass 2: odd slots",
          body:
            "`arr[1] = perm[2] = 1` and `arr[3] = perm[3] = 3`, so `arr = [0, 1, 2, 3]`.\n\nThe values crossed back - the second pass undid the first.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 2, 1, 3],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 2, 3],
              states: { 1: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Identity → return 2",
          body:
            "`perm` equals `[0, 1, 2, 3]` again, so the loop stops and returns `ops = 2`.\n\nFor `n = 2`: `[0, 1]` becomes `[perm[0], perm[1]] = [0, 1]`, so the answer there is 1.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "two operations for n = 4",
            },
          ],
        },
      ],
    },
    {
      id: "follow-one-element",
      name: "Follow one element",
      tagline: "Positions 0 and n−1 never move, and everything else cycles - so chase element 1 until it comes home.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 1                # position of the element we follow",
        "ops = 0",
        "while True:",
        "    if i < n // 2:",
        "        i = 2 * i                    # first half → even slot",
        "    else:",
        "        i = 2 * i - n + 1            # second half → odd slot",
        "    ops += 1",
        "    if i == 1:",
        "        return ops",
      ],
      code: `def reinitialize_permutation(n):
    i, ops = 1, 0
    while True:
        if i < n // 2:
            i = 2 * i
        else:
            i = 2 * i - n + 1
        ops += 1
        if i == 1:
            return ops`,
      steps: [
        {
          title: "0 and n−1 never move",
          body:
            "Index 0 is even and copies `perm[0]`; index `n-1` is odd and copies `perm[n-1]`. Both are pinned forever.\n\nEverything else cycles, so follow the element that starts at position 1. All cycle lengths divide the length of 1's cycle, so when it comes home the whole permutation does too.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
              caption: "only the middle positions actually move",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check: 1 < n/2?",
          body:
            "Where does position 1 go? If `i < n/2` the element lands in an even slot: `arr[2i] = perm[i]`, so the new position is `2i`.\n\nTest the condition first: `1 < 2` is True, so take the if branch.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Move: i = 2 × 1 = 2",
          body:
            "The element at position 1 is copied to position 2 by the next operation. Set `i = 2` and count it: `ops = 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 1: "out", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "1 → 2", tone: "amber" }],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ops", value: "1" }] },
          ],
        },
        {
          title: "Check: 2 < n/2?",
          body:
            "Now `i = 2`: `2 < 2` is False, so the element goes to an odd slot instead: `arr[2(i − n/2) + 1] = perm[i]`, which simplifies to `2i − n + 1`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "Move: i = 2×2 − 4 + 1 = 1",
          body:
            "`2i − n + 1 = 4 − 4 + 1 = 1`: position 2 sends the element to position 1.\n\nAfter 2 operations it is home.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 1: "active", 2: "out" },
              connectors: [{ from: 2, to: 1, label: "2 → 1", tone: "amber" }],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "i = 2i − n + 1",
              left: "4 − 4",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "ops", value: "2" }] },
          ],
        },
        {
          title: "Cycle closed → return 2",
          body:
            "`i == 1` is True, so the loop stops and returns `ops = 2`.\n\nNo array was ever rebuilt - just one index chased around its cycle.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "n = 4 · O(n) time, O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "order-of-two",
      name: "Order of 2 (mod n−1)",
      tagline: "On the middle positions the shuffle is just i → 2i mod (n−1) - the answer is the multiplicative order of 2.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if n == 2:",
        "    return 1              # n - 1 = 1: nothing to cycle through",
        "i = 1",
        "ops = 0",
        "while True:",
        "    i = (2 * i) % (n - 1)",
        "    ops += 1",
        "    if i == 1:",
        "        return ops",
      ],
      code: `def reinitialize_permutation(n):
    if n == 2:
        return 1
    i, ops = 1, 0
    while True:
        i = (2 * i) % (n - 1)
        ops += 1
        if i == 1:
            return ops`,
      steps: [
        {
          title: "Why modulo n−1?",
          body:
            "For a middle position `i` (1 ≤ i ≤ n−2), the two cases `2i` and `2i − n + 1` are the same number modulo `n−1`. Positions 0 and n−1 are fixed, so the shuffle is simply `i → 2i mod (n−1)`.\n\nTake `n = 6`: `m = 5`, and start at `i = 1`. (`n = 2` is special - `m = 1` - so the code returns 1 immediately.)",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "active", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
              caption: "0 and n−1 are fixed; 1 … n−2 cycle",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "n − 1", value: "5" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2×1 mod 5 = 2",
          body:
            "Multiply, then reduce: `2 × 1 = 2`, and `2 mod 5 = 2`. `ops = 1`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "2", op: "mod", right: "5", result: "2" },
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "out", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "1 → 2", tone: "amber" }],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "1" }] },
          ],
        },
        {
          title: "i = 2×2 mod 5 = 4",
          body:
            "`2 × 2 = 4`, still below 5, so `4 mod 5 = 4`. `ops = 2`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "4", op: "mod", right: "5", result: "4" },
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "out", 2: "out", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "2 → 4", tone: "amber" }],
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "2" }] },
          ],
        },
        {
          title: "i = 2×4 mod 5 = 3",
          body:
            "`2 × 4 = 8` - too big for `m = 5` - so wrap around: `8 mod 5 = 3`. The element jumps past the end back into the middle. `ops = 3`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", left: "8", op: "mod", right: "5", result: "3" },
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "out", 2: "out", 3: "active", 4: "out" },
              connectors: [{ from: 4, to: 3, label: "4 → 3", tone: "amber" }],
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "3" }] },
          ],
        },
        {
          title: "i = 2×3 mod 5 = 1",
          body:
            "`2 × 3 = 6`, and `6 mod 5 = 1`: back at the start after 4 operations.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "6", op: "mod", right: "5", result: "1" },
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "found", 2: "out", 3: "out", 4: "out" },
              connectors: [{ from: 3, to: 1, label: "3 → 1", tone: "mint" }],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "4" }] },
          ],
        },
        {
          title: "Order of 2 → return 4",
          body:
            "`i == 1`, so return `ops = 4`. The cycle length is the smallest `k` with `2^k ≡ 1 (mod n−1)` - the multiplicative order of 2.\n\nCheck: `n = 4` gives `2^2 ≡ 1 (mod 3)` → 2, and `n = 6` gives `2^4 ≡ 1 (mod 5)` → 4.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "the order of 2 modulo 5",
            },
          ],
        },
      ],
    },
  ],
};
