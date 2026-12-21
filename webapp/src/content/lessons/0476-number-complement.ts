import type { Lesson } from "../../lib/types";

export const numberComplement: Lesson = {
  question: 476,
  statement:
    "The complement of an integer is what you get when you flip every bit of its binary representation (ignoring leading zeros). Given a positive integer `num`, return its complement.",
  example: {
    input: "num = 5",
    output: "2",
    explanation: "5 is `101` in binary, so its complement is `010`, which is 2.",
  },
  tags: ["Bit Manipulation"],
  approaches: [
    {
      id: "string-flip",
      name: "Flip the binary string",
      tagline: "Write the bits as text, swap every 0 and 1, parse the result back.",
      time: "O(log num)",
      space: "O(log num)",
      pseudocode: [
        "bits = bin(num)[2:]",
        'flipped = ""',
        "for b in bits:",
        '    flipped += "1" if b == "0" else "0"',
        "return int(flipped, 2)",
      ],
      code: `def find_complement(num):
    bits = bin(num)[2:]
    flipped = ""
    for b in bits:
        flipped += "1" if b == "0" else "0"
    return int(flipped, 2)`,
      steps: [
        {
          title: "5 in binary is 101",
          body:
            "`bin(5)` returns `0b101` - the `0b` prefix is not part of the number, so `[2:]` keeps just the bits: 101.\n\nLeading zeros never appear, which is exactly the definition of the complement we want.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "bits", chars: true, values: ["1", "0", "1"] },
            { kind: "vars", items: [{ name: "num", value: "5" }] },
          ],
        },
        {
          title: "Start with an empty result",
          body: "`flipped` collects the output bits one at a time - it begins as the empty string.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "vars", items: [{ name: "flipped", value: "(empty)" }] }],
        },
        {
          title: "Bit 1: 1 ^ 1 = 0 → append 0",
          body:
            "Take the first bit, `b = 1`. Flipping a bit is the same as XOR with 1: `1 ^ 1 = 0`.\n\nOnly after computing that do we append it - `flipped` becomes 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "bits", chars: true, values: ["1", "0", "1"], states: { 0: "active" } },
            { kind: "calc", label: "flip = b ^ 1", left: "1", op: "^", right: "1", result: "0" },
            { kind: "array", label: "flipped", chars: true, values: ["0"] },
          ],
        },
        {
          title: "Bit 0: 0 ^ 1 = 1 → append 1",
          body: "Next bit is 0. XOR with 1 flips it the other way: `0 ^ 1 = 1`, so `flipped` becomes 01.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "flip = b ^ 1", left: "0", op: "^", right: "1", result: "1" },
            { kind: "array", label: "flipped", chars: true, values: ["0", "1"] },
          ],
        },
        {
          title: "Bit 1: 1 ^ 1 = 0 → append 0",
          body: "Last bit is 1 again: `1 ^ 1 = 0`, so the flipped string is complete: 010.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "flip = b ^ 1", left: "1", op: "^", right: "1", result: "0" },
            { kind: "array", label: "flipped", chars: true, values: ["0", "1", "0"] },
          ],
        },
        {
          title: "Parse 010 back to a number",
          body:
            "`int(010, 2)` reads the bits as powers of two: `0·4 + 1·2 + 0·1 = 2`.\n\nString flipping is easy to read, but it builds a whole new string - the bit tricks next do it with arithmetic only.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "int(010, 2)", value: "0·4 + 1·2 + 0·1" },
                { name: "result", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "binary 010" },
          ],
        },
      ],
    },
    {
      id: "mask-loop",
      name: "Grow a mask of ones",
      tagline: "Double i until it passes num, then i - 1 is a mask of all ones.",
      time: "O(log num)",
      space: "O(1)",
      pseudocode: [
        "i = 1",
        "while i <= num:",
        "    i <<= 1",
        "mask = i - 1",
        "return num ^ mask",
      ],
      code: `def find_complement(num):
    i = 1
    while i <= num:
        i <<= 1
    mask = i - 1
    return num ^ mask`,
      steps: [
        {
          title: "Start i = 1",
          body:
            "`i` is a power of two that grows until it is strictly larger than `num`.\n\nFor `num = 5` (`101`) we need `i = 8` (`1000`), one bit above the top bit of 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "5 (101)" },
                { name: "i", value: "1 (1)" },
              ],
            },
          ],
        },
        {
          title: "1 ≤ 5 → i = 2",
          body: "Check the loop condition first - `1 <= 5` is true - then shift left: `1 << 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "1 ≤ 5", value: "true", state: "active" },
              ],
            },
            { kind: "calc", label: "i <<= 1", left: "1", op: "<<", right: "1", result: "2" },
          ],
        },
        {
          title: "2 ≤ 5 → i = 4",
          body: "`2 <= 5` is still true, so double again: `2 << 1 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "2 ≤ 5", value: "true", state: "active" },
              ],
            },
            { kind: "calc", label: "i <<= 1", left: "2", op: "<<", right: "1", result: "4" },
          ],
        },
        {
          title: "4 ≤ 5 → i = 8",
          body: "`4 <= 5` is still true: `4 << 1 = 8`. Now `i` is the first power of two above 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "4 ≤ 5", value: "true", state: "active" },
              ],
            },
            { kind: "calc", label: "i <<= 1", left: "4", op: "<<", right: "1", result: "8" },
          ],
        },
        {
          title: "8 ≤ 5 is false → stop",
          body: "The condition fails, the loop exits, and `i = 8` (`1000`) is kept.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "8" },
                { name: "8 ≤ 5", value: "false → exit loop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "mask = 8 − 1 = 7",
          body:
            "Subtracting one from `1000` borrows through every zero and gives `0111` = 7: a mask with exactly as many ones as `num` has bits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "mask = i − 1", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1", "1"],
              caption: "three ones - one per bit of 5",
            },
          ],
        },
        {
          title: "5 ^ 7 = 2 → return 2",
          body:
            "XOR with a mask of ones flips every bit: `101 ^ 111 = 010`, and `010` is 2.\n\nEach bit of `num` is compared with a 1 before it is flipped - equal bits give 0, different bits give 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "bit by bit",
              rows: [
                ["1", "0", "1"],
                ["1", "1", "1"],
                ["0", "1", "0"],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
              caption: "row 0 = 5 · row 1 = mask 7 · row 2 = 2",
            },
            {
              kind: "calc",
              left: "5",
              op: "^",
              right: "7",
              result: "2",
              verdict: "match",
              verdictText: "every bit flipped",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log num) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "mask-flip",
      name: "Mask flip",
      tagline: "bit_length gives k; a k-one mask flips all bits in one XOR.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: ["k = num.bit_length()", "mask = 1 << k", "mask -= 1", "return num ^ mask"],
      code: `def find_complement(num):
    k = num.bit_length()
    mask = 1 << k
    mask -= 1
    return num ^ mask`,
      steps: [
        {
          title: "Count the bits: k = 3",
          body:
            "`bit_length()` returns how many bits 5 needs: `101` has 3. That is exactly how many bits must be flipped, leading zeros excluded.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num = 5",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Put a 1 above the top bit: 1 << 3 = 8",
          body: "Shifting 1 left by `k` places it one position past the highest bit of 5: `1 << 3 = 8` (`1000`).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "calc", label: "mask = 1 << k", left: "1", op: "<<", right: "3", result: "8" }],
        },
        {
          title: "mask = 8 − 1 = 7",
          body:
            "Subtracting one turns `1000` into `0111` - `k` ones, one for every bit of `num`.\n\nThis is the same mask the previous approach built by doubling, obtained directly.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "array",
              label: "mask",
              chars: true,
              values: ["1", "1", "1"],
              caption: "k ones",
            },
          ],
        },
        {
          title: "Top bit: 1 ^ 1 = 0",
          body:
            "Now XOR `num` with the mask, one column at a time. Top bit: `1 ^ 1 = 0` - XOR of equal bits is 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "num ^ mask",
              rows: [
                ["1", "0", "1"],
                ["1", "1", "1"],
                ["0", "", ""],
              ],
              states: { "0,0": "compare", "1,0": "compare", "2,0": "found" },
              caption: "column 0: 1 ^ 1",
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "Middle bit: 0 ^ 1 = 1",
          body: "Middle column: `0 ^ 1 = 1` - different bits give 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "num ^ mask",
              rows: [
                ["1", "0", "1"],
                ["1", "1", "1"],
                ["0", "1", ""],
              ],
              states: { "0,1": "compare", "1,1": "compare", "2,1": "found" },
              caption: "column 1: 0 ^ 1",
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
          ],
        },
        {
          title: "Low bit: 1 ^ 1 = 0",
          body: "Low column: `1 ^ 1 = 0`. The result is `010`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "num ^ mask",
              rows: [
                ["1", "0", "1"],
                ["1", "1", "1"],
                ["0", "1", "0"],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,2": "found" },
              caption: "column 2: 1 ^ 1",
            },
            { kind: "calc", left: "1", op: "^", right: "1", result: "0" },
          ],
        },
        {
          title: "010 = 2 → return 2",
          body:
            "Read `010` as a number: `0·4 + 1·2 + 0·1 = 2`.\n\nFour operations total - bit length, shift, subtract, XOR - so this is O(1) regardless of how large `num` is.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result bits",
              chars: true,
              values: ["0", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
