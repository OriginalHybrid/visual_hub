import type { Lesson } from "../../lib/types";

export const fractionAdditionAndSubtraction: Lesson = {
  question: 592,
  statement:
    "Given a string `expression` that represents one addition or subtraction of fractions, return the result as a reduced fraction string `numerator/denominator` with a positive denominator. The expression contains only integers, `/`, `+` and `-`, with no parentheses and no spaces.",
  example: {
    input: 'expression = "-1/2+1/2+1/3"',
    output: '"1/3"',
    explanation: "-1/2 + 1/2 = 0, and then 0 + 1/3 = 1/3.",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "fraction-library",
      name: "Fraction library",
      tagline: "Let Python's Fraction find common denominators and reduce for you.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = Fraction(0, 1)",
        "for sign, a, b in re.findall(r'([+-]?)(\\d+)/(\\d+)', expression):",
        "    term = Fraction(int(a), int(b))",
        "    total += -term if sign == '-' else term",
        'return f"{total.numerator}/{total.denominator}"',
      ],
      code: `import re
from fractions import Fraction
def fraction_addition(expression):
    total = Fraction(0, 1)
    for sign, a, b in re.findall(r'([+-]?)(\\d+)/(\\d+)', expression):
        term = Fraction(int(a), int(b))
        total += -term if sign == '-' else term
    return f"{total.numerator}/{total.denominator}"`,
      steps: [
        {
          title: "Split into signed fractions",
          body:
            "The regex `([+-]?)(\\d+)/(\\d+)` grabs one fraction at a time together with its sign. On `-1/2+1/2+1/3` it finds three triples: `('-', 1, 2)`, `('+', 1, 2)`, `('+', 1, 3)`.\n\nThe running total starts as `0/1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              caption: "12 characters · 3 signed fractions",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0/1" },
                { name: "terms found", value: "3" },
              ],
            },
          ],
        },
        {
          title: "First match: 1/2 with sign -",
          body:
            "`a = 1`, `b = 2`, so `term = Fraction(1, 2)`, i.e. `1/2`. The sign is `-`, so this term will be **subtracted**.\n\nBuild the term first - the decision to negate comes from the sign, not from the digits.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "-" },
                { name: "a, b", value: "1, 2" },
                { name: "term", value: "1/2" },
              ],
            },
          ],
        },
        {
          title: "total = 0/1 + (-1/2)",
          body:
            "Add the signed term to the running total: `0/1 - 1/2 = -1/2`. `Fraction` keeps the result reduced with a positive denominator automatically.\n\nNo manual common denominator - the library does it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "0/1", op: "+", right: "-1/2", result: "-1/2" },
            { kind: "vars", items: [{ name: "total", value: "-1/2" }] },
          ],
        },
        {
          title: "Second match: +1/2",
          body:
            "The next triple is `('+', 1, 2)` → `term = 1/2`, to be added as is. The current total is `-1/2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "active", 6: "active", 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "+" },
                { name: "term", value: "1/2" },
                { name: "total", value: "-1/2" },
              ],
            },
          ],
        },
        {
          title: "total = -1/2 + 1/2 = 0/1",
          body:
            "The two halves cancel exactly: `-1/2 + 1/2 = 0/1`. `Fraction` normalizes zero to `0/1` - numerator 0, denominator 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "calc", left: "-1/2", op: "+", right: "1/2", result: "0/1" },
            { kind: "vars", items: [{ name: "total", value: "0/1", state: "active" }] },
          ],
        },
        {
          title: "Third match: +1/3",
          body:
            "The last triple is `('+', 1, 3)` → `term = 1/3`. The total is `0/1`, so nothing cancels this time.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expression",
              chars: true,
              values: ["-", "1", "/", "2", "+", "1", "/", "2", "+", "1", "/", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active", 9: "active", 10: "active", 11: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "+" },
                { name: "term", value: "1/3" },
                { name: "total", value: "0/1" },
              ],
            },
          ],
        },
        {
          title: "total = 0/1 + 1/3 = 1/3",
          body:
            "`0 + 1/3 = 1/3`. Every term has been consumed, so the loop ends.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0/1", op: "+", right: "1/3", result: "1/3", verdict: "match", verdictText: "all terms added" },
            { kind: "vars", items: [{ name: "total", value: "1/3", state: "found" }] },
          ],
        },
        {
          title: "Format the answer",
          body:
            "`total.numerator = 1` and `total.denominator = 3`, so the returned string is `1/3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "numerator", value: "1", state: "found" },
                { name: "denominator", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1/3", sub: "Fraction(2, 6) would print the same way" },
          ],
        },
      ],
    },
    {
      id: "accumulate-then-reduce",
      name: "Common denominator, reduce at the end",
      tagline: "Cross-multiply every term into one fraction, then divide out the gcd once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "nums = all integers in the expression   # [-1, 2, 1, 2, 1, 3]",
        "num, den = 0, 1",
        "for i in range(0, len(nums), 2):",
        "    a, b = nums[i], nums[i + 1]",
        "    num = num * b + a * den",
        "    den = den * b",
        "g = gcd(abs(num), den)",
        'return f"{num // g}/{den // g}"',
      ],
      code: `import re
from math import gcd
def fraction_addition(expression):
    nums = list(map(int, re.findall(r'[+-]?\\d+', expression)))
    num, den = 0, 1
    for i in range(0, len(nums), 2):
        a, b = nums[i], nums[i + 1]
        num = num * b + a * den
        den *= b
    g = gcd(abs(num), den)
    return f"{num // g}/{den // g}"`,
      steps: [
        {
          title: "Scan every integer",
          body:
            "`[+-]?\\d+` finds each signed integer, so the expression becomes one flat list: `[-1, 2, 1, 2, 1, 3]`. Every fraction contributes a numerator `a` and a denominator `b`, in pairs.\n\nThe running fraction is `num/den = 0/1`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              caption: "pairs: (-1, 2), (1, 2), (1, 3)",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "den", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair (-1, 2): cross-multiply",
          body:
            "`a = -1`, `b = 2`. The new numerator is `num * b + a * den = 0×2 + (-1)×1`.\n\nCompute each product first: `0×2 = 0` and `(-1)×1 = -1`, so the sum is `-1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "0 × 2", op: "+", right: "(-1) × 1", result: "-1" },
            { kind: "vars", items: [{ name: "num", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 1 × 2 = 2",
          body:
            "The denominators multiply: `den = 1 × 2 = 2`. The running fraction is now `-1/2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "-1" },
                { name: "den", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): second fraction",
          body:
            "`num = num * b + a * den = (-1)×2 + 1×2`.\n\nCompute: `-2 + 2 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "-1 × 2", op: "+", right: "1 × 2", result: "0" },
            { kind: "vars", items: [{ name: "num", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 2 × 2 = 4",
          body:
            "`den = 2 × 2 = 4`, so the running fraction is `0/4`. It is not reduced - `den` keeps every factor it has ever seen.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "den", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 3): last fraction",
          body:
            "`num = 0×3 + 1×4`.\n\nCompute: `0 + 4 = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "active" },
            },
            { kind: "calc", left: "0 × 3", op: "+", right: "1 × 4", result: "4" },
            { kind: "vars", items: [{ name: "num", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 4 × 3 = 12",
          body:
            "`den = 4 × 3 = 12`. The exact result is `4/12` - correct, but not in lowest terms.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 4: "visited", 5: "visited" },
            },
            { kind: "calc", left: "4", op: "×", right: "3", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "4" },
                { name: "den", value: "12", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reduce once: gcd(4, 12) = 4",
          body:
            "Euclid's algorithm on `|4|` and `12` gives `g = 4`. Divide both parts: `4 ÷ 4 = 1` and `12 ÷ 4 = 3`.\n\nOne reduction at the very end is enough.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g = gcd(|4|, 12)", value: "4", state: "found" },
                { name: "num // g", value: "1" },
                { name: "den // g", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 1/3",
          body:
            "Format the reduced fraction: `1/3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "1/3", sub: "4/12 reduced by gcd 4" },
          ],
        },
      ],
    },
    {
      id: "reduce-each-step",
      name: "Reduce after every term",
      tagline: "Keep the running fraction in lowest terms so the numbers never grow.",
      time: "O(n log x)",
      space: "O(1)",
      pseudocode: [
        "nums = all integers in the expression",
        "num, den = 0, 1",
        "for each pair (a, b) in nums:",
        "    num = num * b + a * den",
        "    den = den * b",
        "    g = gcd(abs(num), den)",
        "    num, den = num // g, den // g",
        'return f"{num}/{den}"',
      ],
      code: `import re
from math import gcd
def fraction_addition(expression):
    nums = list(map(int, re.findall(r'[+-]?\\d+', expression)))
    num, den = 0, 1
    for i in range(0, len(nums), 2):
        a, b = nums[i], nums[i + 1]
        num = num * b + a * den
        den *= b
        g = gcd(abs(num), den)
        num //= g
        den //= g
    return f"{num}/{den}"`,
      steps: [
        {
          title: "Same scan, plus a gcd",
          body:
            "The parsing is identical to the previous approach: `[-1, 2, 1, 2, 1, 3]` in pairs, with `num/den = 0/1`.\n\nThe only addition is a reduction after every pair, so the numerator and denominator stay small.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              caption: "pairs: (-1, 2), (1, 2), (1, 3)",
            },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "den", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair (-1, 2): num = 0×2 + (-1)×1",
          body:
            "`0×2 = 0` and `(-1)×1 = -1`, so `num = -1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "0 × 2", op: "+", right: "(-1) × 1", result: "-1" },
            { kind: "vars", items: [{ name: "num", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 1 × 2 = 2",
          body:
            "`den = 1 × 2 = 2`. The running fraction is `-1/2` before reduction.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "-1" },
                { name: "den", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "gcd(1, 2) = 1 → nothing to reduce",
          body:
            "Compute `g = gcd(|-1|, 2) = 1`. Dividing by 1 changes nothing: the fraction stays `-1/2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g = gcd(|-1|, 2)", value: "1", state: "found" },
                { name: "num // g", value: "-1" },
                { name: "den // g", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): num = -1×2 + 1×2",
          body:
            "`-1×2 = -2` and `1×2 = 2`, so `num = -2 + 2 = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "-1 × 2", op: "+", right: "1 × 2", result: "0" },
            { kind: "vars", items: [{ name: "num", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 2 × 2 = 4",
          body:
            "`den = 2 × 2 = 4`, so the fraction is `0/4` - unreduced it would keep growing.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "0" },
                { name: "den", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "gcd(0, 4) = 4 → back to 0/1",
          body:
            "`gcd(|0|, 4) = 4` - any number divides 0, so the gcd is the other value. Then `0 ÷ 4 = 0` and `4 ÷ 4 = 1`.\n\nThe denominator that grew to 4 shrinks back to 1 immediately.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g = gcd(|0|, 4)", value: "4", state: "found" },
                { name: "num // g", value: "0" },
                { name: "den // g", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 3): num = 0×3 + 1×1",
          body:
            "`0×3 = 0`, and because `den` was reduced to 1, the second product is `1×1 = 1` - not `1×4`. So `num = 1`.\n\nThis is the payoff: small denominators mean small products.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active", 5: "active" },
            },
            { kind: "calc", left: "0 × 3", op: "+", right: "1 × 1", result: "1" },
            { kind: "vars", items: [{ name: "num", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Denominator: 1 × 3 = 3",
          body:
            "`den = 1 × 3 = 3`. Compare with `12` from the reduce-at-the-end approach - the numbers never had a chance to grow.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "num", value: "1" },
                { name: "den", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "gcd(1, 3) = 1 → already reduced",
          body:
            "`gcd(1, 3) = 1`, so `1/3` is already in lowest terms.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "g = gcd(|1|, 3)", value: "1", state: "found" },
                { name: "num // g", value: "1" },
                { name: "den // g", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 1/3",
          body:
            "The loop is over and the fraction is reduced by construction, so we return `1/3` directly.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, 2, 1, 3],
              indexLabels: ["a1", "b1", "a2", "b2", "a3", "b3"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "1/3", sub: "O(n log x) time · numbers stay tiny" },
          ],
        },
      ],
    },
  ],
};
