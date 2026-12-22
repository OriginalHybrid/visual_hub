import type { Lesson } from "../../lib/types";

export const numberOfStepsToReduceBinaryToOne: Lesson = {
  question: 1404,
  statement:
    "Given the binary representation of an integer as a string `s`, return the number of steps to reduce it to `1`. In each step: if the current number is even, divide it by 2; if it is odd, add 1.",
  example: {
    input: 's = "1101"',
    output: "6",
    explanation: "1101 = 13: 13 → 14 → 7 → 8 → 4 → 2 → 1 takes six steps.",
  },
  tags: ["String", "Bit Manipulation", "Math"],
  approaches: [
    {
      id: "int-simulation",
      name: "Simulate with integers",
      tagline: "Convert the bits to a number and follow the two rules literally, one step at a time.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = int(s, 2)",
        "steps = 0",
        "while n > 1:",
        "    if n % 2 == 0:",
        "        n //= 2",
        "    else:",
        "        n += 1",
        "    steps += 1",
        "return steps",
      ],
      code: `def num_steps(s):
    n = int(s, 2)
    steps = 0
    while n > 1:
        if n % 2 == 0:
            n //= 2
        else:
            n += 1
        steps += 1
    return steps`,
      steps: [
        {
          title: "Parse 1101 as base 2",
          body:
            "`int(s, 2)` turns the bit string into a normal integer: each bit is a power of two, so `1·8 + 1·4 + 0·2 + 1·1 = 13`.\n\nFrom here the loop only does arithmetic - but the bits stay useful: the last bit of a number tells its parity.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              indexLabels: [8, 4, 2, 1],
              caption: "small numbers: the place value of each bit",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "13" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Check parity: 13 is odd",
          body:
            "Before picking a branch, compute `13 % 2 = 1`. A remainder of 1 means odd - and in binary that is simply the last bit being 1 (highlighted).\n\nOdd numbers fall into the `else`: add 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 1101",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 3: "active" },
              caption: "last bit 1 → odd",
            },
            {
              kind: "calc",
              left: "13",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → add 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "13" },
                { name: "steps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "13 + 1 = 14, steps = 1",
          body:
            "Add one and count the step: `13 + 1 = 14`. In binary `1101 + 1 = 1110` - the trailing 1 flips to 0 and carries left.\n\n14 is even, so the next branch will halve it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n = 1110",
              values: ["1", "1", "1", "0"],
              chars: true,
              states: { 2: "found", 3: "compare" },
              caption: "1101 + 1 = 1110",
            },
            { kind: "calc", left: "13", op: "+", right: "1", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "14" },
                { name: "steps", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check parity: 14 is even",
          body:
            "`14 % 2 = 0` - the last bit is 0, so the number is even and the `if` branch divides by 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 1110",
              values: ["1", "1", "1", "0"],
              chars: true,
              states: { 3: "active" },
              caption: "last bit 0 → even",
            },
            {
              kind: "calc",
              left: "14",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → halve",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "14" },
                { name: "steps", value: "1" },
              ],
            },
          ],
        },
        {
          title: "14 // 2 = 7, steps = 2",
          body:
            "Halve it: `14 // 2 = 7`. In binary the last bit is dropped: `1110 → 111`.\n\n7 is odd again, so the next move is +1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "n = 111",
              values: ["1", "1", "1"],
              chars: true,
              states: { 2: "active" },
            },
            { kind: "calc", left: "14", op: "//", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "steps", value: "2" },
              ],
            },
          ],
        },
        {
          title: "7 is odd → 8, steps = 3",
          body:
            "Parity first: `7 % 2 = 1` → odd → add 1: `7 + 1 = 8`. In binary every bit was 1, so the carry flips them all: `111 + 1 = 1000`.\n\nThe pattern is clear now: an odd number always becomes even after +1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n = 111",
              values: ["1", "1", "1"],
              chars: true,
              states: { 0: "active", 1: "compare", 2: "compare" },
              caption: "all ones carry: 111 + 1 = 1000",
            },
            { kind: "calc", left: "7", op: "%", right: "2", result: "1", verdictText: "odd" },
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "steps", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Even all the way down",
          body:
            "Every value left is even, so each step just drops the last bit: `8 // 2 = 4`, `4 // 2 = 2`, `2 // 2 = 1`. That is three more steps, so `steps = 6`.\n\nThe loop stops as soon as n reaches 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "n = 1",
              values: ["1"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "steps", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return steps = 6",
          body:
            "n is 1, the loop is over, and `steps = 6` is returned. The full journey: 13 → 14 → 7 → 8 → 4 → 2 → 1.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is only the easy approach",
            text: "Every add and halve touches all n bits, and there are O(n) steps - O(n²) bit work for a 500-bit string. The last approach charges each bit exactly once.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "1" },
                { name: "steps", value: "6", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "13 → 14 → 7 → 8 → 4 → 2 → 1",
            },
          ],
        },
      ],
    },
    {
      id: "string-simulation",
      name: "Simulate the bit string",
      tagline: "Keep the digits and apply the same rules on the string: drop a 0, or add 1 with a carry walk.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "bits = list(s)",
        "steps = 0",
        "while len(bits) > 1:",
        "    if bits[-1] == '0':          # even → halve",
        "        bits.pop()",
        "    else:                       # odd → add 1",
        "        i = len(bits) - 1",
        "        while i >= 0 and bits[i] == '1':",
        "            bits[i] = '0'",
        "            i -= 1",
        "        if i >= 0: bits[i] = '1'",
        "        else: bits.insert(0, '1')",
        "    steps += 1",
        "return steps",
      ],
      code: `def num_steps(s):
    bits = list(s)
    steps = 0
    while len(bits) > 1:
        if bits[-1] == '0':
            bits.pop()
        else:
            i = len(bits) - 1
            while i >= 0 and bits[i] == '1':
                bits[i] = '0'
                i -= 1
            if i >= 0:
                bits[i] = '1'
            else:
                bits.insert(0, '1')
        steps += 1
    return steps`,
      steps: [
        {
          title: "Keep the digits: bits = 1101",
          body:
            "No integer conversion - operate on the digits themselves. The rules translate directly: an even number ends in 0, so halving just drops that 0; an odd number ends in 1, so adding 1 is binary addition.\n\nThe loop runs until a single bit is left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "1", "0", "1"],
              chars: true,
            },
            { kind: "vars", items: [{ name: "steps", value: "0" }] },
          ],
        },
        {
          title: "Last bit is 1 → odd",
          body:
            "Only the last bit decides parity: it is `1`, so the number is odd and we take the `else` branch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "last", index: 3 }],
              caption: "only the last bit decides parity",
            },
            { kind: "vars", items: [{ name: "last bit", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Add 1: 1101 + 1 = 1110",
          body:
            "Binary addition starts at the right: the last `1` becomes `0` and a carry moves left; the `0` it lands on becomes `1`. Count one step.\n\nThe inner `while` is exactly this carry walk.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "1", "1", "0"],
              chars: true,
              states: { 2: "found", 3: "compare" },
              connectors: [{ from: 3, to: 2, label: "carry", tone: "amber" }],
            },
            { kind: "calc", left: "1101", op: "+", right: "1", result: "1110" },
            { kind: "vars", items: [{ name: "steps", value: "1" }] },
          ],
        },
        {
          title: "Drop the trailing 0",
          body:
            "The last bit is 0 → even → divide by 2. In binary that is just `bits.pop()`.\n\nOne step counted; the remaining value is 7 (`111`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits = 111",
              values: ["1", "1", "1"],
              chars: true,
              states: { 2: "active" },
              caption: "1110 → 111: the trailing 0 was dropped",
            },
            { kind: "vars", items: [{ name: "steps", value: "2" }] },
          ],
        },
        {
          title: "Carry through three ones",
          body:
            "Odd again. Adding 1 flips every trailing 1 to 0 and plants a 1 in front: `111 + 1 = 1000`.\n\nInside the carry loop `i` walked past the front (i = -1), so `bits.insert(0, '1')` puts the new leading bit in place.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: ["1", "0", "0", "0"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" },
              connectors: [{ from: 3, to: 0, label: "carry", tone: "amber" }],
            },
            { kind: "calc", left: "111", op: "+", right: "1", result: "1000" },
            { kind: "vars", items: [{ name: "steps", value: "3" }] },
          ],
        },
        {
          title: "Drop a zero",
          body:
            "The last bit is 0, so pop it. `steps = 4`, and the value is 4 (`100`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits = 100",
              values: ["1", "0", "0"],
              chars: true,
              states: { 1: "muted", 2: "muted" },
              caption: "1000 → 100",
            },
            { kind: "vars", items: [{ name: "steps", value: "4" }] },
          ],
        },
        {
          title: "Two more zeros",
          body:
            "Both remaining values are even: pop → `10`, pop → `1`. That is `steps = 6`.\n\nOnly the leading 1 is left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits = 1",
              values: ["1"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "steps", value: "6" }] },
          ],
        },
        {
          title: "Return steps = 6",
          body:
            "The loop condition `len(bits) > 1` fails and `steps` is returned: 6, matching the integer simulation.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "vars", items: [{ name: "steps", value: "6", state: "found" }] },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "right-to-left-scan",
      name: "Right-to-left bit scan",
      tagline: "Charge each bit for the operations it causes: odd costs 2, even costs 1, and the carry tells you which.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "steps, carry = 0, 0",
        "for i from len(s)-1 down to 1:    # skip the leading bit",
        "    bit = int(s[i]) + carry",
        "    if bit == 1:                 # odd → add 1, then halve",
        "        carry = 1",
        "        steps += 2",
        "    else:                        # even → halve only",
        "        steps += 1",
        "return steps + carry            # leftover carry → one last halve",
      ],
      code: `def num_steps(s):
    steps, carry = 0, 0
    for i in range(len(s) - 1, 0, -1):
        bit = int(s[i]) + carry
        if bit == 1:
            carry = 1
            steps += 2
        else:
            steps += 1
    return steps + carry`,
      steps: [
        {
          title: "Skip the leading bit",
          body:
            "Each step either halves the number (1 step) or adds 1 and halves it (2 steps). Instead of doing the steps, charge each bit for the operations it causes, scanning right to left.\n\nThe leading bit is the `1` we stop at, so the loop only visits positions 3, 2 and 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted" },
              pointers: [{ name: "i", index: 3 }],
              caption: "the leading bit is never visited",
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "carry", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: bit = 1 + 0",
          body:
            "The value that matters at this position is the bit plus the carry arriving from the right. Nothing has carried yet, so `bit = 1 + 0 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Odd → carry = 1, steps += 2",
          body:
            "`bit == 1` means the number is odd at this moment: one step adds 1 (setting the carry) and one step halves. Charge both: `steps = 2`, `carry = 1`.\n\nThat carry is the +1 still rippling left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "2" },
                { name: "carry", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: bit = 0 + 1",
          body:
            "Move one position left. The carry from the previous odd step arrives here: `bit = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Odd again → steps = 4",
          body:
            "Another odd position: charge two more steps and keep the carry. `steps = 4`, `carry = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "4" },
                { name: "carry", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: bit = 1 + 1",
          body:
            "One more position left: `1 + 1 = 2`. A sum of 2 is not odd - it means the bit is 0 after the carry, so the number is even here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Even → steps = 5",
          body:
            "Only a halve is charged: `steps = 5`. The carry is not cleared - it is still 1 when the loop ends, and the return line accounts for it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "5" },
                { name: "carry", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return steps + carry = 6",
          body:
            "The carry survived past the leading bit: `1...` + 1 became `10...`, so one last halving is owed. `5 + 1 = 6`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "5", op: "+", right: "1", result: "6", verdict: "match", verdictText: "final answer" },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
