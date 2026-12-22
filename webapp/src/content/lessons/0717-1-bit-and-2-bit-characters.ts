import type { Lesson } from "../../lib/types";

export const oneBitAndTwoBitCharacters: Lesson = {
  question: 717,
  statement:
    "A binary array encodes two kinds of characters: the 1-bit character `0`, and the 2-bit characters `10` and `11`. Given `bits`, which always ends with a 0, return true if the last bit must be decoded as a 1-bit character.",
  example: {
    input: "bits = [1, 0, 0]",
    output: "true",
    explanation: "The only decoding is [1, 0] followed by [0] - the last character is the 1-bit 0.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "try-every-cut",
      name: "Try every cut",
      tagline: "Cut the array into pieces of 1 or 2 bits every possible way, keep the valid cuts, and look at the last piece.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        "for mask in 0 .. 2^(n-1) - 1:        # every cut pattern",
        "    chunks = cut bits by mask       # pieces of 1 or 2 bits",
        "    ok = every chunk is 0, 10 or 11",
        "    if ok and the last chunk has 1 bit:",
        "        return True",
        "return False",
      ],
      code: `def is_one_bit_character(bits):
    n = len(bits)
    for mask in range(1 << (n - 1)):
        chunks, i = [], 0
        while i < n:
            size = 1 + ((mask >> i) & 1)
            chunks.append(bits[i:i + size])
            i += size
        ok = all(c == [0] or (len(c) == 2 and c[0] == 1) for c in chunks)
        if ok and len(chunks[-1]) == 1:
            return True
    return False`,
      steps: [
        {
          title: "Every way to cut the array",
          body:
            "Decoding is just cutting `bits` into pieces: the 1-bit piece `0`, or a 2-bit piece `10` / `11`. The most literal solution tries **every cut**, validates it, and stops at the first valid cut whose last piece is a single bit.\n\nWith `n = 3` there are `2^(n-1) = 4` cut masks. Mask bit `k` set means “start a 2-bit piece at index k”.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "bits", values: [1, 0, 0], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "cut masks", value: "2^(n-1) = 4" },
              ],
            },
          ],
        },
        {
          title: "mask = 0 → pieces 1 | 0 | 0",
          body:
            "Mask 0 sets no bit, so `i` always advances by 1 and every piece is a single bit: `[1]`, `[0]`, `[0]`.\n\nThe colours mark the piece boundaries - next each piece is checked against the grammar.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "active", 1: "compare", 2: "visited" },
              caption: "one colour per piece",
            },
            {
              kind: "vars",
              items: [
                { name: "chunk 0", value: "[1]" },
                { name: "chunk 1", value: "[0]" },
                { name: "chunk 2", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "[1] is not a character → reject",
          body:
            "A 1-bit piece must be exactly `0`, and `[1]` is not `[0]`. The first piece already fails, so mask 0 is thrown away no matter what the last piece is.\n\nOnly `[0]`, `[1, 0]` and `[1, 1]` are legal pieces.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "compare", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "[1]", op: "==", right: "[0]", result: "False" },
            { kind: "vars", items: [{ name: "mask 0", value: "rejected", state: "muted" }] },
          ],
        },
        {
          title: "mask = 1 → pieces 10 | 0",
          body:
            "Next mask: bit 0 is set, so the piece starting at index 0 takes 2 bits: `[1, 0]`. The jump lands on index 2, the last bit, which becomes `[0]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "active", 1: "active", 2: "compare" },
              caption: "one colour per piece",
            },
            {
              kind: "vars",
              items: [
                { name: "chunk 0", value: "[1, 0]" },
                { name: "chunk 1", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Validate: 10 and 0 are legal",
          body:
            "`[1, 0]` starts with 1 → a legal 2-bit character. `[0]` is the legal 1-bit character. Every piece passes **and** the last piece has length 1, so the `if` is true.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "len(last)",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "last piece is a 1-bit character",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Mask 1 is a valid decoding that ends with a 1-bit piece, so the answer is true and the remaining masks are never tested.\n\nThat early exit hides the real cost: for `n = 1000` there would be `2^999` masks to try in the worst case.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "mask 1 decodes as [1, 0] + [0]" },
          ],
        },
      ],
    },
    {
      id: "walk-by-width",
      name: "Walk by bit width",
      tagline: "Read left to right: a 1 swallows the next bit, a 0 stands alone. See where you land.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i < n - 1:                 # never step onto the last bit",
        "    if bits[i] == 1:",
        "        i += 2                  # a 2-bit character",
        "    else:",
        "        i += 1                  # a 1-bit character",
        "return i == n - 1               # did we land exactly on the last bit?",
      ],
      code: `def is_one_bit_character(bits):
    i, n = 0, len(bits)
    while i < n - 1:
        if bits[i] == 1:
            i += 2
        else:
            i += 1
    return i == n - 1`,
      steps: [
        {
          title: "Walk by whole characters",
          body:
            "Forget trying cuts - the grammar is deterministic. A `1` **must** start a 2-bit character (`10` or `11`), and a `0` is a complete 1-bit character. So jump through the array by the size you just read.\n\nThe loop stops at `n - 1`: the last bit is never stepped on, only landed on.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "bits", values: [1, 0, 0], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "bits[0] = 1 → 2-bit character",
          body:
            "Read the bit under `i`: `bits[0] = 1`. Only 2-bit characters start with 1, so this character needs a partner - the next bit belongs to it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "starts a 2-bit character",
            },
          ],
        },
        {
          title: "Jump: i = 0 + 2 = 2",
          body:
            "Advance by 2, swallowing index 1 as the second bit of the character. `i` now points at the last bit - exactly where the loop refuses to go.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Loop check: 2 < 2 → exit",
          body:
            "The `while` compares `i` with `n - 1 = 2`. It is false, so the walk ends. A 2-bit character that swallowed the last bit would have pushed `i` to 3 instead.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "Return i == n - 1 → True",
          body:
            "`i` landed exactly on the last index, so the final `0` was never part of a preceding `1` - it stands alone as a 1-bit character.\n\nContrast `bits = [0, 1, 0]`: `i` walks 0 → 1 → 3, overshoots the last index, and the answer is false.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "landed on the last bit",
            },
            { kind: "answer", label: "return", value: "True", sub: "the last 0 is a 1-bit character" },
          ],
        },
      ],
    },
    {
      id: "reverse-parity",
      name: "Scan back from the end",
      tagline: "Only the run of 1s just before the final 0 matters - count it from the right and stop at the first 0.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "parity = 0",
        "for i from n - 2 down to 0:",
        "    if bits[i] == 0:",
        "        break                 # the final run of 1s is over",
        "    parity ^= 1               # flip once per 1",
        "return parity == 0            # even run → last 0 is alone",
      ],
      code: `def is_one_bit_character(bits):
    parity = 0
    for i in range(len(bits) - 2, -1, -1):
        if bits[i] == 0:
            break
        parity ^= 1
    return parity == 0`,
      steps: [
        {
          title: "Only the tail of 1s matters",
          body:
            "Every `1` needs a partner to its right. The final `0` is a 1-bit character exactly when the run of 1s just before it has **even** length: those 1s pair up as `10` / `11`. An odd run leaves one 1 that must pair with the final 0.\n\nInstead of walking the whole array, scan left from `n - 2` and stop at the first 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "bits", values: [1, 0, 0], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "parity", value: "0" }] },
          ],
        },
        {
          title: "Start at i = n - 2 = 1",
          body:
            "The last index is never inspected - it is the 0 whose fate we are deciding. Start one position to its left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "i", value: "n - 2 = 1" }] },
          ],
        },
        {
          title: "bits[1] = 0 → stop scanning",
          body:
            "Read the bit under `i`: it is 0. A 0 ends the run of 1s immediately - there is nothing to count.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
          ],
        },
        {
          title: "Break: the run has length 0",
          body:
            "`break` exits the loop with `parity` untouched: the run of 1s before the final 0 is empty, which is even.\n\nOn a longer tail the flips matter: for `bits = [1, 0, 1, 0]` the scan flips once at index 2, breaks at index 1, and returns false - there the last 0 is claimed by `10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 0, 0],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "parity", value: "0" },
                { name: "run length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "parity == 0 → return True",
          body:
            "Even run → no 1 is left over → the last 0 stands alone. Compute the comparison and return it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "bits", values: [1, 0, 0], states: { 2: "found" } },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "even run → last 0 is alone",
            },
            { kind: "answer", label: "return", value: "True", sub: "bits = [1, 0, 0]" },
          ],
        },
      ],
    },
  ],
};
