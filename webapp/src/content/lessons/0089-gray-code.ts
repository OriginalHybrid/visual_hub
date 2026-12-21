import type { Lesson } from "../../lib/types";

export const grayCode: Lesson = {
  question: 89,
  statement:
    "An n-bit gray code sequence lists all 2^n integers from 0 to 2^n - 1 exactly once, starts with 0, and makes every pair of adjacent integers (including the last and the first) differ in exactly one binary bit. Given `n`, return any valid sequence.",
  example: {
    input: "n = 2",
    output: "[0, 1, 3, 2]",
    explanation: "In binary: 00 → 01 → 11 → 10. Each neighbor flips exactly one bit, and 10 wraps back to 00.",
  },
  tags: ["Math", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the sequence one code at a time, trying every unused number that flips a single bit.",
      time: "O(2^n · n) typical",
      space: "O(2^n)",
      pseudocode: [
        "seq, used = [0], {0}",
        "extend():",
        "    if len(seq) == 2^n:",
        "        return (seq[-1] XOR seq[0]) has exactly one bit",
        "    for cand in 0 .. 2^n - 1:",
        "        if cand in used: skip",
        "        if (cand XOR seq[-1]) has != 1 bit: skip",
        "        used.add(cand); seq.append(cand)",
        "        if extend(): return True",
        "        undo: seq.pop(); used.remove(cand)",
        "    return False",
        "extend(); return seq",
      ],
      code: `def gray_code(n):
    seq = [0]
    used = {0}
    def extend():
        if len(seq) == 1 << n:
            return (seq[-1] ^ seq[0]).bit_count() == 1
        for cand in range(1 << n):
            if cand in used:
                continue
            if (cand ^ seq[-1]).bit_count() != 1:
                continue
            used.add(cand)
            seq.append(cand)
            if extend():
                return True
            seq.pop()
            used.remove(cand)
        return False
    extend()
    return seq`,
      steps: [
        {
          title: "Start: seq = [0], used = {0}",
          body:
            "The sequence must start at 0, so seed it with 0 and mark 0 as used. `extend()` will try to grow it to `2^n = 4` numbers.\n\nAt every position it tries candidates and backtracks when a choice leads to a dead end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "seq", values: [0], states: { 0: "active" } },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "needed", value: "2^2 = 4" }] },
          ],
        },
        {
          title: "cand = 1: compute 1 XOR 0",
          body:
            "1 is not in `used`, so the first check passes. Now the bit check: XOR the candidate with the last code in `seq` - `1 XOR 0 = 1`.\n\n`1` in binary is `1`, which has exactly one set bit, so 1 differs from 0 in a single bit.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "seq", values: [0], states: { 0: "compare" } },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "✓" }] },
            { kind: "calc", left: "1", op: "XOR", right: "0", result: "1", verdictText: "1 bit set → allowed" },
          ],
        },
        {
          title: "Append 1 → seq = [0, 1]",
          body:
            "`used.add(1)` and `seq.append(1)`. The sequence now has two codes that differ by one bit, and the recursion goes one level deeper.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "seq", values: [0, 1], states: { 0: "visited", 1: "active" } },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cand = 2: compute 2 XOR 1",
          body:
            "Next candidate: 2. It is unused, but the bit check decides: `2 XOR 1 = 3`.\n\n`3` is binary `11` - two set bits - so 2 differs from 1 in two bits and is rejected.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "seq", values: [0, 1], states: { 1: "compare" } },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "XOR", right: "1", result: "3", verdictText: "2 bits set → skip" },
          ],
        },
        {
          title: "cand = 3: compute 3 XOR 1",
          body:
            "Try 3 instead: `3 XOR 1 = 2`, binary `10` - exactly one set bit. So 3 is a valid successor of 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "seq", values: [0, 1], states: { 1: "compare" } },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
            { kind: "calc", left: "3", op: "XOR", right: "1", result: "2", verdictText: "1 bit set → allowed" },
          ],
        },
        {
          title: "Append 3 → seq = [0, 1, 3]",
          body: "The sequence grows to three codes. One more is needed to reach 4.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "seq", values: [0, 1, 3], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cand = 2: compute 2 XOR 3",
          body:
            "The only unused number left is 2. Check it against the tail: `2 XOR 3 = 1` - one bit, so it is allowed.\n\nNotice 0 and 1 were tried first and skipped because they are in `used`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "seq", values: [0, 1, 3], states: { 2: "compare" } },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "calc", left: "2", op: "XOR", right: "3", result: "1", verdictText: "1 bit set → allowed" },
          ],
        },
        {
          title: "Append 2 → seq has 4 codes",
          body:
            "Now `len(seq) == 2^n = 4`, so the next call hits the base case instead of looping.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "len(seq)", value: "4" }, { name: "2^n", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Wrap-around check: 2 XOR 0",
          body:
            "The base case checks the cycle: the last code must also differ from the first by one bit. `2 XOR 0 = 2`, binary `10` - one set bit - so the cycle is valid and `extend()` returns True all the way up.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seq",
              values: [0, 1, 3, 2],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 3, to: 0, label: "wrap", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "XOR", right: "0", result: "2", verdict: "match", verdictText: "1 bit → valid cycle" },
          ],
        },
        {
          title: "Return [0, 1, 3, 2]",
          body:
            "All four numbers appear once, every neighbor flips one bit, and the wrap does too. Correct - though the search tried and rejected several candidates along the way.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "array", label: "seq (binary)", values: ["00", "01", "11", "10"] },
            { kind: "answer", label: "return", value: "[0, 1, 3, 2]" },
          ],
        },
      ],
    },
    {
      id: "mirror",
      name: "Mirror and set a bit",
      tagline: "Each round: reflect the sequence, turn on the next bit, and you get twice as many codes.",
      time: "O(2^n)",
      space: "O(2^n)",
      pseudocode: [
        "result = [0]",
        "for i in 0 .. n-1:",
        "    bit = 1 << i",
        "    for code in reversed(result):",
        "        result.append(code | bit)",
        "return result",
      ],
      code: `def gray_code(n):
    result = [0]
    for i in range(n):
        bit = 1 << i
        for code in reversed(result):
            result.append(code | bit)
    return result`,
      steps: [
        {
          title: "Base: one code, [0]",
          body:
            "Build the sequence recursively in size. With zero bits there is exactly one code: 0.\n\nEach round doubles the sequence by mirroring it and setting a new high bit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "result", values: [0], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "i = 0: compute bit = 1 << 0",
          body:
            "The new bit for round `i` is `1 << i`. For `i = 0`: `1 << 0 = 1` - the lowest bit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "result", values: [0] },
            { kind: "calc", left: "1", op: "<<", right: "0", result: "1", verdictText: "new bit = 1" },
          ],
        },
        {
          title: "Mirror [0] and set bit 0: 0 | 1",
          body:
            "Walk the current sequence backwards and OR each code with the new bit: `0 | 1 = 1`. Append it → `[0, 1]`.\n\nThe junction (0 → 1) differs only in the new bit, and the wrap 1 → 0 does too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [0, 1], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "0", op: "|", right: "1", result: "1", verdictText: "append 1" },
          ],
        },
        {
          title: "i = 1: compute bit = 1 << 1",
          body:
            "Round two: `1 << 1 = 2`, binary `10` - the next higher bit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "result", values: [0, 1] },
            { kind: "calc", left: "1", op: "<<", right: "1", result: "2", verdictText: "new bit = 2" },
          ],
        },
        {
          title: "Mirror [1, 0]: 1 | 2 = 3",
          body:
            "Reversed, the sequence is `[1, 0]`. First code: `1 | 2 = 3` → `[0, 1, 3]`.\n\n1 → 3 flips only the new bit, so adjacency stays valid.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "result", values: [0, 1, 3], states: { 1: "visited", 2: "active" } },
            { kind: "calc", left: "1", op: "|", right: "2", result: "3", verdictText: "append 3" },
          ],
        },
        {
          title: "Next mirrored code: 0 | 2 = 2",
          body:
            "Second code from the mirror: `0 | 2 = 2`. Append it → `[0, 1, 3, 2]`, which is all `2^2 = 4` codes.\n\nEach round costs one pass over the current sequence, so the total is 1 + 2 + 4 + ... = `2^n - 1` appends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "0", op: "|", right: "2", result: "2", verdictText: "append 2" },
          ],
        },
        {
          title: "Return [0, 1, 3, 2]",
          body:
            "The mirrored halves always differ in exactly the new bit, so the result is a valid gray code - no search, no rejected candidates.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result (binary)", values: ["00", "01", "11", "10"] },
            { kind: "answer", label: "return", value: "[0, 1, 3, 2]" },
          ],
        },
      ],
    },
    {
      id: "formula",
      name: "Closed-form formula",
      tagline: "The i-th gray code is simply i XOR (i >> 1) - no sequence building at all.",
      time: "O(2^n)",
      space: "O(2^n)",
      pseudocode: [
        "for i in 0 .. 2^n - 1:",
        "    shifted = i >> 1",
        "    g = i ^ shifted",
        "    result.append(g)",
        "return result",
      ],
      code: `def gray_code(n):
    return [i ^ (i >> 1) for i in range(1 << n)]`,
      steps: [
        {
          title: "Count i from 0 to 3",
          body:
            "There is a direct formula: the gray code for `i` is `i XOR (i >> 1)`. Shifting right drops the lowest bit; XOR keeps a bit exactly where `i` and `i >> 1` differ - and as `i` counts up, that flips only one bit at a time.\n\nFor `n = 2`, `i` runs over `0..3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "i range", value: "0..3" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 0 → gray 0",
          body: "`0 >> 1 = 0`, then `0 XOR 0 = 0`. Append 0.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "0", op: ">>", right: "1", result: "0" },
            { kind: "calc", left: "0", op: "XOR", right: "0", result: "0", verdict: "match", verdictText: "append 0" },
            { kind: "array", label: "result", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "i = 1 → gray 1",
          body: "`1 >> 1 = 0`, then `1 XOR 0 = 1`. Append 1 → `[0, 1]`.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "1", op: ">>", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "XOR", right: "0", result: "1", verdict: "match", verdictText: "append 1" },
            { kind: "array", label: "result", values: [0, 1], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 2 → gray 3",
          body: "`2 >> 1 = 1`, then `2 XOR 1 = 3` (`10 XOR 01 = 11`). Append 3 → `[0, 1, 3]`.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "2", op: ">>", right: "1", result: "1" },
            { kind: "calc", left: "2", op: "XOR", right: "1", result: "3", verdict: "match", verdictText: "append 3" },
            { kind: "array", label: "result", values: [0, 1, 3], states: { 2: "active" } },
          ],
        },
        {
          title: "i = 3 → gray 2",
          body: "`3 >> 1 = 1`, then `3 XOR 1 = 2` (`11 XOR 01 = 10`). Append 2 → `[0, 1, 3, 2]`.",
          pseudoLine: 3,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "3", op: ">>", right: "1", result: "1" },
            { kind: "calc", left: "3", op: "XOR", right: "1", result: "2", verdict: "match", verdictText: "append 2" },
            { kind: "array", label: "result", values: [0, 1, 3, 2], states: { 3: "active" } },
          ],
        },
        {
          title: "Return [0, 1, 3, 2]",
          body:
            "One expression produces the whole sequence. Looking at the table: `gray = i XOR (i >> 1)` is the binary `i` with each bit replaced by its difference from the bit above it - which is why neighbors always differ by one bit.",
          pseudoLine: 5,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "n = 2",
              rows: [
                ["i", "i >> 1", "gray", "gray bin"],
                [0, 0, 0, "00"],
                [1, 0, 1, "01"],
                [2, 1, 3, "11"],
                [3, 1, 2, "10"],
              ],
              states: { "1,3": "found", "2,3": "found", "3,3": "found", "4,3": "found" },
              caption: "each gray value differs from its neighbor by one bit",
            },
            { kind: "answer", label: "return", value: "[0, 1, 3, 2]", sub: "O(2^n) time · O(2^n) space" },
          ],
        },
      ],
    },
  ],
};
