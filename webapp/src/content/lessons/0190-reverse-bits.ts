import type { Lesson } from "../../lib/types";

export const reverseBits: Lesson = {
  question: 190,
  statement:
    "Reverse the bits of a given 32-bit unsigned integer `n`. In Python `n` is an ordinary non-negative int, but treat it as exactly 32 bits - leading zeros count, because each of them becomes a trailing zero after the reversal.",
  example: {
    input: "n = 43261596 (00000010100101000001111010011100)",
    output: "964176192 (00111001011110000010100101000000)",
    explanation: "The 32-bit pattern is mirrored left to right: bit 0 becomes bit 31 and vice versa.",
  },
  tags: ["Bit Manipulation", "Divide and Conquer"],
  approaches: [
    {
      id: "string-reverse",
      name: "Binary string reversal",
      tagline: "Write all 32 bits as text, reverse the text, parse it back as a number.",
      time: "O(32)",
      space: "O(32)",
      pseudocode: [
        "bits = format(n, '032b')      # exactly 32 characters",
        "reversed_bits = bits[::-1]    # mirror the string",
        "return int(reversed_bits, 2)  # read it as base 2",
      ],
      code: `def reverse_bits(n):
    bits = format(n, "032b")
    reversed_bits = bits[::-1]
    return int(reversed_bits, 2)`,
      steps: [
        {
          title: "Pad n to exactly 32 bits",
          body:
            "`format(n, '032b')` writes n in base 2 and pads with zeros on the left until the string is 32 characters long. The padding matters: a leading zero of n is a real bit that becomes a trailing zero after reversal.\n\nn = 43261596 = 0x02941E9C = `00000010100101000001111010011100`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n as 32 bit characters",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              caption: "the small number under each cell is its bit position",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "43261596" },
                { name: "n (hex)", value: "0x02941E9C" },
                { name: "len(bits)", value: "32" },
              ],
            },
          ],
        },
        {
          title: "The two ends will trade places",
          body:
            "The leftmost character is bit 31 (the high bit) and the rightmost is bit 0 (the low bit). Reversal sends character 0 to position 31 and character 31 to position 0.\n\nBoth end cells are highlighted - after the mirror they swap roles.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n as 32 bit characters",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "compare", 31: "active" },
              pointers: [
                { name: "bit 31", index: 0 },
                { name: "bit 0", index: 31, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 31, label: "mirror", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits[0]", value: "0 (bit 31)" },
                { name: "bits[31]", value: "0 (bit 0)" },
              ],
            },
          ],
        },
        {
          title: "Mirror the string",
          body:
            "`bits[::-1]` walks the string from the end. The four bytes `00000010 10010100 00011110 10011100` become `00111001 01111000 00101001 01000000`.\n\nByte order flips and each byte's own bits flip too - one slice does both.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "reversed_bits",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1", "0", "1", "1", "1", "1", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 31: "found" },
              caption: "old bit 0 is now the leading character, old bit 31 is now the last",
            },
            {
              kind: "vars",
              items: [{ name: "reversed_bits", value: "00111001011110000010100101000000" }],
            },
          ],
        },
        {
          title: "Padding moved to the other end",
          body:
            "n had six leading zeros; after the mirror they are six trailing zeros. Dropping the padding would have silently deleted them and produced a smaller number.\n\nReversal is only well defined on a fixed width - that is why the format string is `'032b'` and not `'b'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "reversed_bits",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1", "0", "1", "1", "1", "1", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 26: "muted", 27: "muted", 28: "muted", 29: "muted", 30: "muted", 31: "muted" },
              caption: "the six leading zeros of n are now the six trailing zeros of the result",
            },
            {
              kind: "vars",
              items: [
                { name: "n's leading zeros", value: "6" },
                { name: "result's trailing zeros", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Parse it back to an integer",
          body:
            "`int(reversed_bits, 2)` reads the mirrored string as base 2: 964176192 (0x39782940).\n\nEvery 1-bit contributes its power of two: the first character weighs 2³¹, the last weighs 2⁰.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "reversed_bits",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1", "0", "1", "1", "1", "1", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 2: "found", 3: "found", 4: "found", 7: "found" },
              caption: "the leading 1 sits at weight 2²⁹, not 2³¹ - the value is 964176192",
            },
            {
              kind: "hash",
              label: "parse",
              entries: [
                { key: "0b00111001...01000000", value: "964176192", state: "found" },
                { key: "hex", value: "0x39782940" },
              ],
            },
          ],
        },
        {
          title: "Return 964176192",
          body:
            "Correct and short - but we allocated a 32-character string, a reversed copy, and an integer parse just to move 32 bits around.\n\nThe next approach does the same job with two integers and a loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "964176192", sub: "0b00111001011110000010100101000000" },
          ],
        },
      ],
    },
    {
      id: "bit-by-bit",
      name: "Shift bits one at a time",
      tagline: "Pop n's lowest bit and push it onto result - 32 rounds build the answer from the left.",
      time: "O(32)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "repeat 32 times:",
        "    bit = n & 1                  # read the lowest bit",
        "    result = (result << 1) | bit  # append it",
        "    n = n >> 1                   # drop it",
        "return result",
      ],
      code: `def reverse_bits(n):
    result = 0
    for _ in range(32):
        bit = n & 1
        result = (result << 1) | bit
        n >>= 1
    return result`,
      steps: [
        {
          title: "Build the answer from the left",
          body:
            "Each round reads n's **lowest** bit and appends it to `result`. After 32 rounds every bit of n has moved into result in reverse order.\n\nn starts as `00000010100101000001111010011100`; result is empty (0).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "rounds done", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: read the lowest bit",
          body:
            "`n & 1` masks everything except bit 0. Compute it first: the rightmost cell of n is `0`, and `43261596 & 1 = 0`.\n\nOnly after reading the bit do we know what to append.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 31: "active" },
              pointers: [{ name: "n & 1", index: 31 }],
            },
            { kind: "calc", left: "43261596", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "bit", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Round 1: append the bit",
          body:
            "Shift result left to make room, then OR the bit into the free slot: `(0 << 1) | 0 = 0`.\n\nAfter round 1, result is still 0 - the first bit read from n was 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0 << 1", op: "|", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0", state: "active" },
                { name: "bit", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: drop that bit",
          body:
            "`n >>= 1` shifts n right by one, deleting the bit we just consumed. The new n is 21630798 = `00000001010010100000111101001110`.\n\nThe next round will read its new lowest bit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "n after >> 1",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
            },
            { kind: "calc", left: "43261596", op: ">>", right: "1", result: "21630798" },
            { kind: "vars", items: [{ name: "n", value: "21630798" }] },
          ],
        },
        {
          title: "Rounds 2-8: eight bits become one byte",
          body:
            "The next seven lowest bits are `0, 1, 1, 1, 0, 0, 1`. Appending each one after round 1's 0 gives result = `00111001` = 57 - exactly the first byte of the final answer.\n\nMeanwhile n was shifted eight times: 43261596 >> 8 = 168990 = `00000000000000101001010000011110`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits read from n, round 1 → 8",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              caption: "they were appended left to right - the result reads them in this order",
            },
            {
              kind: "array",
              label: "n after 8 shifts",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "57 (00111001)", state: "found" },
                { name: "n", value: "168990" },
              ],
            },
          ],
        },
        {
          title: "After 32 rounds: return",
          body:
            "The loop runs 32 times, so every bit has been consumed. result = 964176192 = `00111001011110000010100101000000`.\n\n32 fixed rounds, one integer of extra space - O(1) space, no strings.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1", "0", "1", "1", "1", "1", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 31: "found" },
            },
            { kind: "answer", label: "return", value: "964176192", sub: "32 rounds · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "mask-swap",
      name: "Masked block swaps",
      tagline: "Swap 16-bit halves, then 8-bit blocks, then 4, 2, 1 - five parallel swaps reverse everything.",
      time: "O(32) · five swap rounds",
      space: "O(1)",
      pseudocode: [
        "swap the two 16-bit halves of n",
        "swap neighbouring 8-bit blocks",
        "swap neighbouring 4-bit blocks",
        "swap neighbouring 2-bit blocks",
        "swap neighbouring 1-bit blocks",
        "return n",
      ],
      code: `def reverse_bits(n):
    n = ((n >> 16) | (n << 16)) & 0xFFFFFFFF
    n = ((n & 0xff00ff00) >> 8) | ((n & 0x00ff00ff) << 8)
    n = ((n & 0xf0f0f0f0) >> 4) | ((n & 0x0f0f0f0f) << 4)
    n = ((n & 0xcccccccc) >> 2) | ((n & 0x33333333) << 2)
    n = ((n & 0xaaaaaaaa) >> 1) | ((n & 0x55555555) << 1)
    return n`,
      steps: [
        {
          title: "Reverse big blocks first",
          body:
            "Reversal can be done in rounds: swap the two 16-bit halves, then swap 8-bit blocks inside each half, then 4-bit blocks, 2-bit blocks, and finally single bits. Five parallel swaps instead of 32 sequential ones.\n\nStart from n = 0x02941E9C = `00000010100101000001111010011100`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              chars: true,
              values: ["0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "active", 16: "compare" },
              connectors: [{ from: 0, to: 31, label: "swap 16-bit halves", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "n (hex)", value: "0x02941E9C" }] },
          ],
        },
        {
          title: "Swap the 16-bit halves",
          body:
            "`n >> 16` moves the high half down, `n << 16` moves the low half up, and OR glues them together - the mask keeps the result at 32 bits.\n\nThe top 16 bits are now where the bottom 16 were, and vice versa: `0001111010011100 0000001010010100`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n after the 16-bit swap",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "1", "1", "0", "0", "0", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 31: "found" },
            },
            { kind: "calc", left: "0x1E9C0000", op: "|", right: "0x00000294", result: "0x1E9C0294" },
          ],
        },
        {
          title: "Swap bytes inside each half",
          body:
            "One level down: `0xff00ff00` keeps the first and third bytes, `0x00ff00ff` the second and fourth, and each group is shifted by 8 the other way.\n\n0x1E9C0294 becomes 0x9C1E9402 = `10011100 00011110 10010100 00000010`. Every byte has crossed into its neighbouring slot.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "n after the byte swap",
              chars: true,
              values: ["1", "0", "0", "1", "1", "1", "0", "0", "0", "0", "0", "1", "1", "1", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0", "0", "0", "1", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 8: "found", 16: "found", 24: "found" },
              connectors: [
                { from: 0, to: 8, label: "8 ↔ 8", tone: "muted" },
                { from: 16, to: 24, label: "8 ↔ 8", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "n (hex)", value: "0x9C1E9402", state: "new" }] },
          ],
        },
        {
          title: "Swap nibbles",
          body:
            "Same trick one level down: `0xf0f0f0f0` picks the high nibble of every byte, `0x0f0f0f0f` the low one, shifted by 4.\n\n0x9C1E9402 becomes 0xC9E14920 = `11001001 11100001 01001001 00100000`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n after the nibble swap",
              chars: true,
              values: ["1", "1", "0", "0", "1", "0", "0", "1", "1", "1", "1", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "0", "1", "0", "0", "1", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "active", 4: "compare", 8: "active", 12: "compare" },
              connectors: [
                { from: 0, to: 4, label: "4 ↔ 4", tone: "muted" },
                { from: 8, to: 12, label: "4 ↔ 4", tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "n (hex)", value: "0xC9E14920", state: "new" }] },
          ],
        },
        {
          title: "Swap bit pairs",
          body:
            "Masks `0xcccccccc` and `0x33333333` split every nibble into its two 2-bit halves and shift them by 2.\n\n0xC9E14920 becomes 0x36B41680 = `00110110 10110100 00010110 10000000`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n after the 2-bit swap",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0", "1", "0", "1", "1", "0", "1", "0", "0", "0", "0", "0", "1", "0", "1", "1", "0", "1", "0", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "active", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "n (hex)", value: "0x36B41680", state: "new" }] },
          ],
        },
        {
          title: "Swap adjacent bits",
          body:
            "The final swap exchanges odd and even bits with masks `0xaaaaaaaa` and `0x55555555`.\n\n0x36B41680 becomes 0x39782940 = `00111001011110000010100101000000` - every bit now sits in its mirrored position.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "n after the 1-bit swap",
              chars: true,
              values: ["0", "0", "1", "1", "1", "0", "0", "1", "0", "1", "1", "1", "1", "0", "0", "0", "0", "0", "1", "0", "1", "0", "0", "1", "0", "1", "0", "0", "0", "0", "0", "0"],
              indexLabels: [31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
              states: { 0: "found", 31: "found" },
            },
            { kind: "vars", items: [{ name: "n (hex)", value: "0x39782940", state: "found" }] },
          ],
        },
        {
          title: "Return 964176192",
          body:
            "Five mask-and-shift rounds, no loop, no string. Each round reverses the order of blocks at one scale, so after 1-bit blocks even the individual bits are mirrored.\n\nThis is the divide-and-conquer solution the reference repo lists first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "964176192", sub: "0x39782940 · five parallel swaps" },
          ],
        },
      ],
    },
  ],
};
