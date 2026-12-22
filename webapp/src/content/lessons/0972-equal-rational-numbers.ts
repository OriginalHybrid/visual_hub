import type { Lesson } from "../../lib/types";

export const equalRationalNumbers: Lesson = {
  question: 972,
  statement:
    'A rational number can be written as an integer (`"12"`), a plain decimal (`"0.5"`), or a decimal with a repeating part in parentheses (`"0.5(25)"` = 0.525252...). Given two strings `s` and `t` in such a format, return `true` if they represent the same rational number, `false` otherwise.',
  example: {
    input: 's = "0.(52)", t = "0.5(25)"',
    output: "true",
    explanation: 'Both expand to 0.52525252... - the same repeating decimal, since 52/99 = 520/990.',
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "expand-float",
      name: "Expand + float",
      tagline: "Grow the repeating part into a long decimal string, then compare the two floats.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "def expand(x):",
        "    if '(' not in x:",
        "        return x",
        "    i = x.index('(')",
        "    repeat = x[i + 1:-1]",
        "    return x[:i] + repeat * 16",
        "return float(expand(s)) == float(expand(t))",
      ],
      code: `def expand(x):
    if '(' not in x:
        return x
    i = x.index('(')
    repeat = x[i + 1:-1]
    return x[:i] + repeat * 16

def is_rational_equal(s, t):
    return float(expand(s)) == float(expand(t))`,
      steps: [
        {
          title: "s: find the '(' at index 2",
          body:
            'Both strings hide a repeating block inside parentheses. In `s = "0.(52)"` the `\'(\'` sits at index 2: `"0."` is fixed and `"52"` repeats forever.\n\nWe locate the block first - only then can we decide how to expand it.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", ".", "(", "5", "2", ")"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "The repeat block is 52",
          body:
            'Slice between the parentheses: `x[i + 1:-1]` = `"52"`. That block is the period - it can be repeated as many times as we like.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", ".", "(", "5", "2", ")"],
              states: { 2: "muted", 3: "compare", 4: "compare" },
            },
            { kind: "vars", items: [{ name: "repeat", value: "52", state: "found" }] },
          ],
        },
        {
          title: "Expand s: 0.5252...",
          body:
            'Glue the prefix to 16 copies of the period: `"0." + "52" * 16`. The true value is 52/99 = 0.525252..., so the expansion is right for its first 16 fractional digits.',
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expanded s (first 10 cells)",
              chars: true,
              values: ["0", ".", "5", "2", "5", "2", "5", "2", "5", "2"],
              states: { 0: "visited", 1: "visited" },
              caption: "0. followed by 52 repeated",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"0."' },
                { name: "repeat × 16", value: "5252…" },
              ],
            },
          ],
        },
        {
          title: "t: find the '(' at index 3",
          body:
            'For `t = "0.5(25)"` the `\'(\'` is one position later, at index 3, because `5` is a non-repeating digit first. Prefix `"0.5"`, period `"25"`.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["0", ".", "5", "(", "2", "5", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "Expand t: 0.5252... too",
          body:
            '`"0.5" + "25" * 16` = 0.52525252525252525... - a different period, yet the same digits: `0.5(25)` = `0.(52)` = 52/99.',
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "expanded t (first 10 cells)",
              chars: true,
              values: ["0", ".", "5", "2", "5", "2", "5", "2", "5", "2"],
              caption: "identical to s digit by digit",
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"0.5"' },
                { name: "repeat × 16", value: "2525…" },
              ],
            },
          ],
        },
        {
          title: "Float compare: equal → True",
          body:
            '`float()` rounds each expansion to the nearest double: both become `0.5252525252525253`, so `==` returns `True`.\n\nThat is the right answer here, but floats keep only ~16 significant digits: `"0.(9)"` expands to 0.9999999999999999, which is **not** equal to `float("1")`. Two different rationals can also collapse to the same double.',
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "A match here is a guess",
            text: "The comparison works when the doubles happen to agree, but it is not a proof of equality.",
          },
          visual: [
            {
              kind: "calc",
              left: "0.5252525252525253",
              op: "==",
              right: "0.5252525252525253",
              result: "True",
              verdict: "match",
              verdictText: "same double",
            },
            {
              kind: "vars",
              items: [
                { name: "float(s)", value: "0.5252525252525253" },
                { name: "float(t)", value: "0.5252525252525253" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            'The easy approach answers `True` for this pair. It is short and usually right - but for a HARD problem, "usually" is not enough. The next approaches compare exact integers.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "0.(52) = 0.5(25) = 52/99" }],
        },
      ],
    },
    {
      id: "shift-subtract",
      name: "Shift & subtract",
      tagline: "Build an exact integer fraction for each string by cancelling the repeating tail.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "def to_fraction(x):",
        "    i = x.find('.')",
        "    if i == -1:",
        "        return int(x), 1",
        "    whole, rest = int(x[:i]), x[i+1:]",
        "    j = rest.find('(')",
        "    if j == -1:",
        "        return whole * 10**len(rest) + int(rest), 10**len(rest)",
        "    a, b = j, len(rest) - j - 2",
        "    prefix, repeat = int(rest[:j] or '0'), int(rest[j+1:-1])",
        "    shifted = whole * 10**a + prefix",
        "    scaled = shifted * 10**b + repeat",
        "    return scaled - shifted, 10**a * (10**b - 1)",
        "def is_rational_equal(s, t):",
        "    n1, d1 = to_fraction(s)",
        "    n2, d2 = to_fraction(t)",
        "    return n1 * d2 == n2 * d1",
      ],
      code: `def to_fraction(x):
    i = x.find('.')
    if i == -1:
        return int(x), 1
    whole, rest = int(x[:i]), x[i+1:]
    j = rest.find('(')
    if j == -1:
        return whole * 10**len(rest) + int(rest), 10**len(rest)
    a, b = j, len(rest) - j - 2
    prefix, repeat = int(rest[:j] or '0'), int(rest[j+1:-1])
    shifted = whole * 10**a + prefix
    scaled = shifted * 10**b + repeat
    return scaled - shifted, 10**a * (10**b - 1)

def is_rational_equal(s, t):
    n1, d1 = to_fraction(s)
    n2, d2 = to_fraction(t)
    return n1 * d2 == n2 * d1`,
      steps: [
        {
          title: "Split s: whole 0, no prefix, repeat 52",
          body:
            'Peel the string into three pieces: the whole part before the dot, the prefix before `\'(\'`, and the repeating block inside it. For `s`: `whole = 0`, `prefix = ""`, `repeat = "52"`.\n\nThat also fixes the two powers we need: `a = 0` non-repeating digits and `b = 2` repeating digits.',
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", ".", "(", "5", "2", ")"],
              states: { 0: "active", 3: "compare", 4: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "whole", value: "0" },
                { name: "prefix", value: '""' },
                { name: "repeat", value: "52", state: "found" },
                { name: "a", value: "0" },
                { name: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Shift s: 100x − x = 52",
          body:
            "Multiply by `10^(a+b) = 100`: `100x = 52.(52)`. Multiply by `10^a = 1`: `x = 0.(52)`. The repeating tails are identical, so subtracting cancels them exactly: `99x = 52`.\n\nHence `x = 52/99` - no rounding anywhere.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "coefficient", left: "100", op: "−", right: "1", result: "99" },
            { kind: "calc", label: "integer parts", left: "52", op: "−", right: "0", result: "52" },
            { kind: "vars", items: [{ name: "x", value: "52/99", state: "found" }] },
          ],
        },
        {
          title: "Split t: prefix 5, repeat 25",
          body:
            'Same peel for `t = "0.5(25)"`: `whole = 0`, `prefix = "5"`, `repeat = "25"`, so `a = 1` and `b = 2`.',
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["0", ".", "5", "(", "2", "5", ")"],
              states: { 0: "active", 2: "compare", 4: "compare", 5: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "whole", value: "0" },
                { name: "prefix", value: "5" },
                { name: "repeat", value: "25", state: "found" },
                { name: "a", value: "1" },
                { name: "b", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Shift t: 1000x − 10x = 520",
          body:
            "Now `a + b = 3`, so `1000x = 525.(25)`, while `10x = 5.(25)`. Subtract: `990x = 520`, i.e. `x = 520/990`.\n\nBoth fractions are exact - no precision is lost.",
          pseudoLine: 13,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "coefficient", left: "1000", op: "−", right: "10", result: "990" },
            { kind: "calc", label: "integer parts", left: "525", op: "−", right: "5", result: "520" },
            { kind: "vars", items: [{ name: "x", value: "520/990", state: "found" }] },
          ],
        },
        {
          title: "Cross-multiply: 52·990 vs 520·99",
          body:
            "To compare `n1/d1` with `n2/d2` we need neither a common denominator nor a gcd - just compare `n1 * d2` with `n2 * d1`.\n\n`52 × 990 = 51480` and `520 × 99 = 51480`: the products agree, so the fractions agree.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "52", op: "×", right: "990", result: "51480", verdict: "match", verdictText: "n1 · d2" },
            { kind: "calc", left: "520", op: "×", right: "99", result: "51480", verdict: "match", verdictText: "n2 · d1" },
          ],
        },
        {
          title: "Return True",
          body: "Equal products → equal rationals. `0.(52)` and `0.5(25)` are both 52/99.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "52/99 == 520/990" }],
        },
      ],
    },
    {
      id: "fraction",
      name: "Fraction library",
      tagline: "Let fractions.Fraction reduce every piece to lowest terms, then compare.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "def frac(x):",
        "    if '.' not in x:",
        "        return Fraction(int(x), 1)",
        "    i = x.index('.')",
        "    value = Fraction(int(x[:i]), 1)",
        "    rest = x[i+1:]",
        "    if '(' not in rest:",
        "        return value + Fraction(int(rest), 10 ** len(rest))",
        "    j = rest.index('(')",
        "    if j:",
        "        value += Fraction(int(rest[:j]), 10 ** j)",
        "    repeat = rest[j+1:-1]",
        "    return value + Fraction(int(repeat), 10**j * (10**len(repeat) - 1))",
        "return frac(s) == frac(t)",
      ],
      code: `from fractions import Fraction

def frac(x):
    if '.' not in x:
        return Fraction(int(x), 1)
    i = x.index('.')
    value = Fraction(int(x[:i]), 1)
    rest = x[i+1:]
    if '(' not in rest:
        return value + Fraction(int(rest), 10 ** len(rest))
    j = rest.index('(')
    if j:
        value += Fraction(int(rest[:j]), 10 ** j)
    repeat = rest[j+1:-1]
    return value + Fraction(int(repeat), 10**j * (10**len(repeat) - 1))

def is_rational_equal(s, t):
    return frac(s) == frac(t)`,
      steps: [
        {
          title: "s: the whole part is 0",
          body:
            '`Fraction` keeps exact integer ratios. Start with the part before the dot: `value = Fraction(0, 1)`, and keep `rest = "(52)"` for the fractional digits.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", ".", "(", "5", "2", ")"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "0/1" },
                { name: "rest", value: '"(52)"' },
              ],
            },
          ],
        },
        {
          title: "s: repeat 52 → add 52/99",
          body:
            "`j = 0`, so there is no prefix to add. The repeating block contributes `Fraction(52, 10^0 * (10^2 - 1))`.\n\nCompute the denominator first: `1 × 99 = 99`, so `value = 0 + 52/99`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", ".", "(", "5", "2", ")"],
              states: { 3: "compare", 4: "compare" },
            },
            { kind: "calc", label: "denominator", left: "1", op: "×", right: "99", result: "99" },
            {
              kind: "vars",
              items: [
                { name: "repeat", value: "52" },
                { name: "value", value: "52/99", state: "found" },
              ],
            },
          ],
        },
        {
          title: "t: prefix 5 → add 5/10",
          body:
            "For `t`, `j = 1`: the digit `5` sits before the parentheses. It contributes `Fraction(5, 10^1) = 5/10`, which `Fraction` instantly reduces to `1/2`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["0", ".", "5", "(", "2", "5", ")"],
              states: { 2: "active" },
            },
            { kind: "calc", label: "prefix term", left: "5", op: "/", right: "10", result: "1/2" },
            { kind: "vars", items: [{ name: "value", value: "1/2", state: "found" }] },
          ],
        },
        {
          title: "t: repeat 25 → add 25/990",
          body:
            '`repeat = "25"` and the denominator is `10^j * (10^b - 1) = 10 × 99 = 990`.\n\nSo the repeating tail adds `25/990`.',
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["0", ".", "5", "(", "2", "5", ")"],
              states: { 4: "compare", 5: "compare" },
            },
            { kind: "calc", label: "denominator", left: "10", op: "×", right: "99", result: "990" },
            {
              kind: "vars",
              items: [
                { name: "repeat", value: "25" },
                { name: "term", value: "25/990" },
              ],
            },
          ],
        },
        {
          title: "Sum: 495/990 + 25/990",
          body:
            "Common denominator 990: `1/2 = 495/990`. Add the tail: `495 + 25 = 520`, so `value = 520/990`.\n\n`Fraction` reduces it automatically to `52/99`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "495", op: "+", right: "25", result: "520" },
            {
              kind: "vars",
              items: [
                { name: "value", value: "520/990" },
                { name: "reduced", value: "52/99", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare: 52/99 == 52/99 → True",
          body:
            "Both sides are now stored in lowest terms, so `==` is a plain integer comparison - exact by construction, no float rounding. Return `True`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "52/99",
              op: "==",
              right: "52/99",
              result: "True",
              verdict: "match",
              verdictText: "same reduced fraction",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
