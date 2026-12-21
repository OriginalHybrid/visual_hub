import type { Lesson } from "../../lib/types";

export const sumOfTwoIntegers: Lesson = {
  question: 371,
  statement:
    "Given two integers `a` and `b`, return their sum without using the operators `+` or `-`. Add them the way a CPU does - with bitwise XOR, AND and shifts.",
  example: {
    input: "a = 1, b = 2",
    output: "3",
    explanation: "1 = 01₂ and 2 = 10₂, so 1 + 2 = 11₂ = 3.",
  },
  tags: ["Math", "Bit Manipulation"],
  approaches: [
    {
      id: "full-adder",
      name: "Full adder, bit by bit",
      tagline: "Add one bit column at a time exactly like a 1-bit adder circuit: sum = XOR, carry = majority.",
      time: "O(32) = O(1)",
      space: "O(1)",
      pseudocode: [
        "result, carry = 0, 0",
        "for i from 0 to 31:",
        "    bit_a, bit_b = (a >> i) & 1, (b >> i) & 1",
        "    sum_bit = bit_a ^ bit_b ^ carry",
        "    carry = majority(bit_a, bit_b, carry)",
        "    result |= sum_bit << i",
        "if result has the sign bit set:",
        "    result = ~(result ^ 0xFFFFFFFF)",
        "return result",
      ],
      code: `def get_sum(a, b):
    result = 0
    carry = 0
    for i in range(32):
        bit_a, bit_b = (a >> i) & 1, (b >> i) & 1
        s = bit_a ^ bit_b ^ carry
        carry = (bit_a & bit_b) | (bit_a & carry) | (bit_b & carry)
        result |= s << i
    if result & 0x80000000:
        return ~(result ^ 0xFFFFFFFF)
    return result`,
      steps: [
        {
          title: "i = 0 · read the low bits",
          body:
            "A 32-bit addition is just 32 tiny additions, one bit column at a time, with a carry passed to the left. The loop starts at the least significant bit.\n\nAt `i = 0`: a's bit is `(1 >> 0) & 1 = 1`, b's bit is `(2 >> 0) & 1 = 0`, and the carry coming in is 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a = 1",
              values: ["1", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "least significant bit first",
            },
            {
              kind: "array",
              label: "b = 2",
              values: ["0", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "carry", value: "0" }] },
          ],
        },
        {
          title: "i = 0 · sum bit = 1 ^ 0 ^ 0 = 1",
          body:
            "The sum bit is the XOR of the two bits and the carry in: an odd number of 1s gives 1. Here `1 ^ 0 ^ 0 = 1`.\n\nNothing is written to `result` yet - first both the sum and the carry of the column are computed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a = 1",
              values: ["1", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "b = 2",
              values: ["0", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare" },
            },
            { kind: "calc", label: "sum bit", left: "1 ^ 0", op: "^", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "s", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 0 · carry out = 0",
          body:
            "A carry leaves the column only when at least two of the three inputs are 1. The majority formula `(bit_a & bit_b) | (bit_a & carry) | (bit_b & carry)` gives `(1 & 0) | (1 & 0) | (0 & 0) = 0`.\n\nOnly one input is 1, so nothing is carried.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "carry out", left: "(1 & 0) | (1 & 0)", op: "|", right: "(0 & 0)", result: "0" },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 0 · write bit 0 → result = 1",
          body:
            "The sum bit is stored at position 0: `result |= 1 << 0` gives `result = 0001₂ = 1`.\n\nOnly the low bit of the true sum 3 exists so far.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "store the bit", left: "1", op: "<<", right: "0", result: "1" },
            {
              kind: "array",
              label: "result",
              values: ["1", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "1" }, { name: "carry", value: "0" }] },
          ],
        },
        {
          title: "i = 1 · read the next bits",
          body:
            "Shift both numbers right by one and mask with 1: a's bit is 0 and b's bit is 1. The carry is still 0.\n\nThe same two-line extraction runs for every column - only `i` changes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "a = 1",
              values: ["1", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "b = 2",
              values: ["0", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "vars", items: [{ name: "carry", value: "0" }] },
          ],
        },
        {
          title: "i = 1 · sum bit = 0 ^ 1 ^ 0 = 1",
          body:
            "Again an odd number of 1s, so the sum bit is 1: `0 ^ 1 ^ 0 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a = 1",
              values: ["1", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare" },
            },
            {
              kind: "array",
              label: "b = 2",
              values: ["0", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare" },
            },
            { kind: "calc", label: "sum bit", left: "0 ^ 1", op: "^", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "s", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · carry out = 0",
          body:
            "`(0 & 1) | (0 & 0) | (1 & 0) = 0` - still no column where two inputs are 1, so still no carry.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "carry out", left: "(0 & 1) | (0 & 0)", op: "|", right: "(1 & 0)", result: "0" },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · result = 1 | 2 = 3",
          body:
            "`result |= 1 << 1` adds `10₂ = 2`, so `result = 0011₂ = 3`.\n\nBoth 1-bits of the sum are now in place.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "store the bit", left: "1", op: "|", right: "2", result: "3" },
            {
              kind: "array",
              label: "result",
              values: ["1", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "i = 2…31 · nothing left",
          body:
            "Every higher bit of both numbers is 0 and no carry was ever produced, so each remaining pass computes `0 ^ 0 ^ 0 = 0` and writes a 0.\n\nAfter all 32 passes the result still equals 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0 ^ 0", op: "^", right: "0", result: "0", verdictText: "repeats for i = 2…31" },
            {
              kind: "array",
              label: "result",
              values: ["1", "1", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "the upper 30 bits stay 0",
            },
          ],
        },
        {
          title: "Sign bit is 0 → return 3",
          body:
            "Bit 31 of the result is 0, so the 32-bit pattern is a positive number: return `result = 3`.\n\nIf bit 31 were 1 the pattern would mean a negative number, and line 10 would convert it back: `~(result ^ 0xFFFFFFFF)`.",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Two's complement",
            text: "A 32-bit pattern with the top bit set stands for x − 2³². Flipping all bits and negating with ~(x ^ mask) recovers that negative value.",
          },
          visual: [
            { kind: "vars", items: [{ name: "result", value: "3" }, { name: "sign bit", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "1 + 2 · 32 passes, one per bit" },
          ],
        },
      ],
    },
    {
      id: "xor-and-carry",
      name: "XOR sum + AND carry",
      tagline: "a ^ b adds every bit without carries; (a & b) << 1 is exactly the carries. Repeat until no carry is left.",
      time: "O(1) - at most 32 rounds for 32-bit inputs",
      space: "O(1)",
      pseudocode: [
        "while b != 0:",
        "    carry = a & b",
        "    a = a ^ b",
        "    b = carry << 1",
        "return a",
      ],
      code: `def get_sum(a, b):
    while b:
        carry = a & b
        a = a ^ b
        b = carry << 1
    return a`,
      steps: [
        {
          title: "Two bit tricks do the whole job",
          body:
            "Add two bits: 0+0=0, 0+1=1, 1+0=1, 1+1=0 **with a carry**. The first three are exactly XOR - and `a & b` is 1 exactly in the last case, where a carry is born.\n\nSo XOR gives the sum bits and AND gives the carry bits. Start with a = 1 (`0001₂`) and b = 2 (`0010₂`).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "a = 1", values: ["1", "0", "0", "0"], indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "b = 2", values: ["0", "1", "0", "0"], indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "2" }] },
          ],
        },
        {
          title: "carry = 1 & 2 = 0",
          body:
            "Column-wise AND: `0001 & 0010 = 0000` - no column has a 1 in both numbers, so no carry is generated at all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "a = 1", values: ["1", "0", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 0: "compare" } },
            { kind: "array", label: "b = 2", values: ["0", "1", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 1: "compare" } },
            { kind: "calc", left: "0001", op: "&", right: "0010", result: "0000" },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "new" }] },
          ],
        },
        {
          title: "a = 1 ^ 2 = 3",
          body:
            "XOR sets each column where exactly one input has a 1: bits 0 and 1 → `0011₂ = 3`.\n\nThis is the sum ignoring carries - and since there is no carry here, it is already the final sum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "a = 1", values: ["1", "0", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 0: "active" } },
            { kind: "array", label: "b = 2", values: ["0", "1", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 1: "active" } },
            { kind: "calc", left: "0001", op: "^", right: "0010", result: "0011" },
            { kind: "array", label: "a → 3", values: ["1", "1", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "b = carry << 1 = 0 → stop",
          body:
            "A carry belongs one column to the left, so shift it: `0 << 1 = 0`. Now `b = 0` and the while condition fails.\n\nIf there had been carries, the loop would repeat and fold them back in.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "<<", right: "1", result: "0", verdictText: "b = 0 → loop ends" },
            { kind: "vars", items: [{ name: "a", value: "3", state: "found" }, { name: "b", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Watch carries ripple: 3 + 5",
          body:
            "With 3 (`011₂`) + 5 (`101₂`) the carries bounce for four rounds:\n\nround 1: carry 1, a = 6, b = 2 · round 2: carry 2, a = 4, b = 4 · round 3: carry 4, a = 0, b = 8 · round 4: carry 0, a = 8, b = 0 → return 8.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Negatives never terminate here",
            text: "Python ints are unbounded, so a negative b has infinitely many leading 1s and the carries keep growing. The next approach masks values to 32 bits to fix exactly this.",
          },
          visual: [
            {
              kind: "hash",
              label: "rounds for a = 3, b = 5",
              entries: [
                { key: "start", value: "a = 3, b = 5" },
                { key: "round 1", value: "carry 1 → a = 6, b = 2" },
                { key: "round 2", value: "carry 2 → a = 4, b = 4" },
                { key: "round 3", value: "carry 4 → a = 0, b = 8" },
                { key: "round 4", value: "carry 0 → a = 8, b = 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return a = 3",
          body:
            "For the original pair the loop ended after one round and `a = 3` is the answer.\n\nEach round replaces (a, b) by (sum without carry, shifted carry) - after at most 32 rounds b is 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "1 + 2 · one round, no carry" }],
        },
      ],
    },
    {
      id: "masked-carry-loop",
      name: "Carry loop with 32-bit masks",
      tagline: "Same XOR/AND loop, but every value is clipped to 32 bits - carries wrap like a real CPU and negatives work.",
      time: "O(1) - at most 32 rounds",
      space: "O(1)",
      pseudocode: [
        "mask = 0xFFFFFFFF",
        "while b != 0:",
        "    summed = (a ^ b) & mask",
        "    carry = ((a & b) << 1) & mask",
        "    a, b = summed, carry",
        "if a <= 0x7FFFFFFF:",
        "    return a",
        "return ~(a ^ mask)",
      ],
      code: `def get_sum(a, b):
    mask = 0xFFFFFFFF
    while b:
        summed = (a ^ b) & mask
        carry = ((a & b) << 1) & mask
        a, b = summed, carry
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)`,
      steps: [
        {
          title: "Clip everything to 32 bits",
          body:
            "The previous loop only terminated because carries fell off the top. Python integers are unbounded - `-1` is really `...11111111₂` with infinitely many 1s - so carries would grow forever on negative inputs.\n\n`mask = 0xFFFFFFFF` keeps only the low 32 bits, making bit 31 a true sign bit like a 32-bit CPU. This trace starts with the canonical a = 1, b = 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "mask", value: "0xFFFFFFFF", state: "new" }, { name: "a", value: "1" }, { name: "b", value: "2" }] },
            { kind: "hash", label: "32-bit patterns", entries: [{ key: "a", value: "0x00000001" }, { key: "b", value: "0x00000002" }] },
          ],
        },
        {
          title: "summed = (1 ^ 2) & mask = 3",
          body:
            "First the carry-free sum: `1 ^ 2 = 3`, then clip it: `3 & mask = 3`.\n\nEvery assigned value goes through the mask, so the numbers always behave like 32-bit registers.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            { kind: "calc", label: "clip", left: "3", op: "&", right: "mask", result: "3" },
            { kind: "vars", items: [{ name: "summed", value: "3", state: "new" }] },
          ],
        },
        {
          title: "carry = ((1 & 2) << 1) & mask = 0",
          body:
            "Carries come from columns where both bits are 1: `1 & 2 = 0`, shifted it is still 0, and the mask changes nothing.\n\nNo carry means the sum above is final.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "both bits 1", left: "1", op: "&", right: "2", result: "0" },
            { kind: "calc", label: "shift then clip", left: "0 << 1", op: "&", right: "mask", result: "0" },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "a, b = 3, 0 → loop ends",
          body:
            "One tuple assignment replaces both values: `a, b = summed, carry`. Since `b = 0`, the while condition fails after a single round.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "a", value: "3", state: "found" }, { name: "b", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Why the mask? Try -12 + -8",
          body:
            "Now the case the mask exists for: a = -12, b = -8 should give -20. As Python ints they have infinitely many leading 1s: `...11110100₂` and `...11111000₂`.\n\nThe carry-free sum is `-12 ^ -8 = 12`, clipped: `12 & mask = 12` - a clean 32-bit value.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "as 32-bit patterns", entries: [{ key: "a = -12", value: "0xFFFFFFF4" }, { key: "b = -8", value: "0xFFFFFFF8" }] },
            { kind: "calc", label: "carry-free sum", left: "-12 ^ -8", op: "&", right: "mask", result: "12" },
            { kind: "vars", items: [{ name: "summed", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Carry, clipped: -32 & mask",
          body:
            "`-12 & -8 = -16` (`...11110000₂`), shifted left it is -32, and `-32 & mask = 0xFFFFFFE0`.\n\nThis is the step that saves the algorithm: the infinite run of leading 1s becomes a finite 32-bit pattern.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "both bits 1, shifted", left: "-12 & -8", op: "<<", right: "1", result: "-32" },
            { kind: "calc", label: "clip", left: "-32", op: "&", right: "mask", result: "0xFFFFFFE0" },
            { kind: "vars", items: [{ name: "carry", value: "0xFFFFFFE0", state: "new" }] },
          ],
        },
        {
          title: "Assign → a = 12, b = 0xFFFFFFE0",
          body: "`a, b = summed, carry`. `b` is non-zero again, so the loop continues for a second round.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "a", value: "12" }, { name: "b", value: "0xFFFFFFE0", state: "new" }] },
          ],
        },
        {
          title: "Round 2 · summed = 0xFFFFFFEC",
          body:
            "`12 ^ 0xFFFFFFE0`: 12 is `0xC`, so the low byte becomes `0xEC` and the high bits stay: `0xFFFFFFEC`.\n\nThe mask changes nothing - the value is already 32 bits.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "12 ^ 0xFFFFFFE0", op: "&", right: "mask", result: "0xFFFFFFEC" },
            { kind: "vars", items: [{ name: "summed", value: "0xFFFFFFEC", state: "new" }] },
          ],
        },
        {
          title: "Round 2 · carry = 0",
          body:
            "`12 & 0xFFFFFFE0 = 0` - 12's bits sit below every set bit of b - so the shifted carry is 0 too.\n\nAfter `a, b = 0xFFFFFFEC, 0` the loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "both bits 1, shifted", left: "12 & 0xFFFFFFE0", op: "<<", right: "1", result: "0" },
            { kind: "calc", label: "clip", left: "0", op: "&", right: "mask", result: "0" },
            { kind: "vars", items: [{ name: "carry", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Convert back: ~(0xFFFFFFEC ^ mask) = -20",
          body:
            "`a = 0xFFFFFFEC` is larger than `0x7FFFFFFF`, so bit 31 is set and the pattern is negative in two's complement. `a ^ mask` flips all 32 bits: `0xFFFFFFEC ^ 0xFFFFFFFF = 0x13`. Then `~0x13 = -20`.\n\nThat matches -12 + -8.",
          pseudoLine: 8,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0xFFFFFFEC", op: "^", right: "mask", result: "0x13" },
            { kind: "vars", items: [{ name: "a > 0x7FFFFFFF", value: "True", state: "muted" }, { name: "~0x13", value: "-20", state: "found" }] },
          ],
        },
        {
          title: "Back to 1 + 2: return 3",
          body:
            "For the canonical input the loop ended at `a = 3`, and `3 <= 0x7FFFFFFF` is true, so the final line returns it unchanged.\n\nBoth branches use only bitwise operations - no `+` and no `-` anywhere.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "sign check", left: "3", op: "≤", right: "0x7FFFFFFF", result: "True", verdict: "match", verdictText: "positive → return a" },
            { kind: "answer", label: "return", value: "3", sub: "1 + 2 · negatives convert via ~(a ^ mask)" },
          ],
        },
      ],
    },
  ],
};
