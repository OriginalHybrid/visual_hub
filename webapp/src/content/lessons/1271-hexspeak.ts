import type { Lesson } from "../../lib/types";

export const hexspeak: Lesson = {
  question: 1271,
  statement:
    'Convert the decimal number `num` (given as a string) to hexadecimal, then rewrite it as "hexspeak": every `0` becomes `O` and every `1` becomes `I`. If any digit is 2-9, return `"ERROR"` - those are not valid hexspeak letters.',
  example: {
    input: 'num = "257"',
    output: '"IOI"',
    explanation: "257 = 0x101 → 1→I, 0→O, 1→I.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "hex-and-replace",
      name: "hex() and replace",
      tagline: "Use the built-in conversion, then map the digits.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = hex(int(num))[2:].upper()",
        "digits = digits.replace('0', 'O').replace('1', 'I')",
        "if every char is A-F, O or I: return digits",
        "else: return 'ERROR'",
      ],
      code: `def to_hexspeak(num):
    digits = hex(int(num))[2:].upper()
    digits = digits.replace("0", "O").replace("1", "I")
    return digits if all(c in "ABCDEFOI" for c in digits) else "ERROR"`,
      steps: [
        {
          title: 'num "257" → hex 101',
          body: "`int(\"257\") = 257` and `hex(257) = '0x101'`. Dropping the `0x` prefix leaves `'101'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "257", op: "= 0x", right: "", result: "101" },
            { kind: "array", label: "hex digits", values: ["1", "0", "1"], states: { 0: "active", 1: "active", 2: "active" } },
          ],
        },
        {
          title: "Map 0 → O, 1 → I",
          body: "Replacing gives `'IOI'`. Only letters are left, so nothing needs rejection.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "mapping", entries: [{ key: "0", value: "O" }, { key: "1", value: "I" }] },
            { kind: "array", label: "result", values: ["I", "O", "I"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Validate: A-F, O, I only",
          body: "Each remaining character must be one of `ABCDEF` (hex digits 10-15) or a mapped `O`/`I`. `'IOI'` passes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: '"IOI"' }],
        },
        {
          title: 'num "3" → hex 3 → ERROR',
          body: "`hex(3) = '0x3'` - the digit 3 has no hexspeak letter, so the answer is `\"ERROR\"`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits", values: ["3"], states: { 0: "out" } },
            { kind: "answer", label: "return", value: '"ERROR"' },
          ],
        },
      ],
    },
    {
      id: "divmod-lookup",
      name: "Repeated divmod",
      tagline: "The reference solution: peel base-16 digits and map each one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "lookup = {0: 'O', 1: 'I', 10: 'A', …, 15: 'F'}",
        "n = int(num); result = []",
        "while n:",
        "    n, r = divmod(n, 16)",
        "    if r not in lookup: return 'ERROR'",
        "    result.append(lookup[r])",
        "return reversed(result)",
      ],
      code: `def to_hexspeak(num):
    lookup = {0: "O", 1: "I"}
    for i in range(6):
        lookup[10 + i] = chr(ord("A") + i)
    result = []
    n = int(num)
    while n:
        n, r = divmod(n, 16)
        if r not in lookup:
            return "ERROR"
        result.append(lookup[r])
    return "".join(reversed(result))`,
      steps: [
        {
          title: "Build the lookup table",
          body: "Legal remainders: 0→O, 1→I, 10→A … 15→F. Anything else (2-9) is an error.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: "0", value: "O" }, { key: "1", value: "I" }, { key: "10", value: "A" }, { key: "15", value: "F" }] },
          ],
        },
        {
          title: "n = 257: 257 % 16 = 1",
          body: "`divmod(257, 16) = (16, 1)` → remainder 1 maps to `I`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "257 % 16", op: "=", right: "", result: "1", verdictText: "→ I" },
            { kind: "array", label: "result", values: ["I"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "n", value: "16", state: "active" }] },
          ],
        },
        {
          title: "n = 16 → remainder 0, then n = 1 → 1",
          body: "`16 % 16 = 0` → `O`; `1 % 16 = 1` → `I`. Reversed, the collected digits spell `IOI`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result (low digits first)", values: ["I", "O", "I"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "n", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Reverse → IOI",
          body: "Digits were peeled from the least significant end, so reverse them for the final string.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"IOI"' }],
        },
      ],
    },
  ],
};
