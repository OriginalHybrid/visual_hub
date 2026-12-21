import type { Lesson } from "../../lib/types";

export const validNumber: Lesson = {
  question: 65,
  statement:
    "A valid number is an optional sign, then either an integer or a decimal (at most one dot, at least one digit overall), optionally followed by an exponent `e`/`E` with an optional sign and at least one digit. Given a string `s`, return `true` if `s` is a valid number and `false` otherwise. No whitespace or extra characters are allowed.",
  example: {
    input: 's = "0"',
    output: "true",
    explanation: '"0" is one or more digits - a valid integer.',
  },
  tags: ["String", "State Machine"],
  approaches: [
    {
      id: "regex",
      name: "Regex",
      tagline: "Write the grammar as one regular expression and let fullmatch anchor both ends.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pattern = [+-]? ( [0-9]+([.][0-9]*)? | [.][0-9]+ ) ( [eE][+-]?[0-9]+ )?",
        "return fullmatch(pattern, s) is not None",
      ],
      code: `import re
def is_number(s):
    pattern = r"[+-]?(([0-9]+([.][0-9]*)?)|([.][0-9]+))([eE][+-]?[0-9]+)?"
    return re.fullmatch(pattern, s) is not None`,
      steps: [
        {
          title: "Match the whole string",
          body:
            "The pattern is three chunks: an optional sign, a mantissa, and an optional exponent. `re.fullmatch` requires the pattern to consume **every** character - `re.match` would happily accept a prefix like `\"12abc\"`.\n\nWe trace `s = \"-2.5e+3\"`, which exercises every chunk.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              caption: "all seven characters must be consumed",
            },
          ],
        },
        {
          title: "Sign: '-' matches [+-]?",
          body:
            "The leading `[+-]?` is optional. Here it eats the `-`; for `\"0\"` it simply matches nothing and the rest of the pattern still has to work.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              states: { 0: "visited" },
              caption: "sign consumed",
            },
            { kind: "vars", items: [{ name: "sign", value: "-" }] },
          ],
        },
        {
          title: "Mantissa starts with digits: 2",
          body:
            "`[0-9]+` takes the `2`. At least one digit is required before the rest of the mantissa is considered - this is what rejects `\".e3\"`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              states: { 0: "muted", 1: "visited" },
            },
          ],
        },
        {
          title: "The dot and fraction: .5",
          body:
            "`[0-9]+([.][0-9]*)?` allows a dot with **zero** digits after it (`\"2.\"`), while the alternative `[.][0-9]+` allows a dot with no digits before it (`\".5\"`).\n\nHere the dot and the 5 are consumed - `\"2.5\"` fits the first branch.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              states: { 1: "visited", 2: "active", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "mantissa", value: "2.5", state: "found" }] },
          ],
        },
        {
          title: "Exponent: e+3",
          body:
            "`([eE][+-]?[0-9]+)?` is optional as a whole, but once the `e` is there its digits are mandatory. `\"2e\"` fails because `[0-9]+` cannot match the empty string.\n\nThe exponent sign is a separate `[+-]?` from the leading sign - that is why `\"+6e-1\"` is valid.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "active" },
            },
            { kind: "vars", items: [{ name: "exponent", value: "e+3", state: "found" }] },
          ],
        },
        {
          title: "Full match → True",
          body:
            "Every character was consumed and each required piece matched, so the result is `True`.\n\nFor the other canonical examples: `\"0\"` matches (digits only), while `\"e\"` and `\".\"` both fail because neither has any digit. Adding `\\s*` around the pattern would allow spaces - the current problem forbids them.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "2", ".", "5", "e", "+", "3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: '"-2.5e+3" is a valid number' },
          ],
        },
      ],
    },
    {
      id: "split-parts",
      name: "Split on exponent",
      tagline: "Handle the exponent first, then validate the base as a decimal.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if 'e' appears: base, exp = split at the first e",
        "    if exp is not an integer: return False",
        "else: base = s",
        "return is_decimal(base)",
        "",
        "is_decimal(p): strip sign; split at '.'",
        "    if there is a dot: each side is digits or empty, at least one digit total",
        "    else: p must be all digits",
        "is_integer(p): strip sign; p must be all digits",
      ],
      code: `def is_number(s):
    if 'e' in s.lower():
        base, _, exp = s.lower().partition('e')
        if not is_integer(exp):
            return False
    else:
        base = s
    return is_decimal(base)

def is_decimal(p):
    p = p[1:] if p[:1] in '+-' else p
    left, dot, right = p.partition('.')
    if dot:
        return (left.isdigit() or not left) and (right.isdigit() or not right) and bool(left or right)
    return p.isdigit()

def is_integer(p):
    p = p[1:] if p[:1] in '+-' else p
    return p.isdigit()`,
      steps: [
        {
          title: "Split at the exponent",
          body:
            "The number has at most two layers: a base and an exponent. `partition('e')` splits at the first `e` (lowercased), so the base is everything before it and the exponent everything after.\n\nFor `s = \"2e10\"`: base `\"2\"`, exp `\"10\"`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "e", "1", "0"],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "compare" },
              caption: "the e is the divider",
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: '"2"' },
                { name: "exp", value: '"10"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Exponent must be all digits",
          body:
            "The exponent may start with a sign, then it must be digits only: `is_integer(\"10\")` scans `1`, `0` - both digits - and returns `True`.\n\nIf any character failed, like the dot in `\"2.5\"`, the answer would already be `False`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "exp",
              chars: true,
              values: ["1", "0"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "vars", items: [{ name: 'is_integer("10")', value: "True", state: "found" }] },
          ],
        },
        {
          title: "Base: no dot means digits",
          body:
            "`is_decimal(\"2\")` strips any sign, finds no dot, and falls back to `isdigit()`. One digit is enough, so `True`.\n\nIf a dot were present, each side could be empty - but not both: `\"1.\"`, `\".5\"` and `\"1.5\"` pass, `\".\"` fails.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "base",
              chars: true,
              values: ["2"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: 'is_decimal("2")', value: "True", state: "found" }] },
          ],
        },
        {
          title: "Both parts valid → True",
          body: "Exponent integer and base decimal - `\"2e10\"` is a valid number.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "True", sub: '"2e10"' }],
        },
        {
          title: "A failing case: 99e2.5",
          body:
            "Now `s = \"99e2.5\"`. The split gives base `\"99\"` and exp `\"2.5\"` - the exponent contains a dot.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "9", "e", "2", ".", "5"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: '"99"' },
                { name: "exp", value: '"2.5"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "is_integer('2.5') → False",
          body:
            "Scanning `2`, `.`, `5`: the `2` is a digit, but `.` is not - the exponent must be an integer, so `is_number` returns `False` immediately, without even looking at the base.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "exp",
              chars: true,
              values: ["2", ".", "5"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              caption: "the dot kills it",
            },
            {
              kind: "vars",
              items: [
                { name: 'is_integer("2.5")', value: "False", state: "found" },
                { name: "result", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Edge: '.' alone is not a number",
          body:
            "`is_decimal(\".\")` splits into left `\"\"` and right `\"\"`. Each side is allowed to be empty, but the final `bool(left or right)` demands at least one digit in total - both are empty, so it returns `False`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "base",
              chars: true,
              values: ["."],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: '""' },
                { name: "right", value: '""' },
                { name: "at least one digit", value: "False", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "False", sub: '"." has no digit' },
          ],
        },
      ],
    },
    {
      id: "flag-scan",
      name: "Flag scan",
      tagline: "One pass with three flags: digit seen, dot seen, exponent seen.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "seen_digit, seen_dot, seen_exp = False, False, False",
        "for i, ch in enumerate(s):",
        "    if ch is a digit: seen_digit = True",
        "    elif ch is a sign: allowed only at i == 0 or right after e/E",
        "    elif ch == '.': reject if seen_dot or seen_exp, else set seen_dot",
        "    elif ch is e/E: reject if seen_exp or not seen_digit; reset seen_digit",
        "    else: reject",
        "return seen_digit",
      ],
      code: `def is_number(s):
    seen_digit = seen_dot = seen_exp = False
    for i, ch in enumerate(s):
        if ch.isdigit():
            seen_digit = True
        elif ch in '+-':
            if i > 0 and s[i - 1] not in 'eE':
                return False
        elif ch == '.':
            if seen_dot or seen_exp:
                return False
            seen_dot = True
        elif ch in 'eE':
            if seen_exp or not seen_digit:
                return False
            seen_exp = True
            seen_digit = False
        else:
            return False
    return seen_digit`,
      steps: [
        {
          title: "Three flags, one pass",
          body:
            "A valid number is exactly a string where: there is at least one digit, there is at most one dot, the dot comes before any exponent, and the exponent has a digit after it (possibly after a sign).\n\nTrack those facts in flags while scanning `s = \"4e-2\"`. All three start `False`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "e", "-", "2"],
            },
            {
              kind: "vars",
              items: [
                { name: "seen_digit", value: "False" },
                { name: "seen_dot", value: "False" },
                { name: "seen_exp", value: "False" },
              ],
            },
          ],
        },
        {
          title: "'4' is a digit",
          body: "The first character is a digit, so `seen_digit` becomes `True`. Nothing else changes.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "e", "-", "2"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "seen_digit", value: "True", state: "new" },
                { name: "seen_dot", value: "False" },
                { name: "seen_exp", value: "False" },
              ],
            },
          ],
        },
        {
          title: "'e' starts an exponent",
          body:
            "Before accepting the `e`, the guard `seen_exp or not seen_digit` is evaluated: `False or not True` = `False`, so nothing is rejected. Then the flags flip: `seen_exp = True`, and `seen_digit` resets to `False` because the exponent needs its **own** digit.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "e", "-", "2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "guard: reject e?",
              left: "seen_exp or not seen_digit",
              op: "=",
              right: "False or False",
              result: "False",
              verdictText: "False → accept the e",
            },
            {
              kind: "vars",
              items: [
                { name: "seen_digit", value: "False (reset)", state: "active" },
                { name: "seen_exp", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'-' is allowed right after e",
          body:
            "A sign is only legal at the very start or directly after an exponent marker. Here `i = 2 > 0` and `s[1] = 'e'`, so `s[i-1] in 'eE'` is `True` and the character is accepted.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "e", "-", "2"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "sign check",
              left: "s[i-1]",
              op: "in",
              right: "'eE'",
              result: "True",
              verdictText: "preceded by e → allowed",
            },
          ],
        },
        {
          title: "'2' is a digit again",
          body:
            "After the reset, the `2` sets `seen_digit` back to `True`. This flag now means \"the exponent has a digit\".",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["4", "e", "-", "2"],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "seen_digit", value: "True", state: "new" },
                { name: "seen_exp", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Failure: '1e' ends with no digit",
          body:
            "The `1` sets `seen_digit = True`, the `e` resets it to `False` and sets `seen_exp = True` - and then the string ends. Returning `seen_digit` gives `False`, which is exactly the `\"1e\"` case.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "e"],
              states: { 0: "visited", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "seen_digit", value: "False", state: "found" },
                { name: "seen_exp", value: "True" },
              ],
            },
            { kind: "answer", label: "return", value: "False", sub: '"1e"' },
          ],
        },
        {
          title: "Failure: '99e2.5' - dot after e",
          body:
            "By the time the dot appears, `seen_exp` is already `True`. The guard `seen_dot or seen_exp` evaluates to `False or True = True`, so the dot is rejected with `False`.\n\nA dot can only appear in the mantissa, never in the exponent.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["9", "9", "e", "2", ".", "5"],
              states: { 3: "visited", 4: "compare", 5: "muted" },
            },
            {
              kind: "calc",
              label: "guard: reject dot?",
              left: "seen_dot or seen_exp",
              op: "=",
              right: "False or True",
              result: "True",
              verdict: "too-big",
              verdictText: "True → return False",
            },
          ],
        },
        {
          title: "End of string → return seen_digit",
          body:
            "Back to `s = \"4e-2\"`: the loop ends and returns the last `seen_digit` value: `True`. The string is a valid number.\n\nThe same flag rejects `\"e\"` (no digit before the e) and `\".\"` (dot but no digit).",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [{ name: "seen_digit", value: "True", state: "found" }],
            },
            { kind: "answer", label: "return", value: "True", sub: '"4e-2"' },
          ],
        },
      ],
    },
    {
      id: "dfa",
      name: "DFA state machine",
      tagline: "A transition table where each state remembers exactly what came before.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "table = transitions for (state, class)   # -1 = no transition",
        "state = 0",
        "for ch in s:",
        "    kind = class of ch: digit, sign, dot, exp, or invalid",
        "    state = table[state][kind]",
        "    if state == -1: return False",
        "return state in {1, 4, 7}   # int, decimal, exponent digits",
      ],
      code: `def is_number(s):
    table = [
        {"sign": 3, "digit": 1, "dot": 2}, {"digit": 1, "dot": 4, "exp": 5},
        {"digit": 4}, {"digit": 1, "dot": 2}, {"digit": 4, "exp": 5},
        {"sign": 6, "digit": 7}, {"digit": 7}, {"digit": 7},
    ]
    classes = {"+": "sign", "-": "sign", ".": "dot", "e": "exp", "E": "exp"}
    state = 0
    for ch in s:
        kind = "digit" if ch.isdigit() else classes.get(ch)
        state = table[state].get(kind, -1)
        if state == -1:
            return False
    return state in (1, 4, 7)`,
      steps: [
        {
          title: "States remember what came before",
          body:
            "Instead of flags, use explicit states. The table below is the whole program: rows are states, columns are the class of the next character, and each cell is the next state (`-1` means dead).\n\nState 0 is the start. States 1 (integer), 4 (decimal) and 7 (exponent digits) are accepting.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              caption: "rows = current state · columns = class of the next character",
            },
          ],
        },
        {
          title: "Start in state 0",
          body: "Nothing has been read yet, so the machine sits in state 0.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "1,0": "active" },
            },
            { kind: "vars", items: [{ name: "state", value: "0" }] },
          ],
        },
        {
          title: "'0' is a digit: 0 → 1",
          body:
            "Read the first character of `\"0.5e-2\"`: it is a digit. Row 0, column digit says `1` - a number with integer digits so far.\n\nA state only changes when a character is consumed, and the cell tells us exactly where to go.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "1,2": "found", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: '"0"' },
                { name: "kind", value: "digit" },
                { name: "state", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'.' from int → frac (4)",
          body:
            "Row 1, column dot is `4`: the machine now allows fraction digits but no more dots. Going to state 2 instead would mean the dot came first, like in `\".5\"`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "2,3": "found", "5,0": "active" },
            },
            { kind: "vars", items: [{ name: "ch", value: '"."' }, { name: "state", value: "4", state: "new" }] },
          ],
        },
        {
          title: "'5' stays in frac (4)",
          body: "Row 4, column digit points back to 4 - a self-loop. More fraction digits are always fine.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "5,2": "found" },
            },
            { kind: "vars", items: [{ name: "ch", value: '"5"' }, { name: "state", value: "4" }] },
          ],
        },
        {
          title: "'e' from frac → exp (5)",
          body:
            "Row 4, column e is `5`. Only the exponent digits state (7) can follow - or a sign (6) first. From a state with no e-column (like 7) the `-1` would reject a second exponent.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "5,4": "found", "6,0": "active" },
            },
            { kind: "vars", items: [{ name: "ch", value: '"e"' }, { name: "state", value: "5", state: "new" }] },
          ],
        },
        {
          title: "'-' from exp → exp-sign (6)",
          body: "Row 5, column ± is `6`: after an exponent marker a sign is allowed exactly once.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "6,1": "found", "7,0": "active" },
            },
            { kind: "vars", items: [{ name: "ch", value: '"-"' }, { name: "state", value: "6", state: "new" }] },
          ],
        },
        {
          title: "'2' from exp-sign → exp-digits (7)",
          body:
            "Row 6, column digit is `7`: the exponent now has a digit. From here only more digits are possible - state 7 is one of the accepting states `{1, 4, 7}`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "7,2": "found", "8,0": "active" },
            },
            { kind: "vars", items: [{ name: "ch", value: '"2"' }, { name: "state", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Why '99e2.5' fails",
          body:
            "After `99e2` the machine is in state 7. The next character is a dot, and row 7 has no dot transition: the cell is `-1`, so `is_number` returns `False` on the spot.\n\nThat is the entire power of the DFA - every illegal combination is one `-1` away.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "transition table",
              rows: [
                ["state", "±", "digit", ".", "e"],
                ["0 start", "3", "1", "2", "-1"],
                ["1 int", "-1", "1", "4", "5"],
                ["2 dot", "-1", "4", "-1", "-1"],
                ["3 sign", "-1", "1", "2", "-1"],
                ["4 frac", "-1", "4", "-1", "5"],
                ["5 exp", "-1", "6", "7", "-1"],
                ["6 exp±", "-1", "-1", "7", "-1"],
                ["7 expd", "-1", "-1", "7", "-1"],
              ],
              states: { "8,3": "compare", "8,0": "active" },
              caption: "row 7 · dot = -1 → reject",
            },
            { kind: "vars", items: [{ name: "state", value: "-1", state: "found" }] },
          ],
        },
        {
          title: "End in state 7 → True",
          body:
            "Back to `\"0.5e-2\"`: all characters were consumed and the final state is 7, which is accepting. Return `True`.\n\nEvery character does one table lookup, so the scan is `O(n)` time and `O(1)` space.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "final state", value: "7", state: "found" }, { name: "accepting", value: "1, 4, 7" }] },
            { kind: "answer", label: "return", value: "True", sub: '"0.5e-2" · O(n) time · O(1) space' },
          ],
        },
      ],
    },
  ],
};
