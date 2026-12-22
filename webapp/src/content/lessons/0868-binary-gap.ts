import type { Lesson } from "../../lib/types";

export const binaryGap: Lesson = {
  question: 868,
  statement:
    "Given a positive integer `n`, return the longest distance between any two adjacent `1`s in the binary representation of `n`. The distance is the number of bit positions between them - neighbouring `1`s have distance 1. If `n` has fewer than two `1`s, return `0`.",
  example: {
    input: "n = 22",
    output: "2",
    explanation: "22 = 10110₂. The 1s sit at bit positions 1, 2 and 4, so the gaps are 1 and 2 - the longest is 2.",
  },
  tags: ["Bit Manipulation", "Math"],
  approaches: [
    {
      id: "binary-string",
      name: "Binary string scan",
      tagline: "Turn n into text, walk the characters, and remember where the last 1 was.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "bits = bin(n)[2:]",
        "best = 0",
        "prev = -1",
        "for i, ch in enumerate(bits):",
        "    if ch == '1':",
        "        if prev != -1:",
        "            best = max(best, i - prev)",
        "        prev = i",
        "return best",
      ],
      code: `def binary_gap(n):
    bits = bin(n)[2:]
    best = 0
    prev = -1
    for i, ch in enumerate(bits):
        if ch == '1':
            if prev != -1:
                best = max(best, i - prev)
            prev = i
    return best`,
      steps: [
        {
          title: "22 in binary is 10110",
          body:
            "`bin(22)` gives `'0b10110'`; slicing off the `0b` prefix leaves the five digits. Read left to right, they are indices 0 to 4.\n\nThe 1s sit at indices 0, 2 and 4 - those are the only places a gap can start or end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              caption: "index i runs 0..4 from left to right",
            },
            { kind: "vars", items: [{ name: "n", value: "22" }, { name: "bits", value: "10110" }] },
          ],
        },
        {
          title: "best = 0, prev = -1",
          body:
            "`best` stores the widest gap seen so far. `prev` stores the index of the most recent 1 - `-1` is a sentinel meaning no 1 has been seen yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "prev", value: "-1" }] },
          ],
        },
        {
          title: "i = 0: first 1",
          body:
            "At `i = 0` the character is `'1'`. Since `prev == -1` there is no earlier 1 to measure against, so the gap check is skipped and we only record `prev = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0", state: "new" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: measure 2 - 0",
          body:
            "The `'0'` at index 1 is skipped. At `i = 2` another 1 appears. Before touching `best`, compute the distance to the previous 1: `2 - 0 = 2`.\n\nThe arc connects the two 1s being measured.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "visited", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "2 - 0", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "2 beats 0: best = 2",
          body:
            "`max(0, 2) = 2`, so `best` becomes 2 and `prev` moves to 2. The first gap is locked in.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "best", value: "0 → 2", state: "found" },
                { name: "prev", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 4: measure 4 - 2",
          body: "The last 1 is at index 4. Compute the distance from the previous 1: `4 - 2 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "visited", 2: "visited", 4: "active" },
              connectors: [{ from: 2, to: 4, label: "4 - 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "max(2, 2) = 2",
          body: "The new gap ties the old one - it is not strictly bigger - so `best` keeps the value 2. `prev` becomes 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "best", value: "2" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The string is exhausted, so return `best = 2`. For `n = 22` that is correct: the widest run of zeros between two 1s is the single `0` between bits 2 and 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "n = 22" },
          ],
        },
      ],
    },
    {
      id: "bit-scan",
      name: "Bit scan",
      tagline: "Never build a string: read the lowest bit, shift it away, and track the position of each 1.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "prev = -1",
        "pos = 0",
        "while n > 0:",
        "    if n & 1:",
        "        if prev != -1:",
        "            best = max(best, pos - prev)",
        "        prev = pos",
        "    n >>= 1",
        "    pos += 1",
        "return best",
      ],
      code: `def binary_gap(n):
    best = 0
    prev = -1
    pos = 0
    while n > 0:
        if n & 1:
            if prev != -1:
                best = max(best, pos - prev)
            prev = pos
        n >>= 1
        pos += 1
    return best`,
      steps: [
        {
          title: "Peel bits from the right",
          body:
            "`n & 1` reads the lowest bit and `n >>= 1` drops it, so we visit bit 0, then bit 1, and so on. `pos` tracks which bit we are on.\n\n`prev` remembers the position of the last 1 and `best` the widest gap. The small labels under the cells are bit positions - the scan starts at the right end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 4 }],
              caption: "bit 0 is the rightmost cell",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "22" },
                { name: "best", value: "0" },
                { name: "prev", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "pos = 0: 22 & 1 = 0",
          body:
            "Compute the lowest bit first: `22 & 1 = 0`. It is a zero, so there is no 1 to record - the only action is the shift `n = 22 >> 1 = 11`, `pos = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 4 }],
              states: { 4: "active" },
            },
            { kind: "calc", left: "22", op: "&", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "22 → 11" },
                { name: "pos", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "pos = 1: first 1",
          body:
            "`11 & 1 = 1`. This bit is a 1 and `prev` is still `-1`, so there is nothing to measure yet. Record `prev = 1`, then shift: `n = 5`, `pos = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 3 }],
              states: { 4: "visited", 3: "active" },
            },
            { kind: "calc", left: "11", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1", state: "new" },
                { name: "n", value: "11 → 5" },
                { name: "pos", value: "1 → 2" },
              ],
            },
          ],
        },
        {
          title: "pos = 2: 5 & 1 = 1",
          body:
            "Another 1 at `pos = 2`. Now `prev = 1` is set, so this 1 closes a gap - measure it before updating anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 2 }],
              states: { 4: "visited", 3: "visited", 2: "active" },
            },
            { kind: "calc", left: "5", op: "&", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1" },
                { name: "pos", value: "2" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Measure: 2 - 1 = 1",
          body:
            "The distance between the two 1s is `pos - prev = 2 - 1 = 1`. Only the subtraction happens here - the comparison comes next.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 3: "found", 2: "active" },
              connectors: [{ from: 3, to: 2, label: "2 - 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "max(0, 1) = 1",
          body:
            "The new gap beats `best = 0`, so `best` becomes 1. Then `prev = 2` and the loop shifts on: `n = 2`, `pos = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "best", value: "0 → 1", state: "found" },
                { name: "prev", value: "2" },
                { name: "pos", value: "3" },
              ],
            },
          ],
        },
        {
          title: "pos = 3: 2 & 1 = 0",
          body: "`2 & 1 = 0` - a zero bit, no gap to record. Shift: `n = 1`, `pos = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 1 }],
              states: { 4: "visited", 3: "visited", 2: "visited", 1: "active" },
            },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2 → 1" },
                { name: "pos", value: "3 → 4" },
              ],
            },
          ],
        },
        {
          title: "pos = 4: measure 4 - 2",
          body: "The last bit is a 1. Compute the gap to the previous 1 at position 2: `4 - 2 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits of 22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              pointers: [{ name: "pos", index: 0 }],
              states: { 0: "active", 2: "visited", 3: "visited", 4: "visited" },
              connectors: [{ from: 2, to: 0, label: "4 - 2", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "max(1, 2) = 2",
          body: "2 beats 1, so `best = 2`. Then `n = 1 >> 1 = 0` and the while loop ends - no bits left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "best", value: "1 → 2", state: "found" },
                { name: "n", value: "1 → 0" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body: "Every bit was inspected once: O(log n) time, O(1) extra space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "n = 22" }],
        },
      ],
    },
    {
      id: "lowbit-jumps",
      name: "Lowbit jumps",
      tagline: "Hop from 1 to 1 with n & -n, and read each distance from the bit lengths. Zeros are skipped for free.",
      time: "O(number of 1 bits)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "prev = n & -n        # lowest set bit",
        "n &= n - 1           # remove it",
        "while n:",
        "    curr = n & -n    # next set bit",
        "    best = max(best, curr.bit_length() - prev.bit_length())",
        "    prev = curr",
        "    n &= n - 1",
        "return best",
      ],
      code: `def binary_gap(n):
    best = 0
    prev = n & -n
    n &= n - 1
    while n:
        curr = n & -n
        best = max(best, curr.bit_length() - prev.bit_length())
        prev = curr
        n &= n - 1
    return best`,
      steps: [
        {
          title: "Work only with the 1 bits",
          body:
            "`n & -n` is the lowbit trick: it isolates the lowest set bit as a power of two, because `-n` is the two's complement `~n + 1`. Clearing that bit with `n &= n - 1` jumps straight to the next 1 - zeros are skipped for free.\n\n22 has three 1 bits, so the loop runs only twice.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found", 2: "found", 3: "found" },
              caption: "the set bits of 22 are at positions 4, 2 and 1",
            },
            { kind: "vars", items: [{ name: "n", value: "22" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "prev = 22 & -22 = 2",
          body:
            "`-22` in two's complement ends in `...1010`, so `22 & -22 = 2` = `10₂`. `prev` now holds the lowest 1, which sits at bit position 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "22", op: "&", right: "-22", result: "2" },
            {
              kind: "array",
              label: "22",
              chars: true,
              values: ["1", "0", "1", "1", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 3: "active" },
              pointers: [{ name: "prev", index: 3 }],
            },
          ],
        },
        {
          title: "Clear it: 22 & 21 = 20",
          body:
            "`n &= n - 1` removes the lowest 1: `22 & 21 = 20` = `10100₂`. The bit at position 1 is gone from `n`, but `prev` still remembers it - that is how the distance to the next 1 is measured.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "22", op: "&", right: "21", result: "20" },
            {
              kind: "array",
              label: "20",
              chars: true,
              values: ["1", "0", "1", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "found", 2: "found", 3: "visited" },
              caption: "bit 1 cleared, bits 4 and 2 remain",
            },
          ],
        },
        {
          title: "curr = 20 & -20 = 4",
          body: "The next 1 in `n` is at bit 2: `20 & -20 = 4` = `100₂`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "20", op: "&", right: "-20", result: "4" },
            {
              kind: "array",
              label: "20",
              chars: true,
              values: ["1", "0", "1", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "curr", index: 2 }],
            },
          ],
        },
        {
          title: "Measure: bits(4) - bits(2)",
          body:
            "A power of two `2^k` has `bit_length = k + 1`. So the distance between the 1s is `bit_length(curr) - bit_length(prev) = 3 - 2 = 1`.\n\nThis step is only the subtraction - the max decision follows.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "gap = bits(4) − bits(2)",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            {
              kind: "array",
              label: "20",
              chars: true,
              values: ["1", "0", "1", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 2: "active", 3: "compare" },
              connectors: [{ from: 3, to: 2, label: "gap 1", tone: "amber" }],
            },
          ],
        },
        {
          title: "max(0, 1) = 1",
          body:
            "`best` becomes 1, `prev` moves to 4, and clearing the bit `20 & 19 = 16` leaves only position 4 in `n`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "best", value: "0 → 1", state: "found" },
                { name: "prev", value: "4" },
                { name: "n", value: "20 → 16" },
              ],
            },
          ],
        },
        {
          title: "curr = 16 & -16 = 16",
          body: "Only bit 4 remains: `16 & -16 = 16` = `10000₂`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "16", op: "&", right: "-16", result: "16" },
            {
              kind: "array",
              label: "16",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "curr", index: 0 }],
            },
          ],
        },
        {
          title: "Measure: 5 - 3 = 2",
          body: "`bit_length(16) = 5` and `bit_length(4) = 3`, so the gap is `5 - 3 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "gap = bits(16) − bits(4)",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
            },
            {
              kind: "array",
              label: "16",
              chars: true,
              values: ["1", "0", "0", "0", "0"],
              indexLabels: [4, 3, 2, 1, 0],
              states: { 0: "active", 2: "compare" },
              connectors: [{ from: 2, to: 0, label: "gap 2", tone: "amber" }],
            },
          ],
        },
        {
          title: "max(1, 2) = 2",
          body: "The widest gap is now 2. Clearing the last bit gives `16 & 15 = 0`, so the while loop stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "best", value: "1 → 2", state: "found" },
                { name: "n", value: "16 → 0" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Only the 1 bits were touched: for a number with k ones this is k jumps instead of log n shifts.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "n = 22 · three 1 bits" }],
        },
      ],
    },
  ],
};
