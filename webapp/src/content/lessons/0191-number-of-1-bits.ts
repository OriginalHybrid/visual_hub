import type { Lesson } from "../../lib/types";

export const numberOf1Bits: Lesson = {
  question: 191,
  statement:
    "Given an unsigned integer `n`, return the number of `1` bits it has (its Hamming weight). In Python `n` is a plain non-negative int - only its bit pattern matters.",
  example: {
    input: "n = 11 (binary 1011)",
    output: "3",
    explanation: "1011 contains three 1-bits.",
  },
  tags: ["Bit Manipulation", "Divide and Conquer"],
  approaches: [
    {
      id: "string-count",
      name: "Count '1's in the binary string",
      tagline: "Convert n to text and let Python count the ones - the most literal reading of the task.",
      time: "O(32)",
      space: "O(32)",
      pseudocode: [
        "bits = format(n, 'b')   # binary text, no padding",
        "return bits.count('1')",
      ],
      code: `def hamming_weight(n):
    bits = format(n, "b")
    return bits.count("1")`,
      steps: [
        {
          title: "Write n in binary",
          body:
            "`format(n, 'b')` gives n's binary digits with no padding: `format(11, 'b') = '1011'`.\n\nLeading zeros are irrelevant here - they would never change the count of ones.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bits",
              label: "bits",
              bits: [1, 0, 1, 1],
              group: 4,
              caption: "read left to right, exactly like the string",
            },
            { kind: "vars", items: [{ name: "n", value: "11" }] },
          ],
        },
        {
          title: "First character: '1'",
          body:
            "`count('1')` scans left to right and compares each character with `'1'`. The first one matches, so the running count is 1.\n\nZeros simply fail the test and add nothing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bits",
              label: "bits",
              bits: [1, 0, 1, 1],
              group: 4,
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Second character: '0'",
          body:
            "The next character is `'0'` - no match, so the count stays 1.\n\nThe scan just moves on; nothing is added.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bits",
              label: "bits",
              bits: [1, 0, 1, 1],
              group: 4,
              states: { 0: "visited", 1: "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Two more 1s: count = 3",
          body:
            "The last two characters are both `'1'`: the count becomes 2, then 3.\n\nThree ones in total for `1011`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bits",
              label: "bits",
              bits: [1, 0, 1, 1],
              group: 4,
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Length is not the answer",
          body:
            "The string has length 4, but the answer is the number of matches, not the length. Only the three `'1'` characters pass the test; the single `'0'` is skipped.\n\nThat difference is the whole job of `count('1')`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bits",
              label: "bits",
              bits: [1, 0, 1, 1],
              group: 4,
              states: { 0: "found", 1: "muted", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "tally",
              entries: [
                { key: "'1'", value: "3 matches", state: "found" },
                { key: "'0'", value: "1 skipped", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(bits)", value: "4" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "One line of thinking - but it builds a whole string first. For a 32-bit integer that is 32 characters just to count three ones.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "'1011'.count('1')" }],
        },
      ],
    },
    {
      id: "shift-count",
      name: "Shift right, count low bits",
      tagline: "Read the lowest bit, add it to the count, drop it - until n is zero.",
      time: "O(number of bits)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "while n > 0:",
        "    count = count + (n & 1)",
        "    n = n >> 1",
        "return count",
      ],
      code: `def hamming_weight(n):
    count = 0
    while n:
        count += n & 1
        n >>= 1
    return count`,
      steps: [
        {
          title: "Look at one bit at a time",
          body:
            "Keep n as a number. Each round reads its lowest bit with `n & 1`, adds that to `count`, then shifts n right to expose the next bit.\n\nn = 11 = `1011`, count = 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 1, 1],
              group: 4,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "11 & 1 = 1 → count 1",
          body:
            "Compute the lowest bit first: `11 & 1` keeps only bit 0, so `1011 & 0001 = 0001` = 1.\n\nOnly now does the count change: `0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 1, 1],
              group: 4,
              states: { 3: "active" },
            },
            { kind: "calc", left: "11", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "bit", value: "1", state: "new" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Shift: 11 >> 1 = 5",
          body:
            "Drop the bit we just counted: `11 >> 1 = 5` = `101`.\n\nThe number is one bit shorter, so the next lowest bit is now the last cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bits",
              label: "n after >> 1",
              bits: [1, 0, 1],
              group: 4,
            },
            { kind: "calc", left: "11", op: ">>", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "n", value: "5", state: "active" }] },
          ],
        },
        {
          title: "5 & 1 = 1 → count 2",
          body:
            "`101 & 001 = 001` = 1, so `count` becomes `1 + 1 = 2`.\n\nThe second 1-bit has been found.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 1],
              group: 4,
              states: { 2: "active" },
            },
            { kind: "calc", left: "5", op: "&", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Shift: 5 >> 1 = 2",
          body: "`5 >> 1 = 2` = `10`. One more bit of n is gone.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bits",
              label: "n after >> 1",
              bits: [1, 0],
              group: 4,
            },
            { kind: "calc", left: "5", op: ">>", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "n", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 & 1 = 0 → count stays 2",
          body:
            "`10 & 01 = 00` = 0. This bit is a zero, so the count does not move.\n\nThen `2 >> 1 = 1` = `1` - only one bit left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1, 0],
              group: 4,
              states: { 1: "active" },
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "n next", value: "1" }] },
          ],
        },
        {
          title: "1 & 1 = 1 → count 3",
          body:
            "`1 & 1 = 1`, so the count becomes 3. Then `1 >> 1 = 0` empties n.\n\nEvery bit has been visited exactly once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1],
              group: 4,
              states: { 0: "active" },
            },
            { kind: "calc", left: "1", op: "&", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "n = 0 → return 3",
          body:
            "`while n` sees 0 and stops, and `count = 3` is returned.\n\nThe work is proportional to n's bit length - and for a sparse number we still scan every bit, even the zeros.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "0", state: "muted" },
                { name: "count", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "three 1-bits in 1011" },
          ],
        },
      ],
    },
    {
      id: "clear-lowest-bit",
      name: "Clear the lowest set bit",
      tagline: "n & (n - 1) deletes exactly one 1-bit per round - count the rounds until n is zero.",
      time: "O(number of 1 bits)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "while n > 0:",
        "    n = n & (n - 1)   # delete the lowest 1",
        "    count += 1",
        "return count",
      ],
      code: `def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`,
      steps: [
        {
          title: "Every round deletes one 1",
          body:
            "`n - 1` flips the lowest 1-bit to 0 and turns every 0 below it into 1. ANDing with n keeps everything above that bit unchanged and clears it. So `n & (n - 1)` removes exactly one 1 per round.\n\nThe loop runs once per 1-bit, not once per bit. n = 11 = `1011`, count = 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 1, 1],
              group: 4,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11 (1011)" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: n - 1 = 1010",
          body:
            "Compute the subtraction first: `11 - 1 = 10` = `1010`. The lowest 1 (at bit 0) became 0 and every bit below it - none here - would become 1.\n\nNow this is ready to be ANDed with n.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1011", op: "−", right: "1", result: "1010" },
            {
              kind: "bits",
              label: "n - 1",
              bits: [1, 0, 1, 0],
              group: 4,
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Round 1: 1011 & 1010 = 1010",
          body:
            "AND the two patterns: `1011 & 1010 = 1010`. The lowest 1 is gone; the higher bits are untouched because they are identical in both numbers.\n\nn becomes 10, count becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1011", op: "&", right: "1010", result: "1010" },
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 1, 0],
              group: 4,
              states: { 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10 (1010)", state: "active" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 2: 1010 & 1001 = 1000",
          body:
            "`n - 1 = 1010 - 1 = 1001` - the lowest 1 (bit 1) drops and bit 0 turns on.\n\n`1010 & 1001 = 1000` = 8. Again exactly one 1 disappeared: n = 8, count = 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1010", op: "&", right: "1001", result: "1000" },
            {
              kind: "bits",
              label: "n",
              bits: [1, 0, 0, 0],
              group: 4,
              states: { 3: "active", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8 (1000)" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 3: 1000 & 0111 = 0000",
          body:
            "`n - 1 = 8 - 1 = 7` = `0111` - all lower bits turn on. AND gives `1000 & 0111 = 0000` = 0.\n\nn = 0 and count = 3: the last 1-bit is cleared.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1000", op: "&", right: "0111", result: "0000" },
            {
              kind: "bits",
              label: "n",
              bits: [0, 0, 0, 0],
              group: 4,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 0 → return 3",
          body:
            "The while condition fails after exactly three rounds - one per 1-bit - and count = 3 is returned.\n\nFor a number with few ones this beats scanning all 32 bits: the loop cost depends on the number of 1s, not on the width.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "3 rounds for 3 ones · O(popcount) time" }],
        },
      ],
    },
  ],
};
