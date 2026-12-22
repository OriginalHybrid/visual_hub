import type { Lesson } from "../../lib/types";

export const reformatTheString: Lesson = {
  question: 1417,
  statement:
    "Given an alphanumeric string `s`, rearrange its characters so that no two adjacent characters are of the same type - a letter never touches a letter and a digit never touches a digit. Return **any** valid arrangement, or `\"\"` if none exists.",
  example: {
    input: 's = "covid2019"',
    output: '"c2o0v1i9d"',
    explanation:
      'Five letters and four digits, so the letters start. Other interleavings such as "c0v9d2o1i" are accepted too - LeetCode checks only the adjacency rule.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "interleave-validate",
      name: "Interleave, then validate",
      tagline: "Stitch the two piles together with the longer one first, then check every neighbour.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "letters = [c for c in s if c.isalpha()]",
        "digits  = [c for c in s if c.isdigit()]",
        "if len(letters) < len(digits): swap the piles",
        "out = []",
        "for i in range(len(letters)):",
        "    out.append(letters[i])",
        "    if i < len(digits): out.append(digits[i])",
        'out = "".join(out)',
        "for i in range(1, len(out)):",
        '    if type(out[i]) == type(out[i - 1]): return ""',
        "return out",
      ],
      code: `def reformat(s):
    letters = [c for c in s if c.isalpha()]
    digits = [c for c in s if c.isdigit()]
    if len(letters) < len(digits):
        letters, digits = digits, letters
    out = []
    for i in range(len(letters)):
        out.append(letters[i])
        if i < len(digits):
            out.append(digits[i])
    out = "".join(out)
    for i in range(1, len(out)):
        if out[i].isdigit() == out[i - 1].isdigit():
            return ""
    return out`,
      steps: [
        {
          title: "Split off the letters",
          body:
            "The only thing that matters about a character is its **type**, so the first job is to separate the two kinds. A comprehension keeps just the characters where `isalpha()` is true.\n\nIn `\"covid2019\"` that is c, o, v, i, d - the four digits stay behind for the next pass.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
              },
              caption: "letters kept, digits skipped",
            },
            { kind: "vars", items: [{ name: "letters", value: "[c, o, v, i, d]" }] },
          ],
        },
        {
          title: "Then the digits",
          body:
            "The mirror comprehension keeps the characters where `isdigit()` is true.\n\nTogether the two piles hold exactly the original characters - nothing lost, nothing duplicated.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
              },
              caption: "digits kept, letters skipped",
            },
            { kind: "vars", items: [{ name: "digits", value: "[2, 0, 1, 9]" }] },
          ],
        },
        {
          title: "Longer pile goes first",
          body:
            "Compare the sizes: 5 letters against 4 digits.\n\n`5 < 4` is false, so nothing is swapped and the letters take the first turn. If the digits were longer, the two lists would trade names and the digits would start - the longer pile has to both start and end the alternation.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(letters)", value: "5" },
                { name: "len(digits)", value: "4" },
                { name: "5 < 4", value: "False → keep order", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 0: append c, then 2",
          body:
            "The loop appends `letters[i]` first, then - while a digit is still available - `digits[i]` right after.\n\nFor i = 0 that is `c` followed by `2`: one letter, one digit, alternating by construction.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["c", "o", "v", "i", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "digits",
              values: ["2", "0", "1", "9"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "out",
              values: ["c", "2"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "The middle pairs: o0, v1, i9",
          body:
            "i = 1, 2, 3 repeat the same two appends.\n\nAfter four turns `out` is `\"c2o0v1i9\"` and all four digits are used up - every letter is immediately followed by a digit.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "out",
              values: ["c", "2", "o", "0", "v", "1", "i", "9"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
              },
              caption: "4 letters + 4 digits, in perfect turns",
            },
            { kind: "vars", items: [{ name: "digits left", value: "0" }] },
          ],
        },
        {
          title: "i = 4: append d, no digit left",
          body:
            "One letter is still waiting: `letters[4] = d`. It is appended as usual, then the guard `i < len(digits)` is checked and `4 < 4` is false, so no digit follows.\n\n`d` lands at the very end, which is safe because the longer pile started the alternation.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "out",
              values: ["c", "2", "o", "0", "v", "1", "i", "9", "d"],
              states: { 8: "found" },
              caption: "the extra letter goes last",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "len(digits)", value: "4" },
                { name: "i < len(digits)", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check every neighbour",
          body:
            "Join the pieces into `\"c2o0v1i9d\"` and walk from index 1, comparing each character with the previous one.\n\nA pair is invalid only when both are digits or both are letters. Here every neighbour switches type, so the check never fires.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["c", "2", "o", "0", "v", "1", "i", "9", "d"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
              },
              caption: "8 adjacent pairs, all mixing a letter with a digit",
            },
          ],
        },
        {
          title: "Return the reformatted string",
          body:
            "Validation passed, so return `out`.\n\nIf any adjacent pair had shared a type, line 14 would have returned the empty string instead - that is the entire failure logic.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "c2o0v1i9d",
              sub: "5 letters and 4 digits, perfectly interleaved",
            },
          ],
        },
      ],
    },
    {
      id: "count-zip",
      name: "Check counts, then zip",
      tagline: "Fail fast when the piles differ by more than one, then let zip interleave them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "letters = [c for c in s if c.isalpha()]",
        "digits  = [c for c in s if c.isdigit()]",
        'if abs(len(letters) - len(digits)) > 1: return ""',
        "if len(digits) > len(letters): swap",
        'result = "".join(a + b for a, b in zip(letters, digits))',
        "return result + letters[len(digits):]",
      ],
      code: `def reformat(s):
    letters = [c for c in s if c.isalpha()]
    digits = [c for c in s if c.isdigit()]
    if abs(len(letters) - len(digits)) > 1:
        return ""
    if len(digits) > len(letters):
        letters, digits = digits, letters
    result = "".join(a + b for a, b in zip(letters, digits))
    return result + letters[len(digits):]`,
      steps: [
        {
          title: "Split off the letters",
          body:
            "Same first move as always: walk `s` once and keep the characters that pass `isalpha()`.\n\nOrder inside a pile never matters - we only need the right **type** at each position - so preserving the original order is the simplest choice.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
              },
            },
            { kind: "vars", items: [{ name: "letters", value: "[c, o, v, i, d]" }] },
          ],
        },
        {
          title: "And the digits",
          body:
            "The second comprehension collects the digits. Count them: 4, one fewer than the letters.\n\nThat difference is exactly what the next step checks.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "muted",
                4: "muted",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
              },
            },
            { kind: "vars", items: [{ name: "digits", value: "[2, 0, 1, 9]" }] },
          ],
        },
        {
          title: "Can it even work? |5 − 4| = 1",
          body:
            "Counts may differ by at most one, otherwise some same-type pair is unavoidable. Compute it: `|5 - 4| = 1`.\n\nThe check `1 > 1` is false, so we continue. On `\"leetcode\"` this step alone would stop everything: `|8 - 0| = 8`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "abs(len(letters) - len(digits))",
              left: "5",
              op: "−",
              right: "4",
              result: "1",
            },
            { kind: "vars", items: [{ name: "1 > 1", value: "False → keep going" }] },
          ],
        },
        {
          title: "Which pile starts? 4 > 5 is false",
          body:
            "If the digits outnumbered the letters, the piles would swap so the longer one leads.\n\nHere `len(digits) = 4` is not greater than `len(letters) = 5`, so the letters stay first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(digits)", value: "4" },
                { name: "len(letters)", value: "5" },
                { name: "4 > 5", value: "False → letters first", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "zip pairs them: c2 o0 v1 i9",
          body:
            "`zip(letters, digits)` walks both lists at once and hands out `(c, 2), (o, 0), (v, 1), (i, 9)`. The join glues each pair together.\n\nOne expression replaces the whole append loop, and it stops automatically when the shorter pile runs out.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["c2", "o0", "v1", "i9"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: '"c2o0v1i9"' }] },
          ],
        },
        {
          title: "Append the leftover d",
          body:
            "Digits ran out first, so at most one letter remains: `letters[len(digits):] = letters[4:] = \"d\"`.\n\n`\"c2o0v1i9\" + \"d\"` is the final answer. The slice is empty when the counts are equal, so the same line handles every valid input.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "letters",
              values: ["c", "o", "v", "i", "d"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [{ name: "letters[4:]", index: 4 }],
            },
            {
              kind: "answer",
              label: "return",
              value: "c2o0v1i9d",
              sub: "result + leftover",
            },
          ],
        },
      ],
    },
    {
      id: "in-place-swap",
      name: "In-place swaps",
      tagline: "Put the majority type on its parity of slots, then swap every misplaced pair. O(1) extra space.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "chars = list(s); n = len(chars)",
        "letters = count of letters in chars",
        'if abs(letters - (n - letters)) > 1: return ""',
        "letter_at = 0 if letters >= n - letters else 1",
        "i starts on a letter slot and skips correct letters",
        "j starts on a digit slot and skips correct digits",
        "while i < n and j < n:",
        "    swap chars[i] and chars[j]",
        'return "".join(chars)',
      ],
      code: `def reformat(s):
    chars = list(s)
    n = len(chars)
    letters = sum(c.isalpha() for c in chars)
    if abs(letters - (n - letters)) > 1:
        return ""
    letter_at = 0 if letters >= n - letters else 1
    i, j = letter_at, 1 - letter_at
    while i < n and j < n:
        while i < n and chars[i].isalpha():
            i += 2
        while j < n and not chars[j].isalpha():
            j += 2
        if i < n and j < n:
            chars[i], chars[j] = chars[j], chars[i]
    return "".join(chars)`,
      steps: [
        {
          title: "Copy into a mutable list",
          body:
            "Python strings cannot be changed in place, so copy the characters into a list first.\n\nThat list is the only extra structure this approach needs - everything after this happens by swapping cells inside it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
            },
          ],
        },
        {
          title: "Count the letters: 5",
          body:
            "One pass counts letters; digits are simply the rest, `9 - 5 = 4`.\n\n`sum` over booleans works because `True` counts as 1 in Python.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "9" },
                { name: "letters", value: "5" },
                { name: "n - letters", value: "4", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Balance check: |5 − 4| = 1",
          body:
            "If the counts differed by 2 or more, some same-type pair would be unavoidable and line 6 would return `\"\"`.\n\nHere the difference is 1, so an arrangement exists and we keep going.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "abs(letters - (n - letters))",
              left: "5",
              op: "−",
              right: "4",
              result: "1",
            },
            { kind: "vars", items: [{ name: "1 > 1", value: "False → possible" }] },
          ],
        },
        {
          title: "Letters belong on even slots",
          body:
            "With 5 letters and 4 digits there are more letters, so every even slot 0, 2, 4, 6, 8 must hold a letter and the odd slots hold digits.\n\n`letter_at` records that decision: 0 means letters own the even indexes. If digits were the majority it would be 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: { 0: "active", 2: "active", 4: "active", 6: "active", 8: "active" },
              caption: "letter slots: 0, 2, 4, 6, 8",
            },
          ],
        },
        {
          title: "i scans even slots for a digit",
          body:
            "i starts at 0 and jumps by 2, skipping slots that already hold a letter.\n\nIt stops at index 6, where `0` sits on a letter slot - a misplaced digit.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: { 0: "visited", 2: "visited", 4: "visited", 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
              caption: "c, v, d are already fine - 0 is not",
            },
          ],
        },
        {
          title: "j scans odd slots for a letter",
          body:
            "j starts at 1 - the other parity - and jumps by 2, skipping slots that already hold a digit.\n\nThe first odd slot holds `o`, a letter on a digit slot. Now we have two cells that are wrong for their positions.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "o", "v", "i", "d", "2", "0", "1", "9"],
              states: { 0: "visited", 2: "visited", 4: "visited", 6: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap: o ↔ 0",
          body:
            "`o` belongs on an even slot and `0` belongs on an odd slot, so exchanging them fixes both at once.\n\nAfter the swap slot 1 holds the digit `0` and slot 6 holds the letter `o`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "0", "v", "i", "d", "2", "o", "1", "9"],
              states: { 1: "found", 6: "found" },
              connectors: [{ from: 1, to: 6, label: "o ↔ 0", tone: "mint" }],
              caption: "both cells are now the right type",
            },
          ],
        },
        {
          title: "Next mismatches: i = 8, j = 3",
          body:
            "Back to the top of the loop. i moves past the new letter at 6 and stops at 8, where `9` sits on a letter slot.\n\nj moves past the new digit at 1 and stops at 3, where `i` sits on a digit slot.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "0", "v", "i", "d", "2", "o", "1", "9"],
              states: { 1: "found", 6: "found", 8: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 8 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap the second misplaced pair",
          body:
            "Same story: the letter `i` moves to slot 8 and the digit `9` moves to slot 3.\n\nEvery even slot now holds a letter and every odd slot a digit.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["c", "0", "v", "9", "d", "2", "o", "1", "i"],
              states: { 3: "found", 8: "found" },
              connectors: [{ from: 3, to: 8, label: "i ↔ 9", tone: "mint" }],
            },
          ],
        },
        {
          title: "No mismatches left → return",
          body:
            "i runs on to 10 and j to 9 - both past the end - so the loop exits and the list is joined.\n\nThe result differs from the example output, but every adjacent pair still switches type: LeetCode accepts any valid arrangement.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "10" },
                { name: "j", value: "9" },
                { name: "n", value: "9" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "c0v9d2o1i",
              sub: "another valid interleaving",
            },
          ],
        },
      ],
    },
  ],
};
