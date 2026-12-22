import type { Lesson } from "../../lib/types";

export const complexNumberMultiplication: Lesson = {
  question: 537,
  statement:
    "Given two strings `num1` and `num2` representing complex numbers in the form `a+bi`, return a string representing their product, also in the form `a+bi`. The parts are integers and `i² = -1`.",
  example: {
    input: 'num1 = "1+1i", num2 = "1+1i"',
    output: '"0+2i"',
    explanation: "(1 + i)(1 + i) = 1 + 2i + i² = 1 + 2i - 1 = 0 + 2i.",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "complex-builtin",
      name: "Built-in complex()",
      tagline: "Let Python's complex type do the arithmetic - just swap i for j.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "z1 = complex(num1)          # swap the trailing i for j first",
        "z2 = complex(num2)",
        "z = z1 * z2",
        "real, imag = int(z.real), int(z.imag)",
        'return f"{real}+{imag}i"',
      ],
      code: `def complex_number_multiply(num1, num2):
    z1 = complex(num1.replace('i', 'j'))
    z2 = complex(num2.replace('i', 'j'))
    z = z1 * z2
    return f"{int(z.real)}+{int(z.imag)}i"`,
      steps: [
        {
          title: "Parse num1: swap i for j",
          body:
            "Python already has a complex type - it just spells the imaginary unit `j`. Replace the suffix (`\"1+1i\"` → `\"1+1j\"`) and `complex()` reads it as `1+1j`.\n\nThe first number is the real part, the second the imaginary part - exactly the LeetCode format.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 2: "active", 3: "muted" },
              pointers: [
                { name: "real", index: 0 },
                { name: "imag", index: 2, tone: "mint" },
              ],
              caption: "keep the digits, swap the unit letter",
            },
            { kind: "vars", items: [{ name: "z1", value: "1+1j" }] },
          ],
        },
        {
          title: "Parse num2 the same way",
          body:
            "The second operand goes through the identical replacement: `z2 = complex('1+1j') = 1+1j`.\n\nBoth numbers are now real Python complex objects - no manual splitting needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 2: "active", 3: "muted" },
              pointers: [
                { name: "real", index: 0 },
                { name: "imag", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "z2", value: "1+1j" }] },
          ],
        },
        {
          title: "Multiply: (1+1j)(1+1j)",
          body:
            "Expand like binomials: `1·1 + 1·1j + 1j·1 + 1j·1j = 1 + 2j + j²`. Since `j² = -1`, this becomes `1 + 2j - 1 = 0+2j`.\n\nPython gets the same result with a single `*` operator.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1+1j", op: "×", right: "1+1j", result: "0+2j" },
            { kind: "vars", items: [{ name: "z", value: "0+2j", state: "found" }] },
          ],
        },
        {
          title: "Read real and imag parts",
          body:
            "`z.real` is `0.0` and `z.imag` is `2.0` - floats, because complex arithmetic can produce fractions. LeetCode wants integers, so cast both: `int(0.0) = 0` and `int(2.0) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "int(z.real)", value: "0", state: "active" },
                { name: "int(z.imag)", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Format the answer",
          body:
            "Glue the parts back into `real+imagi`: `0+2i`. The integer prints its own sign, so negative parts (like `0+-2i`) need no special case.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: '"0+2i"', sub: "0 + 2i" }],
        },
      ],
    },
    {
      id: "manual-parts",
      name: "Manual real/imag multiply",
      tagline: "Split each string into a and b, then expand (a + bi)(c + di) term by term.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "a, b = real and imaginary parts of num1",
        "c, d = real and imaginary parts of num2",
        "ac, bd = a*c, b*d",
        "ad, bc = a*d, b*c",
        "real = ac - bd          # i*i = -1 flips the sign",
        "imag = ad + bc",
        'return f"{real}+{imag}i"',
      ],
      code: `def complex_number_multiply(num1, num2):
    a, b = map(int, num1[:-1].split('+'))
    c, d = map(int, num2[:-1].split('+'))
    ac, bd = a * c, b * d
    ad, bc = a * d, b * c
    real = ac - bd
    imag = ad + bc
    return f"{real}+{imag}i"`,
      steps: [
        {
          title: "Split num1 into a and b",
          body:
            "Strip the trailing `i` (`num1[:-1]` → `\"1+1\"`), split on `+` → `[\"1\", \"1\"]`, and `map(int, ...)` unpacks them: `a = 1` (real), `b = 1` (imaginary).\n\nEach sign stays glued to its number, so even `\"1+-1i\"` parses correctly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 2, tone: "mint" },
              ],
              caption: "the i is dropped, the + is the separator",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Split num2 into c and d",
          body:
            "The same operation on the second number gives `c = 1` and `d = 1`.\n\nNow the product `(a + bi)(c + di)` can be written entirely with these four integers.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 1: "muted", 2: "active", 3: "muted" },
              pointers: [
                { name: "c", index: 0 },
                { name: "d", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Real pair: ac and bd",
          body:
            "Expanding `(a + bi)(c + di)` gives `ac + adi + bci + bd·i²`. Start with the two plain products: `ac = 1·1 = 1` and `bd = 1·1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "ac", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "bd", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Cross pair: ad and bc",
          body:
            "The terms carrying `i` use the cross products: `ad = 1·1 = 1` and `bc = 1·1 = 1`. They will be added together for the imaginary part.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "ad", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "bc", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Real part: 1 - 1 = 0",
          body:
            "`bd·i²` equals `-bd`, so the real part is `ac - bd`. Both pieces are known: `1 - 1 = 0`.\n\nThis sign flip is the only place `i² = -1` matters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "real = ac - bd", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "real", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Imaginary part: 1 + 1 = 2",
          body:
            "The `i` terms simply add: `ad + bc = 1 + 1 = 2`.\n\nNow both coordinates of the product are known: `0 + 2i`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "imag = ad + bc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "imag", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Format: 0+2i",
          body:
            "The f-string writes `real`, a literal `+`, `imag` and the unit `i` → `0+2i`.\n\nEvery number was computed before it was printed, and the same formulas work for any integers.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: '"0+2i"', sub: "real 0 · imag 2" }],
        },
      ],
    },
    {
      id: "parse-and-formula",
      name: "Parse + one-line formula",
      tagline: "The reference solution: two splits, then both parts in a single % format.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "a, b = ints of num1 without the trailing i",
        "c, d = ints of num2 without the trailing i",
        "real = a*c - b*d",
        "imag = a*d + b*c",
        'return f"{real}+{imag}i"',
      ],
      code: `def complex_number_multiply(num1, num2):
    a, b = map(int, num1[:-1].split('+'))
    c, d = map(int, num2[:-1].split('+'))
    return '%d+%di' % (a * c - b * d, a * d + b * c)`,
      steps: [
        {
          title: "Parse num1 into a, b",
          body:
            "Drop the `i`, split on `+`, convert to int: `a = 1`, `b = 1`.\n\nThe whole solution is just these two lines plus one return - the parsing was already the hard part.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Signs are safe",
            text: "split('+') on \"1+-1i\" gives [\"1\", \"-1\"] - the sign stays attached to its number, so map(int, ...) handles negative parts too.",
          },
          visual: [
            {
              kind: "array",
              label: "num1",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 2: "active", 3: "muted" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Parse num2 into c, d",
          body: "Identical treatment for the second string: `c = 1`, `d = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num2",
              chars: true,
              values: ["1", "+", "1", "i"],
              states: { 0: "active", 2: "active", 3: "muted" },
              pointers: [
                { name: "c", index: 0 },
                { name: "d", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "1" },
                { name: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Real part: 1·1 - 1·1",
          body:
            "The first `%d` slot is `a*c - b*d`: multiply the real parts, subtract the product of the imaginary parts.\n\n`1·1 - 1·1 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "a*c - b*d", left: "1·1", op: "−", right: "1·1", result: "0" },
          ],
        },
        {
          title: "Imag part: 1·1 + 1·1",
          body:
            "The second slot is `a*d + b*c`: the cross products add up. `1·1 + 1·1 = 2`.\n\nBoth coordinates are computed - only printing is left.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "a*d + b*c", left: "1·1", op: "+", right: "1·1", result: "2" },
          ],
        },
        {
          title: "Fill the %d slots",
          body:
            "`'%d+%di' % (0, 2)` substitutes the tuple left to right → `0+2i`.\n\nOne expression, no intermediate names - that is why this is the reference solution.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "real", value: "0", state: "found" },
                { name: "imag", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"0+2i"', sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
