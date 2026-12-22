import type { Lesson } from "../../lib/types";

export const solveTheEquation: Lesson = {
  question: 640,
  statement:
    "Solve a linear equation given as a string. Each side contains integer coefficients, `x` terms and `+`/`-` signs. Return `\"x=value\"` with the integer solution, `\"No solution\"` if none exists, or `\"Infinite solutions\"` if every value of x works.",
  example: {
    input: 'equation = "x+5-3+x=6+x-2"',
    output: '"x=2"',
    explanation: "The left side is 2x + 2 and the right side is x + 4, so x = 2.",
  },
  tags: ["Math", "String", "Parsing"],
  approaches: [
    {
      id: "split-and-parse",
      name: "Split + parse each side",
      tagline: "Turn each side into (coefficient, constant), then compare the two linear expressions.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "parse(side) -> (coef, const):",
        "    for each term with its sign:",
        "        if term is k*x: coef += sign * (k or 1)",
        "        else:           const += sign * k",
        "left, right = equation.split('=')",
        "a1, b1 = parse(left)",
        "a2, b2 = parse(right)",
        "a, b = a1 - a2, b2 - b1       # a*x = b",
        "if a == 0: return 'Infinite solutions' if b == 0 else 'No solution'",
        "return 'x=' + str(b // a)",
      ],
      code: `def parse(side):                      # -> (coefficient, constant)
    coef = const = 0
    sign, num = 1, ''
    for ch in side + '+':              # sentinel flushes the last term
        if ch.isdigit():
            num += ch
        elif ch == 'x':
            coef += sign * (int(num) if num else 1)
            sign, num = 1, ''
        else:                         # '+' or '-'
            const += sign * (int(num) if num else 0)
            sign, num = (-1 if ch == '-' else 1), ''
    return coef, const

def solve_equation(equation):
    left, right = equation.split('=')
    a1, b1 = parse(left)
    a2, b2 = parse(right)
    a, b = a1 - a2, b2 - b1        # a*x = b
    if a == 0:
        return 'Infinite solutions' if b == 0 else 'No solution'
    return 'x=%d' % (b // a)`,
      steps: [
        {
          title: "Split at the equals sign",
          body:
            "Both sides of `=` are linear expressions of the form `a*x + b`. Splitting on `'='` gives left = `x+5-3+x` and right = `6+x-2`.\n\nFrom now on each side is parsed separately into a pair `(coefficient, constant)`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: {
                0: "active",
                1: "active",
                2: "active",
                3: "active",
                4: "active",
                5: "active",
                6: "active",
                7: "compare",
                8: "muted",
                9: "muted",
                10: "muted",
                11: "muted",
                12: "muted",
              },
              caption: "left side = indices 0-6 · '=' at 7 · right side = 8-12",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "x+5-3+x" },
                { name: "right", value: "6+x-2" },
              ],
            },
          ],
        },
        {
          title: "Left: x → coefficient 1",
          body:
            "Scan the left side. The first term is `x` with no digits in front of it, so its coefficient is the implicit **1**: `coef += 1 * 1` → `coef = 1`.\n\nThe sign resets to `+` after every term.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "left side",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x"],
              states: { 0: "active" },
              pointers: [{ name: "scan", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "coef", value: "1", state: "active" },
                { name: "const", value: "0" },
                { name: "sign", value: "+" },
                { name: "num", value: "''" },
              ],
            },
          ],
        },
        {
          title: "Left: +5 → constant 5",
          body:
            "`+5` carries no `x`, so it goes to the constant. The sign is `+` and the number is 5: `const += 1 * 5`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left side",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x"],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "scan", index: 2 }],
            },
            { kind: "calc", label: "const", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Left: -3 → constant 2",
          body:
            "`-3`: the sign is `-`, so the term enters as −3. The running constant becomes `5 + (−3) = 2`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left side",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "active" },
              pointers: [{ name: "scan", index: 4 }],
            },
            { kind: "calc", label: "const", left: "5", op: "+", right: "(−3)", result: "2" },
          ],
        },
        {
          title: "Left: +x → coefficient 2",
          body:
            "The last term of the left side is `+x` again: `coef = 1 + 1 = 2`.\n\nThe left side is fully parsed: `x+5-3+x` = `2x + 2`, so `a1 = 2, b1 = 2`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "left side",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare", 6: "active" },
              pointers: [{ name: "scan", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a1", value: "2", state: "found" },
                { name: "b1", value: "2", state: "found" },
                { name: "left side", value: "2x + 2" },
              ],
            },
          ],
        },
        {
          title: "Right side: 6+x-2 → (1, 4)",
          body:
            "The same parser runs on `6+x-2`: `6` adds 6 to the constant, `+x` adds a coefficient 1, and `-2` subtracts 2.\n\nSo `a2 = 1` and `b2 = 6 − 2 = 4` - the right side is `x + 4`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "right side",
              chars: true,
              values: ["6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "muted", 4: "visited" },
            },
            { kind: "calc", label: "b2", left: "6", op: "−", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "a2", value: "1", state: "found" },
                { name: "b2", value: "4", state: "found" },
                { name: "right side", value: "x + 4" },
              ],
            },
          ],
        },
        {
          title: "Bring both sides together",
          body:
            "`2x + 2 = x + 4`. Move the x terms to the left and the constants to the right: `a = a1 − a2` and `b = b2 − b1`.\n\nThe equation is now `1x = 2`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "a = a1 − a2", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "b = b2 − b1", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "a ≠ 0 → x = 2",
          body:
            "`a = 1` is not zero, so divide: `x = b // a = 2 // 1 = 2`.\n\nIf `a` had been 0 the equation would be `0x = b`: `b = 0` means every x works (Infinite solutions), otherwise no x works (No solution).",
          pseudoLine: 10,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "The two degenerate cases",
            text: "x=x → a=0, b=0 → Infinite solutions. x=x+1 → a=0, b=-1 → No solution.",
          },
          visual: [
            { kind: "calc", label: "x = b // a", left: "2", op: "÷", right: "1", result: "2", verdict: "match", verdictText: "a ≠ 0 → unique solution" },
            { kind: "answer", label: "return", value: '"x=2"', sub: "2x + 2 = x + 4" },
          ],
        },
      ],
    },
    {
      id: "one-pass-side-sign",
      name: "One pass, flip at '='",
      tagline: "Move everything to the left as you scan: after '=', every term changes sign.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "coef = const = 0",
        "sign, side, num = 1, 1, ''",
        "for ch in equation + '+':",
        "    if ch is a digit:",
        "        num += ch",
        "    elif ch == 'x':",
        "        coef += side * sign * (num or 1)",
        "    elif ch == '=':",
        "        side, sign = -1, 1",
        "    else:",
        "        const += side * sign * (num or 0)",
        "if coef == 0: return 'Infinite solutions' if const == 0 else 'No solution'",
        "return 'x=' + str(-const // coef)",
      ],
      code: `def solve_equation(equation):
    coef = const = 0
    sign, side = 1, 1              # side flips at '='
    num = ''
    for ch in equation + '+':
        if ch.isdigit():
            num += ch
        elif ch == 'x':
            coef += side * sign * (int(num) if num else 1)
            sign, num = 1, ''
        elif ch == '=':
            side, sign = -1, 1
        else:                      # '+' or '-'
            const += side * sign * (int(num) if num else 0)
            sign, num = (-1 if ch == '-' else 1), ''
    if coef == 0:
        return 'Infinite solutions' if const == 0 else 'No solution'
    return 'x=%d' % (-const // coef)`,
      steps: [
        {
          title: "Everything moves to the left",
          body:
            "Instead of parsing two sides, keep one running expression `coef*x + const` and force it to equal 0 by moving the right side over: every term after `=` enters with its sign flipped.\n\n`side` is +1 on the left and −1 after `=`, so a single scan handles the whole string.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "active", 7: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "coef", value: "0" },
                { name: "const", value: "0" },
                { name: "side", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "x → coef = 1",
          body:
            "`x` has an implicit coefficient 1: `coef += side * sign * (num or 1) = 1 * 1 * 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "active", 7: "compare" },
              pointers: [{ name: "scan", index: 0 }],
            },
            { kind: "calc", label: "coef", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "+5 → const = 5",
          body:
            "`+5` is a constant with sign `+`: `const += 1 * 1 * 5` → `const = 5`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "compare", 2: "active", 7: "compare" },
              pointers: [{ name: "scan", index: 2 }],
            },
            { kind: "calc", label: "const", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "-3 → const = 2",
          body:
            "`-3` enters with sign `-`: `const = 5 + (−3) = 2`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "active", 7: "compare" },
              pointers: [{ name: "scan", index: 4 }],
            },
            { kind: "calc", label: "const", left: "5", op: "+", right: "(−3)", result: "2" },
          ],
        },
        {
          title: "+x → coef = 2",
          body:
            "Another `x`, so the coefficient grows: `coef = 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare", 6: "active", 7: "compare" },
              pointers: [{ name: "scan", index: 6 }],
            },
            { kind: "calc", label: "coef", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "'=' → side becomes -1",
          body:
            "The `=` sign is a token of its own: from now on `side = -1`, so every right-side term is subtracted when it is added to the left expression.\n\nNothing else changes yet.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active", 8: "muted", 9: "muted", 10: "muted", 11: "muted", 12: "muted" },
              pointers: [{ name: "scan", index: 7 }],
            },
            {
              kind: "vars",
              items: [
                { name: "coef", value: "2" },
                { name: "const", value: "2" },
                { name: "side", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "6 → const = -4",
          body:
            "`6` now carries `side = -1`: `const = 2 + (−1 * 6) = −4`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active", 9: "muted", 10: "muted", 11: "muted", 12: "muted" },
              pointers: [{ name: "scan", index: 8 }],
            },
            { kind: "calc", label: "const", left: "2", op: "+", right: "(−6)", result: "−4" },
          ],
        },
        {
          title: "+x → coef = 1",
          body:
            "The right-side `x` is subtracted too: `coef = 2 + (−1) = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "compare", 10: "active", 11: "muted", 12: "muted" },
              pointers: [{ name: "scan", index: 10 }],
            },
            { kind: "calc", label: "coef", left: "2", op: "+", right: "(−1)", result: "1" },
          ],
        },
        {
          title: "-2 → const = -2",
          body:
            "Double negative: `side = -1` and `sign = -` give `+2`, so `const = −4 + 2 = −2`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "equation",
              chars: true,
              values: ["x", "+", "5", "-", "3", "+", "x", "=", "6", "+", "x", "-", "2"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "compare", 12: "active" },
              pointers: [{ name: "scan", index: 12 }],
            },
            { kind: "calc", label: "const", left: "−4", op: "+", right: "2", result: "−2" },
          ],
        },
        {
          title: "Solve: x = -const // coef",
          body:
            "The scan ended with `coef = 1, const = −2`, i.e. `x − 2 = 0`, so `x = −const // coef = 2 // 1 = 2`.\n\nIf `coef` were 0: `const = 0` → Infinite solutions, else No solution.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "x = −const // coef", left: "2", op: "÷", right: "1", result: "2", verdict: "match", verdictText: "coef ≠ 0 → unique solution" },
            { kind: "answer", label: "return", value: '"x=2"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "regex-tokenizer",
      name: "Regex tokenizer",
      tagline: "One pattern splits the equation into (sign, number, x?) tokens - the reference solution.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "a, b, side = 0, 0, 1",
        "for eq, sign, num, isx in re.findall(r'(=)|([-+]?)(\\d*)(x?)', equation):",
        "    if eq:    side = -1          # right side of '='",
        "    elif isx: a += side * sign * (num or 1)",
        "    elif num: b -= side * num",
        "if a: return 'x=' + str(b // a)",
        "return 'Infinite solutions' if b == 0 else 'No solution'",
      ],
      code: `import re

def solve_equation(equation):
    a, b, side = 0, 0, 1
    for eq, sign, num, isx in re.findall(r'(=)|([-+]?)(\\d*)(x?)', equation):
        if eq:
            side = -1
        elif isx:
            a += side * int(sign + '1') * int(num or 1)
        elif num:
            b -= side * int(sign + num)
    if a:
        return 'x=%d' % (b // a)
    return 'Infinite solutions' if b == 0 else 'No solution'`,
      steps: [
        {
          title: "Four groups, one token each",
          body:
            "`re.findall` returns one tuple per match of `(=)|([-+]?)(\\d*)(x?)`: group 1 catches `=`, group 2 the sign, group 3 the digits and group 4 an `x`.\n\nA token like `-12x` is simply a row `('', '-', '12', 'x')` - any group may be empty, and the code checks them in order.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-12x", "·", "-", "12", "x"],
                ["=", "=", "·", "·", "·"],
                ["7", "·", "·", "7", "·"],
              ],
              states: { "0,0": "active" },
              caption: "one tuple per token: (eq, sign, num, isx)",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "b", value: "0" },
                { name: "side", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Token x → a = 1",
          body:
            "The first tuple is `('', '', '', 'x')`: no `=`, but `isx` is set, so `a += side * int(sign + '1') * int(num or 1) = 1 * 1 * 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "1,0": "active", "1,4": "found" },
            },
            { kind: "calc", label: "a", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Token +5 → b = -5",
          body:
            "`('', '+', '5', '')`: not `=`, not x, but digits exist → `b -= side * int(sign + num) = 1 * (+5)`.\n\nConstants are subtracted because they are moved to the left side.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "2,0": "active", "2,2": "found", "2,3": "found" },
            },
            { kind: "calc", label: "b", left: "0", op: "−", right: "5", result: "−5" },
          ],
        },
        {
          title: "Token -3 → b = -2",
          body:
            "`('', '-', '3', '')` subtracts `-3`: `b = −5 − (−3) = −2`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "3,0": "active", "3,2": "found", "3,3": "found" },
            },
            { kind: "calc", label: "b", left: "−5", op: "−", right: "(−3)", result: "−2" },
          ],
        },
        {
          title: "Token +x → a = 2",
          body:
            "`('', '+', '', 'x')`: an x term with implicit 1, so `a = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "4,0": "active", "4,2": "found", "4,4": "found" },
            },
            { kind: "calc", label: "a", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Token = → side = -1",
          body:
            "The tuple `('=', '', '', '')` has group 1 set, so `side = -1`. Every later term now flips sign.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "5,0": "active", "5,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "−2" },
                { name: "side", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Token 6 → b = 4",
          body:
            "`('', '', '6', '')` with `side = -1`: `b = −2 − (−1 * 6) = −2 + 6 = 4`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "6,0": "active", "6,3": "found" },
            },
            { kind: "calc", label: "b", left: "−2", op: "−", right: "(−6)", result: "4" },
          ],
        },
        {
          title: "Token +x → a = 1",
          body:
            "The right-side x is subtracted: `a = 2 + (−1 * 1) = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "7,0": "active", "7,2": "found", "7,4": "found" },
            },
            { kind: "calc", label: "a", left: "2", op: "+", right: "(−1)", result: "1" },
          ],
        },
        {
          title: "Token -2 → b = 2",
          body:
            "`b = 4 − (−1 * −2) = 4 − 2 = 2`. The token list ends here.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tokens → groups",
              rows: [
                ["token", "eq", "sign", "num", "isx"],
                ["x", "·", "·", "·", "x"],
                ["+5", "·", "+", "5", "·"],
                ["-3", "·", "-", "3", "·"],
                ["+x", "·", "+", "·", "x"],
                ["=", "=", "·", "·", "·"],
                ["6", "·", "·", "6", "·"],
                ["+x", "·", "+", "·", "x"],
                ["-2", "·", "-", "2", "·"],
              ],
              states: { "8,0": "active", "8,2": "found", "8,3": "found" },
            },
            { kind: "calc", label: "b", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "a = 1 → x = 2",
          body:
            "`a` is non-zero, so `x = b // a = 2 // 1 = 2`.\n\nIf `a` were 0: `b = 0` → Infinite solutions, otherwise No solution.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "x = b // a", left: "2", op: "÷", right: "1", result: "2", verdict: "match", verdictText: "a ≠ 0 → unique solution" },
            { kind: "answer", label: "return", value: '"x=2"', sub: "regex tokenizer · O(n)" },
          ],
        },
      ],
    },
  ],
};
