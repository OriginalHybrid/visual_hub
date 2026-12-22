import type { Lesson } from "../../lib/types";

export const complementOfBase10Integer: Lesson = {
  question: 1009,
  statement:
    "The complement of an integer flips every bit of its binary representation (`0 → 1`, `1 → 0`), ignoring leading zeros. Given `n`, return its complement as a base-10 integer. For example `5 = 101₂` becomes `010₂ = 2`.",
  example: {
    input: "n = 5",
    output: "2",
    explanation: "5 is 101 in binary; flipping the bits gives 010, which is 2.",
  },
  tags: ["Bit Manipulation", "Math"],
  approaches: [
    {
      id: "binary-string",
      name: "Flip the binary string",
      tagline: "Write n in binary, flip each character, parse the result back to base 10.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "bits = format(n, 'b')",
        "flipped = flip each character of bits",
        "return int(flipped, 2)",
      ],
      code: `def bitwise_complement(n):
    bits = format(n, "b")
    flipped = "".join("1" if b == "0" else "0" for b in bits)
    return int(flipped, 2)`,
      steps: [
        {
          title: "Write 5 in binary",
          body:
            "`5 = 4 + 1`, so `5 = 101₂`: three bits, highest first. The complement flips each of those bits - only the ones that exist, there is no padding to 32 bits.\n\n`format(5, 'b')` gives exactly `'101'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              caption: "bit 2 · bit 1 · bit 0",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Flip the top bit: 1 → 0",
          body:
            "Walk the characters left to right. For `b = '1'` compute the test first: `b == '0'` is False, so the else branch produces `'0'`.\n\nFlipped so far: `'0'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "'1'",
              op: "==",
              right: "'0'",
              result: "False",
              verdictText: "else branch → '0'",
            },
            {
              kind: "array",
              label: "flipped so far",
              chars: true,
              values: ["0"],
              indexLabels: [2],
            },
          ],
        },
        {
          title: "Flip the middle bit: 0 → 1",
          body:
            "For `b = '0'`: `b == '0'` is True, so the if branch produces `'1'`.\n\nFlipped so far: `'01'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              left: "'0'",
              op: "==",
              right: "'0'",
              result: "True",
              verdictText: "if branch → '1'",
            },
            {
              kind: "array",
              label: "flipped so far",
              chars: true,
              values: ["0", "1"],
              indexLabels: [2, 1],
            },
          ],
        },
        {
          title: "Flip the low bit: 1 → 0",
          body:
            "Again `'1' == '0'` is False → `'0'`. The flipped string is now complete: `'010'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "'1'",
              op: "==",
              right: "'0'",
              result: "False",
              verdictText: "else branch → '0'",
            },
            {
              kind: "array",
              label: "flipped",
              chars: true,
              values: ["0", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Parse '010' back to base 10",
          body:
            "`int('010', 2)` reads the bits as place values: `0·4 + 1·2 + 0·1 = 2`.\n\nThe leading zero does not matter in base 2 - it just says the 4s place is empty.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "flipped",
              chars: true,
              values: ["0", "1", "0"],
              indexLabels: [2, 1, 0],
              states: { 1: "found" },
              caption: "only the 2s bit is set",
            },
            {
              kind: "calc",
              left: "0·4 + 1·2 + 0·1",
              op: "=",
              right: "0 + 2 + 0",
              result: "2",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`2` is the complement of `5`. Simple and exact - but it builds a whole string of digits just to flip them, and n = 0 works too: `'0' → '1' = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "101₂ → 010₂" }],
        },
      ],
    },
    {
      id: "rebuild-bit-by-bit",
      name: "Rebuild bit by bit",
      tagline: "Peel off the lowest bit, flip it, and add it back at the right place value - no strings.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n == 0: return 1",
        "result, place = 0, 1",
        "while n > 0:",
        "    bit = n & 1",
        "    result += (1 - bit) * place",
        "    n >>= 1",
        "    place *= 2",
        "return result",
      ],
      code: `def bitwise_complement(n):
    if n == 0:
        return 1
    result = 0
    place = 1
    while n > 0:
        bit = n & 1
        result += (1 - bit) * place
        n >>= 1
        place *= 2
    return result`,
      steps: [
        {
          title: "Read 5 from the right",
          body:
            "Instead of a string, peel off the lowest bit with `n & 1`, flip it, and add it back at the correct place value. `place` starts at 1 (the 1s column).\n\n`n = 5`, `result = 0`, `place = 1`. The guard handles the edge case: for `n = 0` the answer is 1 (`'0' → '1'`).",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n = 101",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              pointers: [{ name: "LSB", index: 2 }],
              caption: "the lowest bit is on the right",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "result", value: "0" },
                { name: "place", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 1: 5 & 1 = 1 → flip to 0",
          body:
            "Compute the low bit first: `5 & 1 = 1`. The flipped bit is `1 - 1 = 0`, and at place 1 it contributes `0·1 = 0`. So `result = 0 + 0 = 0`.\n\nThe first bit adds nothing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n = 101",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
              pointers: [{ name: "LSB", index: 2 }],
            },
            { kind: "calc", left: "5", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "flipped bit" },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1", state: "active" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Advance: n = 5 >> 1 = 2, place = 2",
          body:
            "The lowest bit is used up, so drop it: `5 >> 1 = 2 = 10₂`. The next bit weighs twice as much, so `place` doubles to 2.\n\nNow the lowest bit of 2 is the middle bit of the original 5.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "n after >> 1",
              chars: true,
              values: ["1", "0"],
              indexLabels: [1, 0],
              pointers: [{ name: "LSB", index: 1 }],
            },
            { kind: "calc", left: "5", op: ">>", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "active" },
                { name: "place", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 2: 2 & 1 = 0 → flip to 1",
          body:
            "`2 & 1 = 0` - this bit is a zero. Flipped it becomes `1 - 0 = 1`, and at place 2 it contributes `1·2 = 2`. So `result = 0 + 2 = 2`.\n\nThe middle bit is the only 1 in the answer.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n = 10",
              chars: true,
              values: ["1", "0"],
              indexLabels: [1, 0],
              states: { 1: "active" },
              pointers: [{ name: "LSB", index: 1 }],
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1", verdictText: "flipped bit" },
            {
              kind: "vars",
              items: [
                { name: "1 × place", value: "1 × 2 = 2", state: "new" },
                { name: "result", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Advance: n = 1, place = 4",
          body:
            "`2 >> 1 = 1` and `place` doubles to 4. One bit of n is left.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "n after >> 1",
              chars: true,
              values: ["1"],
              indexLabels: [0],
              pointers: [{ name: "LSB", index: 0 }],
            },
            { kind: "calc", left: "2", op: ">>", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "place", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 3: 1 & 1 = 1 → flip to 0",
          body:
            "`1 & 1 = 1` → flipped `0`, so `0·4 = 0` is added: `result` stays 2.\n\nThe highest bit of 5 was 1, so its flipped copy is 0 - exactly what `010₂` says.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n = 1",
              chars: true,
              values: ["1"],
              indexLabels: [0],
              states: { 0: "active" },
              pointers: [{ name: "LSB", index: 0 }],
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "flipped bit" },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "Advance: n = 0, place = 8",
          body:
            "`1 >> 1 = 0` - the loop condition `n > 0` now fails, so the next round never starts.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "place", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The loop ends and `result = 2` is returned. Every bit of n was read once and the only extra memory is two integers - O(log n) time, O(1) space.\n\nThe mask approach reaches the same bound with fewer arithmetic steps.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(log n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "mask-xor",
      name: "Mask flip",
      tagline: "Build a mask of 1s as long as n, then xor: every bit under a 1 flips.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "mask = 1",
        "while mask < n:",
        "    mask = (mask << 1) | 1",
        "return mask ^ n",
      ],
      code: `def bitwise_complement(n):
    mask = 1
    while mask < n:
        mask = (mask << 1) | 1
    return mask ^ n`,
      steps: [
        {
          title: "A mask of all 1s",
          body:
            "The complement is n with every bit flipped - and flipping is exactly XOR with a mask of 1s: `1 ^ 1 = 0` and `1 ^ 0 = 1`. So the plan is: build `111...1` as long as n, then xor.\n\nStart with `mask = 1` (one bit). `n = 5 = 101₂` has three bits, so the mask still has to grow.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n = 101",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
            },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1"],
              indexLabels: [0],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "1 < 5 → grow: (1 << 1) | 1",
          body:
            "Compute the loop test first: `1 < 5` is True. Then compute the new mask: `1 << 1 = 10₂` and `10 | 1 = 11₂ = 3`.\n\nTwo 1-bits now.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdictText: "keep growing" },
            { kind: "calc", left: "1 << 1", op: "|", right: "1", result: "3" },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1"],
              indexLabels: [1, 0],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "3", state: "new" }] },
          ],
        },
        {
          title: "3 < 5 → grow again: (3 << 1) | 1",
          body:
            "`3 < 5` is True. Compute `3 << 1 = 6 = 110₂`, then `110 | 1 = 111₂ = 7`.\n\nThree 1-bits - exactly as many as 5 has.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdictText: "keep growing" },
            { kind: "calc", left: "3 << 1", op: "|", right: "1", result: "7" },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1", "1"],
              indexLabels: [2, 1, 0],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "7", state: "new" }] },
          ],
        },
        {
          title: "7 < 5 is False → stop",
          body:
            "Compute the test: `7 < 5` is False, so the loop ends. The mask `111₂` covers every bit of `101₂` - one more bit would be too many.\n\nThe mask is ready; nothing has been flipped yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "7", op: "<", right: "5", result: "False", verdictText: "mask complete" },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1", "1"],
              indexLabels: [2, 1, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "mask", value: "7", state: "found" }] },
          ],
        },
        {
          title: "XOR: 111 ^ 101 = 010",
          body:
            "Compute the xor bit by bit: `1^1 = 0`, `1^0 = 1`, `1^1 = 0` → `010₂ = 2`.\n\nEvery 1 in the mask flips the bit under it. Because the mask is exactly as long as n, nothing above n is touched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1", "1"],
              indexLabels: [2, 1, 0],
            },
            {
              kind: "array",
              label: "n",
              chars: true,
              values: ["1", "0", "1"],
              indexLabels: [2, 1, 0],
            },
            { kind: "calc", left: "111", op: "^", right: "101", result: "010" },
          ],
        },
        {
          title: "Return 2",
          body:
            "`010₂ = 2` - the same answer the string version built, but with no string and no per-bit branch: one loop for the mask, one xor.\n\nFor n = 0: `1 < 0` is False, the mask stays 1, and `1 ^ 0 = 1` - correct without a special case.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "5 = 101₂ → 010₂ = 2 · O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
