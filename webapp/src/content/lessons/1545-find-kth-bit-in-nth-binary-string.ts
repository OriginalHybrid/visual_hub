import type { Lesson } from "../../lib/types";

export const findKthBitInNthBinaryString: Lesson = {
  question: 1545,
  statement:
    "A binary string is built recursively: `S_1 = 0` and `S_i = S_{i-1} + 1 + reverse(invert(S_{i-1}))` for `i > 1`, where `invert` flips every bit. Given `n` and `k`, return the `k`-th bit (1-indexed) of `S_n`.",
  example: {
    input: "n = 4, k = 11",
    output: '"1"',
    explanation: "S_4 = 011100110110001 and its 11th bit is 1.",
  },
  tags: ["String", "Recursion", "Simulation"],
  approaches: [
    {
      id: "build-the-string",
      name: "Build the string",
      tagline: "Generate S_n level by level, then read the k-th character.",
      time: "O(2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        's = "0"                    # S_1',
        "for i in 2..n:",
        "    inverted = reverse(s) with every bit flipped",
        '    s = s + "1" + inverted  # S_i',
        "return s[k - 1]",
      ],
      code: `def find_kth_bit(n, k):
    s = "0"
    for _ in range(2, n + 1):
        inverted = "".join("1" if c == "0" else "0" for c in reversed(s))
        s = s + "1" + inverted
    return s[k - 1]`,
      steps: [
        {
          title: "Start with S₁",
          body:
            "The base string is a single `0`. Level i has length `2^i - 1`, so `S_4` will be 15 bits long.\n\nWe are after the 11th bit of `S_4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0"],
              chars: true,
              states: { 0: "active" },
              caption: "S_1 · length 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Flip and reverse S₁",
          body:
            "The right half of the next string is `reverse(s)` with every bit flipped: reverse(`0`) = `0`, flip → `1`.\n\nNothing is joined yet - this piece is computed first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: ["0"], chars: true },
            {
              kind: "array",
              label: "flipped reverse",
              values: ["1"],
              chars: true,
              states: { 0: "compare" },
            },
          ],
        },
        {
          title: "S₂ = 0 + 1 + 1",
          body:
            "Concatenate the old string, a middle `1`, and the flipped reverse: `S_2 = 011`.\n\nLength check: `2^2 - 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1"],
              chars: true,
              states: { 1: "active" },
              caption: "S_2 · length 3",
            },
          ],
        },
        {
          title: "Flip and reverse S₂",
          body: "reverse(`011`) = `110`; flip every bit → `001`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: ["0", "1", "1"], chars: true },
            {
              kind: "array",
              label: "flipped reverse",
              values: ["0", "0", "1"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "S₃ = 011 + 1 + 001",
          body: "`S_3 = 0111001`, length `2^3 - 1 = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "1", "0", "0", "1"],
              chars: true,
              caption: "S_3 · length 7",
            },
          ],
        },
        {
          title: "Flip and reverse S₃",
          body: "reverse(`0111001`) = `1001110`; flip every bit → `0110001`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "1", "0", "0", "1"],
              chars: true,
            },
            {
              kind: "array",
              label: "flipped reverse",
              values: ["0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare" },
            },
          ],
        },
        {
          title: "S₄: 15 bits",
          body:
            "`S_4 = 0111001 + 1 + 0110001 = 011100110110001`, length `2^4 - 1 = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "1", "1", "0", "0", "1", "1", "0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              caption: "S_4 · length 15",
            },
          ],
        },
        {
          title: "Read the k-th bit",
          body:
            "`k` is 1-indexed, so read `s[k - 1] = s[10]`: the 11th bit is `1`.\n\nThis approach is simple and exact, but it builds every bit - O(2ⁿ) time and space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "S_4",
              values: ["0", "1", "1", "1", "0", "0", "1", "1", "0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              states: { 10: "found" },
              pointers: [{ name: "k = 11", index: 10 }],
            },
            { kind: "answer", label: "return", value: '"1"', sub: "s[10]" },
          ],
        },
      ],
    },
    {
      id: "recursive-mirror",
      name: "Recursive mirror",
      tagline: "The middle bit is always 1; the right half is the inverted mirror of the left.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        'if n == 1: return "0"          # S_1',
        "length = 2 ** n - 1           # len(S_n)",
        "mid = length // 2 + 1         # middle bit is 1",
        'if k == mid: return "1"',
        "if k < mid: return solve(n - 1, k)",
        "bit = solve(n - 1, length + 1 - k)   # mirrored right half",
        "return flipped(bit)",
      ],
      code: `def find_kth_bit(n, k):
    if n == 1:
        return "0"
    length = 2 ** n - 1
    mid = length // 2 + 1
    if k == mid:
        return "1"
    if k < mid:
        return find_kth_bit(n - 1, k)
    bit = find_kth_bit(n - 1, length + 1 - k)
    return "1" if bit == "0" else "0"`,
      steps: [
        {
          title: "Call solve(4, 11)",
          body:
            "`n = 4` is not 1, so this is not the base case - we must find which part of `S_4` contains position 11.\n\nEach call lowers `n` by one, so the stack is at most n frames deep.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "find_kth_bit", args: "n = 4, k = 11", state: "active" }],
            },
            { kind: "vars", items: [{ name: "k", value: "11" }] },
          ],
        },
        {
          title: "S₄ has length 15",
          body: "A string at level n has `2^n - 1` bits: `2^4 - 1 = 15`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2 ** 4", op: "−", right: "1", result: "15" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "find_kth_bit", args: "n = 4, k = 11", state: "active" }],
            },
          ],
        },
        {
          title: "Middle is position 8",
          body:
            "The middle bit of every `S_n` is `1`: `mid = 15 // 2 + 1 = 8`.\n\nIf `k` were 8 we could return `1` immediately. It is 11, so we keep going.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "15 // 2", op: "+", right: "1", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "11" },
                { name: "mid", value: "8" },
              ],
            },
          ],
        },
        {
          title: "11 is mirrored into S₃",
          body:
            "`k = 11` is greater than `mid = 8`, so it sits in the right half - the reversed, inverted copy of `S_3`. Its mirror position is `15 + 1 - 11 = 5`, and that bit is inverted, so we recurse with `solve(3, 5)` and flip whatever comes back.\n\nWhy `15 + 1 - k`? The right half runs from position 9 to 15, so position 11 pairs with position 5 at the other end.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "15 + 1", op: "−", right: "11", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "active" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "n = 3: length 7",
          body: "Inside `solve(3, 5)`: `S_3` has `2^3 - 1 = 7` bits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2 ** 3", op: "−", right: "1", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "active" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Middle 4 → mirror again to 3",
          body:
            "`mid = 7 // 2 + 1 = 4`, and `k = 5` lies right of it. Mirror: `7 + 1 - 5 = 3`, so recurse `solve(2, 3)` - and flip its answer once more.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "7 + 1", op: "−", right: "5", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 2, k = 3", state: "active" },
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "waiting" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "n = 2: length 3",
          body: "`2^2 - 1 = 3` bits, so the middle is at `3 // 2 + 1 = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "2 ** 2", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "mid", value: "2" },
              ],
            },
          ],
        },
        {
          title: "3 is right of the middle 2",
          body:
            "Mirror: `3 + 1 - 3 = 1`. Now recurse `solve(1, 1)` - this time the position is the very first bit.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3 + 1", op: "−", right: "3", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 1, k = 1", state: "active" },
                { name: "find_kth_bit", args: "n = 2, k = 3", state: "waiting" },
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "waiting" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: n = 1 returns 0",
          body:
            "`S_1` is just `0`, so the innermost call returns `\"0\"`. The stack now unwinds, flipping the bit at every mirrored level.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 1, k = 1 → 0", state: "returning" },
                { name: "find_kth_bit", args: "n = 2, k = 3", state: "waiting" },
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "waiting" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "First flip: 0 → 1",
          body:
            "Back in `solve(2, 3)` we came from a mirrored branch, so invert the child's answer: `0` becomes `1`.\n\nThat `1` is the bit at position 3 of `S_2 = 011`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "find_kth_bit", args: "n = 2, k = 3 → 1", state: "returning" },
                { name: "find_kth_bit", args: "n = 3, k = 5", state: "waiting" },
                { name: "find_kth_bit", args: "n = 4, k = 11", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "child returned", value: "0" },
                { name: "flipped", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind to the top: 1 → 0 → 1",
          body:
            "Each level flips once more: `solve(3, 5)` returns `flip(1) = 0`, then `solve(4, 11)` returns `flip(0) = 1`.\n\nThe 11th bit of `S_4` really is `1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "unwinding",
              frames: [
                { name: "find_kth_bit", args: "n = 4, k = 11 → flip(0) = 1", state: "returning" },
                { name: "find_kth_bit", args: "n = 3, k = 5 → flip(1) = 0", state: "done" },
                { name: "find_kth_bit", args: "n = 2, k = 3 → flip(0) = 1", state: "done" },
              ],
            },
            { kind: "answer", label: "return", value: '"1"', sub: "11th bit of S_4" },
          ],
        },
      ],
    },
    {
      id: "iterative-walk",
      name: "Iterative walk",
      tagline: "Navigate the string structure with a position and an inversion flag - no string ever built.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "flip, length = 0, 2**n - 1",
        "while k > 1:",
        "    if k is the middle: flip ^= 1; stop",
        "    if k is in the right half:",
        "        k, flip = length + 1 - k, flip ^ 1",
        "    length //= 2              # descend one level",
        "return str(flip)",
      ],
      code: `def find_kth_bit(n, k):
    flip, length = 0, 2 ** n - 1
    while k > 1:
        if k == length // 2 + 1:
            flip ^= 1
            break
        if k > length // 2:
            k, flip = length + 1 - k, flip ^ 1
        length //= 2
    return str(flip)`,
      steps: [
        {
          title: "Point at k inside S₄",
          body:
            "`flip = 0` means no inversion has been applied yet, and `length = 2^4 - 1 = 15`. The pointer marks `k = 11` (index 10).\n\nThe plan: walk down the levels without ever building the string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "S₄",
              values: ["0", "1", "1", "1", "0", "0", "1", "1", "0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              states: { 10: "active" },
              pointers: [{ name: "k", index: 10 }],
              caption: "length 15",
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "0" },
                { name: "length", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Middle of S₄ is 8",
          body:
            "`length // 2 + 1 = 8`. The middle bit is always `1`; if `k` pointed there we would stop and return `1` toggled by `flip`.\n\n`k = 11 ≠ 8`, so keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "S₄",
              values: ["0", "1", "1", "1", "0", "0", "1", "1", "0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              states: { 7: "compare", 10: "active" },
              pointers: [{ name: "k", index: 10 }],
            },
            { kind: "calc", left: "15 // 2", op: "+", right: "1", result: "8" },
          ],
        },
        {
          title: "11 is in the right half → mirror",
          body:
            "`11 > 15 // 2 = 7`, so position 11 lives in the reversed, inverted copy of `S₃`. Mirror it: `15 + 1 - 11 = 5`, and toggle `flip` to remember the inversion.\n\nThe bit at 5 is the opposite of the bit at 11.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "S₄",
              values: ["0", "1", "1", "1", "0", "0", "1", "1", "0", "1", "1", "0", "0", "0", "1"],
              chars: true,
              states: { 10: "out", 4: "active" },
              pointers: [
                { name: "old k", index: 10, tone: "muted" },
                { name: "k", index: 4 },
              ],
              connectors: [{ from: 10, to: 4, label: "mirror", tone: "amber" }],
            },
            { kind: "calc", left: "15 + 1", op: "−", right: "11", result: "5" },
            { kind: "vars", items: [{ name: "flip", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Descend: length = 7",
          body:
            "Halve the length: now we reason inside `S_3`, and `k = 5` still points at the same bit (the left half of `S_4` is exactly `S_3`).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S₃",
              values: ["0", "1", "1", "1", "0", "0", "1"],
              chars: true,
              states: { 4: "active" },
              pointers: [{ name: "k", index: 4 }],
              caption: "length 7",
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "1" },
                { name: "length", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Middle of S₃ is 4",
          body: "`7 // 2 + 1 = 4`, and `k = 5` is not 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "S₃",
              values: ["0", "1", "1", "1", "0", "0", "1"],
              chars: true,
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "k", index: 4 }],
            },
            { kind: "calc", left: "7 // 2", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Mirror again: 8 − 5 = 3",
          body:
            "`5 > 7 // 2 = 3`, right half again: `k = 7 + 1 - 5 = 3` and `flip` toggles `1 → 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "S₃",
              values: ["0", "1", "1", "1", "0", "0", "1"],
              chars: true,
              states: { 4: "out", 2: "active" },
              pointers: [
                { name: "old k", index: 4, tone: "muted" },
                { name: "k", index: 2 },
              ],
              connectors: [{ from: 4, to: 2, label: "mirror", tone: "amber" }],
            },
            { kind: "calc", left: "7 + 1", op: "−", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "flip", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Descend: length = 3",
          body: "Now inside `S_2`, still at position 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S₂",
              values: ["0", "1", "1"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "k", index: 2 }],
              caption: "length 3",
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "0" },
                { name: "length", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Middle of S₂ is 2",
          body: "`3 // 2 + 1 = 2`; `k = 3` is not 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "S₂",
              values: ["0", "1", "1"],
              chars: true,
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "k", index: 2 }],
            },
            { kind: "calc", left: "3 // 2", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Mirror: 4 − 3 = 1",
          body:
            "`3 > 3 // 2 = 1`, so mirror to `k = 3 + 1 - 3 = 1` and toggle `flip` back to `1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "S₂",
              values: ["0", "1", "1"],
              chars: true,
              states: { 2: "out", 0: "active" },
              pointers: [
                { name: "old k", index: 2, tone: "muted" },
                { name: "k", index: 0 },
              ],
              connectors: [{ from: 2, to: 0, label: "mirror", tone: "amber" }],
            },
            { kind: "calc", left: "3 + 1", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "flip", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Descend to length 1",
          body:
            "`length = 1` and `k = 1`: the loop condition `k > 1` fails, so the walk stops at `S_1`, whose only bit is `0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S₁",
              values: ["0"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
              caption: "length 1",
            },
            {
              kind: "vars",
              items: [
                { name: "flip", value: "1" },
                { name: "k", value: "1" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return str(flip)",
          body:
            "The base bit is `0`, toggled by `flip = 1` → `1`.\n\nEvery iteration halved the length, so this is O(n) time with O(1) extra space - the optimal approach.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"1"', sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
