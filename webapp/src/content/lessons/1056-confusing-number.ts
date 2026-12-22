import type { Lesson } from "../../lib/types";

export const confusingNumber: Lesson = {
  question: 1056,
  statement:
    "A number is confusing if rotating it 180 degrees gives a different number while every digit stays valid. Rotation maps `0→0`, `1→1`, `6→9`, `8→8`, `9→6`; a number containing `2`, `3`, `4`, `5` or `7` can never be confusing. Given an integer `n`, return `true` if it is a confusing number, `false` otherwise.",
  example: {
    input: "n = 6",
    output: "true",
    explanation: "6 rotated 180° becomes 9 - still a valid digit, and 9 differs from 6.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "string-rebuild",
      name: "String rebuild",
      tagline: "Turn the number into text, rotate every digit from the back, and compare with the original.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'rotated_map = {"0":"0", "1":"1", "6":"9", "8":"8", "9":"6"}',
        "s = str(n)",
        'rotated = ""',
        "for ch in reversed(s):",
        "    if ch not in rotated_map: return False",
        "    rotated += rotated_map[ch]",
        "return rotated != s",
      ],
      code: `def confusing_number(n):
    rotated_map = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    s = str(n)
    rotated = ""
    for ch in reversed(s):
        if ch not in rotated_map:
            return False
        rotated += rotated_map[ch]
    return rotated != s`,
      steps: [
        {
          title: "The rotation map",
          body:
            "Rotating a number 180° flips it upside down: the last digit becomes the first. Each digit is replaced by its partner in this map.\n\n`0`, `1` and `8` are symmetric, `6` and `9` swap - and `2, 3, 4, 5, 7` have no partner at all, so a number containing one of them is never confusing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rotated_map",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "89" }] },
          ],
        },
        {
          title: 'n = 89 becomes the string "89"',
          body:
            '`str(89)` gives `"89"` and `rotated` starts empty - it will collect the rotated digits in reverse order.\n\nFrom here on we work on characters, not on the integer.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["8", "9"] },
            { kind: "vars", items: [{ name: "rotated", value: '""' }] },
          ],
        },
        {
          title: "Last character: 9 → 6",
          body:
            "`reversed(s)` starts at the last character, `'9'`. It is a key of the map (otherwise lines 6-7 would return `False`), and `rotated_map['9'] = '6'`.\n\nAppend it: `rotated = \"6\"` - the first digit of the rotated number.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 1: "active" },
              pointers: [{ name: "read", index: 1 }],
            },
            { kind: "hash", label: "rotated_map", entries: [{ key: "9", value: "6", state: "found" }] },
            { kind: "vars", items: [{ name: "rotated", value: '"6"', state: "new" }] },
          ],
        },
        {
          title: 'Next: 8 → 8, rotated = "68"',
          body:
            "The loop moves one position left, to `'8'`. `rotated_map['8'] = '8'`, so `rotated = \"6\" + \"8\" = \"68\"`.\n\nEvery digit has been read - the rotated number is 68.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "read", index: 0 }],
            },
            { kind: "hash", label: "rotated_map", entries: [{ key: "8", value: "8", state: "found" }] },
            { kind: "vars", items: [{ name: "rotated", value: '"68"', state: "found" }] },
          ],
        },
        {
          title: "A digit with no partner: n = 25",
          body:
            "For `n = 25` the first character read is `'5'`. The map has no key `'5'` - a 5 turned upside down is not a digit anymore.\n\nSo the guard on lines 6-7 returns `False` right away: 25 is not confusing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5"],
              states: { 1: "compare" },
              pointers: [{ name: "read", index: 1 }],
            },
            {
              kind: "hash",
              label: "rotated_map",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "1", state: "muted" },
                { key: "6", value: "9", state: "muted" },
                { key: "8", value: "8", state: "muted" },
                { key: "9", value: "6", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "'5' in rotated_map", value: "False", state: "muted" }] },
          ],
        },
        {
          title: 'Compare: "68" != "89" → true',
          body:
            'Back to `n = 89`: the original string is `"89"` and the rotated one is `"68"`. They differ, so 89 is confusing.\n\n`n = 11` rotates to `"11"`, equal to itself → `False`. `n = 6` rotates to `"9"`, which is not `"6"` → `True`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "rotated",
              chars: true,
              values: ["6", "8"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 0: "muted", 1: "muted" },
            },
            { kind: "vars", items: [{ name: "rotated == s", value: "False" }] },
            { kind: "answer", label: "return", value: "true", sub: "68 ≠ 89" },
          ],
        },
      ],
    },
    {
      id: "mirror-check",
      name: "Mirror check with rotation map",
      tagline: "Compare the digits from both ends inward - one mismatching pair is enough to answer true.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        'rotated_map = {"0":"0", "1":"1", "6":"9", "8":"8", "9":"6"}',
        "s = str(n)",
        "for ch in s:",
        "    if ch not in rotated_map: return False",
        "for i in range((len(s) + 1) // 2):",
        "    if s[i] != rotated_map[s[-1 - i]]: return True",
        "return False",
      ],
      code: `def confusing_number(n):
    rotated_map = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    s = str(n)
    for ch in s:
        if ch not in rotated_map:
            return False
    for i in range((len(s) + 1) // 2):
        if s[i] != rotated_map[s[-1 - i]]:
            return True
    return False`,
      steps: [
        {
          title: "Same map, no rebuild",
          body:
            "This version never builds the rotated number as a whole. It checks the digits from the outside in: position `i` must match the rotation of position `-1 - i`.\n\nIf every mirrored pair matches, rotating changes nothing and the number is not confusing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rotated_map",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "89" }] },
          ],
        },
        {
          title: 'Digits as a string: "89"',
          body: "`s = str(n)` - the same text form as before, so positions can be indexed from both ends.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "array", label: "s", chars: true, values: ["8", "9"] }],
        },
        {
          title: "Every digit must rotate: 8 ✓, 9 ✓",
          body:
            "Before any comparison, each character is looked up in the map. `'8'` is there and `'9'` is there, so the guard never returns `False`.\n\nFor `n = 25`, `'5'` would be missing and the function would stop here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "hash",
              label: "rotated_map",
              entries: [
                { key: "8", value: "8", state: "found" },
                { key: "9", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "all digits valid", value: "True", state: "found" }] },
          ],
        },
        {
          title: "How many pairs? (2 + 1) // 2 = 1",
          body:
            "Each mirrored comparison covers two ends at once, so only half the digits need checking: `(len(s) + 1) // 2` = `(2 + 1) // 2 = 1` pair for a 2-digit number.\n\nThe `+ 1` makes the middle digit of an odd length compare with itself.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "pairs to check", left: "(2 + 1)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "len(s)", value: "2" }] },
          ],
        },
        {
          title: "i = 0: compare 8 with rotate(9)",
          body:
            "Compute the partner of the mirrored digit first: `s[-1] = '9'` and `rotated_map['9'] = '6'`.\n\nThen compare: `s[0] = '8'` versus `'6'` - they are not equal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "-1 - i", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "rotate → 6", tone: "amber" }],
            },
            { kind: "hash", label: "rotated_map", entries: [{ key: "9", value: "6", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "'8'" },
                { name: "rotated_map[s[1]]", value: "'6'" },
                { name: "equal", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Different → return True",
          body:
            "One mismatching pair is enough: if position 0 does not survive rotation, the whole number cannot equal its rotated self. Return `True` for 89.\n\nFor `n = 11` the single pair is `'1'` vs `'1'`, the loop finishes, and line 10 returns `False`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "9"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "8 ≠ rotate(9)" },
          ],
        },
      ],
    },
    {
      id: "digit-arithmetic",
      name: "Digit-by-digit arithmetic",
      tagline: "Peel digits with % 10 and // 10, building the rotated number in an integer - no string at all.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "rotated_map = {0:0, 1:1, 6:9, 8:8, 9:6}",
        "original, rotated = n, 0",
        "while n:",
        "    digit = n % 10",
        "    if digit not in rotated_map: return False",
        "    rotated = rotated * 10 + rotated_map[digit]",
        "    n //= 10",
        "return rotated != original",
      ],
      code: `def confusing_number(n):
    rotated_map = {0: 0, 1: 1, 6: 9, 8: 8, 9: 6}
    original, rotated = n, 0
    while n:
        digit = n % 10
        if digit not in rotated_map:
            return False
        rotated = rotated * 10 + rotated_map[digit]
        n //= 10
    return rotated != original`,
      steps: [
        {
          title: "The map, now with integers",
          body:
            "Same rotation, but keyed by digits (integers). The whole number is processed with `% 10` and `// 10`, so no string is ever created.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "rotated_map",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "89" }] },
          ],
        },
        {
          title: "Two registers: original = 89, rotated = 0",
          body:
            "`original` keeps a copy of the input for the final comparison; `rotated` is built up digit by digit. `n` itself is destroyed as we peel digits off it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "original", value: "89" },
                { name: "rotated", value: "0" },
                { name: "n", value: "89" },
              ],
            },
          ],
        },
        {
          title: "Last digit: 89 % 10 = 9",
          body: "`n % 10` is the rightmost digit - compute it before deciding anything about it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [8, 9],
              states: { 1: "active" },
              pointers: [{ name: "n % 10", index: 1 }],
            },
            { kind: "calc", left: "89", op: "mod", right: "10", result: "9" },
          ],
        },
        {
          title: "9 is valid → rotated = 0 × 10 + 6 = 6",
          body:
            "9 has a partner, `rotated_map[9] = 6`. Push it onto `rotated`: `0 * 10 + 6 = 6`.\n\nMultiplying by 10 shifts what is already there one place left, so digits end up in reversed order.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "rotated_map", entries: [{ key: "9", value: "6", state: "found" }] },
            {
              kind: "calc",
              label: "rotated = rotated × 10 + mapped",
              left: "0 × 10",
              op: "+",
              right: "6",
              result: "6",
            },
            { kind: "vars", items: [{ name: "rotated", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Drop the digit: 89 // 10 = 8",
          body: "Integer division by 10 removes the digit we just used: `n = 8`. The loop repeats while `n` is non-zero.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "digits of n", values: [8, 9], states: { 0: "active", 1: "out" } },
            { kind: "calc", left: "89", op: "//", right: "10", result: "8" },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "Next digit: 8 % 10 = 8",
          body: "The last digit of 8 is 8 itself.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits of n",
              values: [8, 9],
              states: { 0: "active", 1: "out" },
              pointers: [{ name: "n % 10", index: 0 }],
            },
            { kind: "calc", left: "8", op: "mod", right: "10", result: "8" },
          ],
        },
        {
          title: "8 is valid → rotated = 6 × 10 + 8 = 68",
          body:
            "`rotated_map[8] = 8`, so the new rotated number is `6 * 10 + 8 = 68` - the digits of 89, reversed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "rotated_map", entries: [{ key: "8", value: "8", state: "found" }] },
            {
              kind: "calc",
              label: "rotated = rotated × 10 + mapped",
              left: "6 × 10",
              op: "+",
              right: "8",
              result: "68",
            },
            { kind: "vars", items: [{ name: "rotated", value: "68", state: "found" }] },
          ],
        },
        {
          title: "Drop: 8 // 10 = 0 → loop ends",
          body: "`n` becomes 0, so `while n` is false and the peeling stops. Nothing is left to rotate.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "10", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "0" },
                { name: "while n", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare: 68 != 89 → true",
          body:
            "The rotated number 68 differs from the original 89, so 89 is confusing.\n\nOther checks: `n = 6` → rotated 9 ≠ 6 → `True`; `n = 11` → rotated 11 → `False`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "rotated", values: [6, 8], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "original", values: [8, 9], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "rotated != original", value: "True", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "68 ≠ 89 · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
