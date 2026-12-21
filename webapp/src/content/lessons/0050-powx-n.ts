import type { Lesson } from "../../lib/types";

export const powXN: Lesson = {
  question: 50,
  statement:
    "Implement `pow(x, n)`, which calculates `x` raised to the power `n` (that is, `xⁿ`). `x` is a real number and `n` is an integer - it may be negative, in which case `xⁿ = 1 / x⁻ⁿ`.",
  example: {
    input: "x = 2.00000, n = 10",
    output: "1024.00000",
    explanation: "2¹⁰ = 1024.",
  },
  tags: ["Math", "Recursion"],
  approaches: [
    {
      id: "repeat-multiplication",
      name: "Repeat multiplication",
      tagline: "The literal meaning of xⁿ: multiply x by itself n times.",
      time: "O(|n|)",
      space: "O(1)",
      pseudocode: [
        "if n < 0:",
        "    x, n = 1 / x, -n",
        "result = 1",
        "for _ in range(n):",
        "    result *= x",
        "return result",
      ],
      code: `def my_pow(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    result = 1
    for _ in range(n):
        result *= x
    return result`,
      steps: [
        {
          title: "Normalize the exponent",
          body:
            "The exponent counts how many copies of `x` to multiply together. A negative `n` only means the reciprocal: `x⁻ⁿ = (1/x)ⁿ`, so flip `x` and `n` first.\n\nHere `n = 10` is already positive, so `x` stays `2.0` and `result` starts at 1, the multiplicative identity.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Negative exponents",
            text: "my_pow(2, -2) flips to x = 0.5, n = 2 and returns 0.25 - the same loop handles it.",
          },
          visual: [
            {
              kind: "vars",
              label: "initial state",
              items: [
                { name: "x", value: "2.0" },
                { name: "n", value: "10" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First pass: 1 × 2 = 2",
          body:
            "One loop pass folds one copy of `x` into `result`.\n\nAfter the first pass `result = 1 × 2 = 2` - one multiplication done, nine to go.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "2",
              result: "2",
              verdictText: "pass 1 of 10",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "2", state: "active" },
                { name: "passes left", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Second pass: 2 × 2 = 4",
          body:
            "The loop body never changes - only the running product does.\n\n`2 × 2 = 4 = 2²`, with eight passes left.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4", state: "active" },
                { name: "passes left", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Third pass: 4 × 2 = 8",
          body:
            "Three passes give `8 = 2³`: the product doubles every time because `x = 2`.\n\nSeven passes left.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "2", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "8", state: "active" },
                { name: "passes left", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Jump to the last pass",
          body:
            "Nothing new happens in passes 4-9, so skip ahead. The running product visits 16, 32, 64, 128, 256, 512 - and the final pass is `512 × 2 = 1024`.\n\nTen multiplications in total, one per unit of `n`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "512",
              op: "×",
              right: "2",
              result: "1024",
              verdict: "match",
              verdictText: "pass 10 of 10",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "1024", state: "found" },
                { name: "passes left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 1024.0",
          body:
            "The loop is finished, so return `result = 1024.0`.\n\nExactly `|n|` multiplications: fine for `n = 10`, hopeless for `n = 2³¹`. The next approaches cut the work down to O(log n).",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Time grows with the exponent's value, not its bit length - about 2 billion passes for n = 2³¹.",
          },
          visual: [
            { kind: "answer", label: "return", value: "1024.0", sub: "2¹⁰" },
          ],
        },
      ],
    },
    {
      id: "recursive-fast-power",
      name: "Fast power (recursive)",
      tagline: "Square the half instead of multiplying n times: xⁿ = (xⁿᐟ²)², with one extra x when n is odd.",
      time: "O(log n)",
      space: "O(log n) call stack",
      pseudocode: [
        "if n < 0:",
        "    return 1 / my_pow(x, -n)",
        "if n == 0:",
        "    return 1",
        "half = my_pow(x, n // 2)",
        "if n % 2 == 0:",
        "    return half * half",
        "return half * half * x",
      ],
      code: `def my_pow(x, n):
    if n < 0:
        return 1 / my_pow(x, -n)
    if n == 0:
        return 1
    half = my_pow(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x`,
      steps: [
        {
          title: "pow(2, 10): halve to 5",
          body:
            "The key identity: `xⁿ = (xⁿᐟ²)²`. Computing the half-power once and squaring it replaces a whole chain of multiplications, so the exponent halves at every call.\n\n`n = 10` is not 0, so compute `10 // 2 = 5` and recurse. This frame stays on the stack, waiting for its child.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "my_pow", args: "x=2 · n=10", state: "active" }],
            },
            { kind: "calc", left: "10", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "pow(2, 5): halve to 2",
          body:
            "The child call has `n = 5`. Again not 0, so it needs `5 // 2 = 2`.\n\nTwo frames are now stacked, the deeper one on top.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=5", state: "active" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            { kind: "calc", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "pow(2, 2): halve to 1",
          body:
            "`n = 2` halves to 1. Three frames deep - each one holds `x = 2` and its own `n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=2", state: "active" },
                { name: "my_pow", args: "x=2 · n=5", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "pow(2, 1): halve to 0",
          body:
            "`n = 1` halves to 0 - integer division rounds down. The next call will hit the base case.\n\nFour frames stacked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=1", state: "active" },
                { name: "my_pow", args: "x=2 · n=2", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=5", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Base case: pow(2, 0) = 1",
          body:
            "`n == 0`, so return 1 immediately - `x⁰ = 1` for every `x`. No further call is made.\n\nNow the stack unwinds: each waiting frame receives `half = 1` from the call above it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=0", state: "returning" },
                { name: "my_pow", args: "x=2 · n=1", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=2", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=5", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "half", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "pow(2, 1): odd → 1 · 1 · 2 = 2",
          body:
            "Back in the `n = 1` frame with `half = 1`. Since `1 % 2 == 1` the exponent was odd, so one factor of `x` is left over: `half * half * x = 1 · 1 · 2 = 2`.\n\nReturn 2 to the frame below.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=1", state: "returning" },
                { name: "my_pow", args: "x=2 · n=2", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=5", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1 × 1",
              op: "×",
              right: "2",
              result: "2",
              verdictText: "odd n → one extra x",
            },
          ],
        },
        {
          title: "pow(2, 2): even → 2 · 2 = 4",
          body:
            "`n = 2` is even, so the half is squared and nothing else is multiplied: `2 · 2 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=2", state: "returning" },
                { name: "my_pow", args: "x=2 · n=5", state: "waiting" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
          ],
        },
        {
          title: "pow(2, 5): odd → 4 · 4 · 2 = 32",
          body:
            "`n = 5` is odd again: square the half and multiply by `x` once more: `4 · 4 · 2 = 32`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "my_pow", args: "x=2 · n=5", state: "returning" },
                { name: "my_pow", args: "x=2 · n=10", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "4 × 4",
              op: "×",
              right: "2",
              result: "32",
              verdictText: "odd n → one extra x",
            },
          ],
        },
        {
          title: "pow(2, 10): even → 32 · 32 = 1024",
          body:
            "The outermost frame receives `half = 32` and `n = 10` is even: `32 · 32 = 1024`.\n\nOnly four recursive calls for `n = 10` - about log₂ n - but all four sat on the stack at once. The next approach removes the stack.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "my_pow", args: "x=2 · n=10", state: "returning" }],
            },
            {
              kind: "calc",
              left: "32",
              op: "×",
              right: "32",
              result: "1024",
              verdict: "match",
              verdictText: "final result",
            },
            { kind: "answer", label: "return", value: "1024.0", sub: "O(log n) multiplications" },
          ],
        },
      ],
    },
    {
      id: "binary-exponentiation",
      name: "Binary exponentiation (iterative)",
      tagline: "Read the exponent's binary digits: square the base each pass, multiply into result only when the current bit is 1.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n < 0:",
        "    x, n = 1 / x, -n",
        "result = 1",
        "while n:",
        "    if n & 1:",
        "        result *= x",
        "    x *= x",
        "    n >>= 1",
        "return result",
      ],
      code: `def my_pow(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    result = 1
    while n:
        if n & 1:
            result *= x
        x *= x
        n >>= 1
    return result`,
      steps: [
        {
          title: "10 is 1010 in binary",
          body:
            "Every exponent has a binary form: `10 = 8 + 2 = 1010₂`, so `x¹⁰ = x⁸ · x²`. Only the powers sitting at 1-bits are needed.\n\nThe loop walks the bits from the lowest. `x` is squared each pass to become `x¹, x², x⁴, x⁸, ...`, and `result` collects the current power whenever the bit is 1.\n\n`n = 10` is positive, so no flip; `result` starts at 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "n", value: "10" },
                { name: "result", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pass 1: 10 & 1 = 0 → skip",
          body:
            "`n & 1` reads the lowest bit of `n` - here 0. An even exponent means the current power of `x` is not part of the answer, so `result` is left alone.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "compare" },
              pointers: [{ name: "bit", index: 0 }],
            },
            {
              kind: "calc",
              left: "10",
              op: "&",
              right: "1",
              result: "0",
              verdictText: "bit = 0 → skip multiply",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "1" }],
            },
          ],
        },
        {
          title: "Pass 1: square → x = 4",
          body:
            "Before moving on, square `x` so it holds the next power of two: `x = 2² = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted" },
              pointers: [{ name: "bit", index: 0 }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [{ name: "x", value: "4", state: "active" }],
            },
          ],
        },
        {
          title: "Pass 1: shift → n = 5",
          body:
            "Drop the bit just processed: `n = 10 >> 1 = 5` (`101₂`). The old bit1 is now the lowest bit.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "10", op: ">>", right: "1", result: "5" },
            {
              kind: "vars",
              items: [{ name: "n", value: "5", state: "active" }],
            },
          ],
        },
        {
          title: "Pass 2: 5 & 1 = 1 → use it",
          body:
            "`5 = 101₂` has lowest bit 1, so `x = 4 = 2²` belongs in the product. Compute the bit first - the decision comes after.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "bit", index: 1 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "&",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "bit = 1 → multiply",
            },
          ],
        },
        {
          title: "Pass 2: result = 1 × 4 = 4",
          body:
            "Fold that power in: `result = 1 × 4 = 4`. So far `result` holds `2²`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "1", op: "×", right: "4", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "4", state: "found" },
                { name: "x", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: square → x = 16",
          body: "Prepare the next power: `x = 4² = 16`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "bit", index: 1 }],
            },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16" },
            {
              kind: "vars",
              items: [{ name: "x", value: "16", state: "active" }],
            },
          ],
        },
        {
          title: "Pass 2: shift → n = 2",
          body: "`n = 5 >> 1 = 2` (`10₂`). Two bits consumed, two left.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "10 in binary, lowest bit first",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted", 1: "muted" },
              pointers: [{ name: "bit", index: 2 }],
            },
            { kind: "calc", left: "5", op: ">>", right: "1", result: "2" },
            {
              kind: "vars",
              items: [{ name: "n", value: "2", state: "active" }],
            },
          ],
        },
        {
          title: "Finish: 4 × 256 = 1024",
          body:
            "Pass 3: `2 & 1 = 0` → skip, then `x = 16² = 256` and `n = 1`. Pass 4: `1 & 1 = 1` → the last multiplication `4 × 256 = 1024`, then `n = 0` and the loop ends.\n\nEach pass halved `n`, so there were only 4 passes instead of 10.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits consumed",
              values: [0, 1, 0, 1],
              indexLabels: ["bit0 · 1", "bit1 · 2", "bit2 · 4", "bit3 · 8"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "bit", index: 3 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "256",
              result: "1024",
              verdict: "match",
              verdictText: "bit 3 set → final multiply",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "256" },
                { name: "n", value: "0" },
                { name: "result", value: "1024", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1024.0",
          body:
            "`n` is 0, the loop ends, and `result = 1024.0` is returned.\n\nO(log n) multiplications and O(1) extra space - the optimal solution.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "1024.0", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
