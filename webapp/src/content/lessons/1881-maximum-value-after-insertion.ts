import type { Lesson } from "../../lib/types";

export const maximumValueAfterInsertion: Lesson = {
  question: 1881,
  statement:
    "You are given a very large integer `n`, represented as a string, and an integer digit `x`. The digits in `n` and `x` are in the range `[1, 9]`, and `n` may represent a negative number. Insert `x` anywhere in the decimal representation of `n` - never to the left of the minus sign - to maximize `n`'s numerical value. Return the resulting string.",
  example: {
    input: 'n = "99", x = 9',
    output: '"999"',
    explanation: 'Every insertion slot gives "999", so the maximum is "999".',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "try-every-slot",
      name: "Try every slot",
      tagline: "Build all n + 1 candidate strings and keep the largest value.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "d = str(x)",
        "best = None",
        "for i in 0 .. len(n):            # every slot, ends included",
        "    if i == 0 and n[0] == '-':   # never left of the sign",
        "        continue",
        "    cand = n[:i] + d + n[i:]",
        "    if best is None or int(cand) > int(best):",
        "        best = cand",
        "return best",
      ],
      code: `def maximum_value(n, x):
    d = str(x)
    best = None
    for i in range(len(n) + 1):
        if i == 0 and n[0] == '-':
            continue
        cand = n[:i] + d + n[i:]
        if best is None or int(cand) > int(best):
            best = cand
    return best`,
      steps: [
        {
          title: "Three slots in '99'",
          body:
            "`d = str(x) = '9'`, and a string of length 2 has `len(n) + 1 = 3` insertion slots: before index 0, between the digits, and after index 1.\n\nThe guard matters for negative input: if `n` started with `-`, slot 0 would put the digit left of the sign, so the loop skips it with `continue`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              caption: "slots: 0 before · 1 between · 2 after",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "9" },
                { name: "slots", value: "3" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "i = 0: first candidate '999'",
          body:
            "`cand = n[:0] + '9' + n[0:]` - the prefix is empty, so this is `'' + '9' + '99' = '999'`.\n\n`best` is still `None`, so the candidate is stored without any comparison.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "cand", left: "'9'", op: "+", right: "'99'", result: "'999'" },
            { kind: "vars", items: [{ name: "best", value: "None → '999'", state: "new" }] },
          ],
        },
        {
          title: "i = 1: '999' again",
          body:
            "`cand = '9' + '9' + '9' = '999'`. Now `best` is set, so the code runs `int('999') > int('999')` → `999 > 999` → `False`.\n\nA tie is not an improvement - `best` stays `'999'`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "999",
              op: ">",
              right: "999",
              result: "False",
              verdictText: "tie → keep the old best",
            },
          ],
        },
        {
          title: "i = 2: one more tie",
          body:
            "`cand = '99' + '9' + '' = '999'`, and `999 > 999` is `False` again.\n\nAll three slots happen to produce the same string here, so `best` never changes after the first one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              states: { 0: "muted", 1: "muted" },
              caption: "slot 2 sits after the last character",
            },
            { kind: "calc", left: "999", op: ">", right: "999", result: "False", verdictText: "no change" },
          ],
        },
        {
          title: "Each check costs O(n)",
          body:
            "Every `int(cand)` converts a string of up to n + 1 digits - O(n) work - and there are n + 1 slots, so the total is O(n²).\n\nFor a 100,000-digit `n` that is far too slow; the next approach finds the right slot without trying them all.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "slots", value: "n + 1" },
                { name: "cost per slot", value: "O(n)" },
                { name: "total", value: "O(n²)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return '999'",
          body: "The best candidate is returned as a string.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["9", "9"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '"999"', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy scan",
      tagline: "Walk the digits once and insert where the value stops improving.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "d = str(x)",
        "if n[0] == '-':                  # negative: keep the magnitude small",
        "    for i in 1 .. len(n)-1:",
        "        if n[i] > d: return n[:i] + d + n[i:]",
        "    return n + d",
        "for i in 0 .. len(n)-1:          # positive: make the prefix bigger",
        "    if n[i] < d: return n[:i] + d + n[i:]",
        "return n + d",
      ],
      code: `def maximum_value(n, x):
    d = str(x)
    if n[0] == '-':
        for i in range(1, len(n)):
            if n[i] > d:
                return n[:i] + d + n[i:]
        return n + d
    for i in range(len(n)):
        if n[i] < d:
            return n[:i] + d + n[i:]
    return n + d`,
      steps: [
        {
          title: "Negative → smaller magnitude wins",
          body:
            "Let us trace `n = '-13'`, `x = 2`: `n[0] == '-'`, so the first branch runs. For a negative number a bigger magnitude means a smaller value (`-213 < -123`), so we insert `d` before the first digit greater than `d` - that keeps the magnitude as small as possible.\n\nFor a positive `n` the mirror rule applies: insert before the first digit smaller than `d`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["-", "1", "3"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "sign", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "looking for", value: "first digit > 2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: compare 1 with 2",
          body:
            "`n[1] = '1'`, and `'1' > '2'` is false. Inserting here would give `-213`, a bigger magnitude than `-13` - strictly worse.\n\nKeep scanning.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["-", "1", "3"],
              chars: true,
              states: { 0: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdictText: "1 ≤ 2 → keep going",
            },
          ],
        },
        {
          title: "i = 2: compare 3 with 2",
          body:
            "`n[2] = '3'`, and `'3' > '2'` is true. This is the first digit bigger than `d`, so inserting right before it gives the smallest magnitude we can get.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["-", "1", "3"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdictText: "3 > 2 → insert here",
            },
          ],
        },
        {
          title: "Insert before the 3",
          body:
            "`i = 2`, so the pieces are `n[:2] = '-1'`, `d = '2'` and `n[2:] = '3'`:\n\n`'-1' + '2' + '3' = '-123'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "n",
              values: ["-", "1", "3"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix n[:2]", value: "-1" },
                { name: "insert d", value: "2", state: "new" },
                { name: "suffix n[2:]", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["-", "1", "2", "3"],
              chars: true,
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Was -123 really the best slot?",
          body:
            "The other slots give `-213` (before the 1) and `-132` (append). As numbers `-213 < -132 < -123`, so yes - the first digit greater than `d` marks exactly the right place.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["-213", "-123", "-132"],
              states: { 1: "found" },
              caption: "slot 1 · slot 2 · slot 3 (append)",
            },
            {
              kind: "calc",
              left: "-123",
              op: ">",
              right: "-132",
              result: "True",
              verdict: "match",
              verdictText: "the chosen slot wins",
            },
          ],
        },
        {
          title: "Return '-123'",
          body:
            "One left-to-right pass: O(n) time, plus O(n) for the returned string.\n\nPositive numbers use the same loop with `<` instead of `>`: for `'99'` no digit is smaller than 9, so 9 is appended and the answer is `'999'`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: '"-123"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
