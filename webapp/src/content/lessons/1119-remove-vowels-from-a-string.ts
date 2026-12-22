import type { Lesson } from "../../lib/types";

/** The example string, one character per cell: "leetcodeisacommunityforcoders". */
const chars = ["l", "e", "e", "t", "c", "o", "d", "e", "i", "s", "a", "c", "o", "m", "m", "u", "n", "i", "t", "y", "f", "o", "r", "c", "o", "d", "e", "r", "s"];

export const removeVowelsFromAString: Lesson = {
  question: 1119,
  statement:
    "Given a string `s`, remove every vowel (`a`, `e`, `i`, `o`, `u`) and return the remaining characters in their original order. Only lowercase letters appear, and `y` is not a vowel here.",
  example: {
    input: 's = "leetcodeisacommunityforcoders"',
    output: '"ltcdscmmntyfrcdrs"',
    explanation:
      'The 12 vowels are dropped and the 17 consonants are kept, in order: "l t c d s c m m n t y f r c d r s".',
  },
  tags: ["String"],
  approaches: [
    {
      id: "loop-build",
      name: "Loop and build a new string",
      tagline: "Walk the string once and append every character that is not a vowel.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        'vowels = "aeiou"',
        'result = ""',
        "for ch in s:",
        "    if ch not in vowels:",
        "        result += ch",
        "return result",
      ],
      code: `def remove_vowels(s):
    vowels = "aeiou"
    result = ""
    for ch in s:
        if ch not in vowels:
            result += ch
    return result`,
      steps: [
        {
          title: "Setup: vowels and an empty result",
          body:
            "The most literal plan: look at each character, and keep it only if it is not one of the five vowels.\n\n`vowels` holds the five letters to reject and `result` starts empty - it will grow one kept character at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "before the loop",
              items: [
                { name: "vowels", value: '"aeiou"' },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "ch = 'l': not a vowel → append",
          body:
            "The first character is `s[0] = 'l'`. Check it against the vowels: `'l' in \"aeiou\"` is false, so the append line runs.\n\n`result = \"\" + \"l\" = \"l\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'l'" },
                { name: "'l' in vowels", value: "false", state: "muted" },
                { name: "result", value: '"l"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "ch = 'e': vowel → skip",
          body:
            "`s[1] = 'e'` is in `\"aeiou\"`, so the `if` is false and `result += ch` is skipped. `s[2]` is another `'e'` - dropped the same way.\n\nThe result is still `\"l\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "ch", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'e'" },
                { name: "'e' in vowels", value: "true", state: "found" },
                { name: "result", value: '"l" (unchanged)' },
              ],
            },
          ],
        },
        {
          title: "'t' and 'c' append → result = \"ltc\"",
          body:
            "`s[3] = 't'` and `s[4] = 'c'` both fail the vowel test, so both are appended: `\"l\" + \"t\" + \"c\" = \"ltc\"`.\n\nThis is the entire algorithm - the other 24 characters just repeat it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 3: "visited", 4: "visited" },
              pointers: [{ name: "ch", index: 4 }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '"ltc"', state: "new" }],
            },
          ],
        },
        {
          title: "All 29 characters done → return",
          body:
            "Every vowel is skipped and every consonant kept. Counting: 12 vowels dropped, `29 - 12 = 17` kept.\n\nDropped cells are outlined, kept cells are filled. Return the built string.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why + on a string is slow",
            text: "Python strings are immutable: each result += ch copies everything built so far. Over n characters that is 1 + 2 + ... + n copies, O(n²) in the worst case. Joining a list does one copy per piece.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: {
                0: "found",
                1: "out",
                2: "out",
                3: "found",
                4: "found",
                5: "out",
                6: "found",
                7: "out",
                8: "out",
                9: "found",
                10: "out",
                11: "found",
                12: "out",
                13: "found",
                14: "found",
                15: "out",
                16: "found",
                17: "out",
                18: "found",
                19: "found",
                20: "found",
                21: "out",
                22: "found",
                23: "found",
                24: "out",
                25: "found",
                26: "out",
                27: "found",
                28: "found",
              },
              caption: "filled = kept (17) · outlined = vowels dropped (12)",
            },
            { kind: "calc", label: "kept", left: "29", op: "−", right: "12", result: "17" },
            { kind: "answer", label: "return", value: '"ltcdscmmntyfrcdrs"', sub: "17 consonants in order" },
          ],
        },
      ],
    },
    {
      id: "set-filter",
      name: "Filter with a vowel set",
      tagline: "Put the vowels in a set for O(1) membership, filter with a generator, join once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'vowels = set("aeiou")',
        "kept = (c for c in s if c not in vowels)",
        'return "".join(kept)',
      ],
      code: `def remove_vowels(s):
    vowels = set("aeiou")
    kept = (c for c in s if c not in vowels)
    return "".join(kept)`,
      steps: [
        {
          title: "Turn the vowels into a set",
          body:
            "A set answers `in` in O(1) average time - no scanning five characters on every test.\n\nIt holds exactly `a, e, i, o, u`, so any character can be classified with one lookup.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Set vs string membership",
            text: 'ch in "aeiou" checks up to 5 characters; ch in {"a","e","i","o","u"} is a hash lookup. Same answer, constant cost.',
          },
          visual: [
            {
              kind: "hash",
              label: "vowels",
              entries: [
                { key: "a", value: "✓" },
                { key: "e", value: "✓" },
                { key: "i", value: "✓" },
                { key: "o", value: "✓" },
                { key: "u", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Check 'l': miss → keep",
          body:
            "The generator visits `s[0] = 'l'` and asks `'l' not in vowels`. The set has no `l`, so the condition is true and `'l'` is yielded.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "vowels",
              entries: [
                { key: "a", value: "✓" },
                { key: "e", value: "✓" },
                { key: "i", value: "✓" },
                { key: "o", value: "✓" },
                { key: "u", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "'l' not in vowels", value: "true", state: "active" }] },
          ],
        },
        {
          title: "Check 'e': hit → filtered out",
          body:
            "`s[1] = 'e'` is in the set, so `'e' not in vowels` is false and the generator yields nothing for it. Same for `s[2]`.\n\nThe kept sequence is still `[\"l\"]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "c", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "vowels",
              entries: [
                { key: "a", value: "✓" },
                { key: "e", value: "✓", state: "found" },
                { key: "i", value: "✓" },
                { key: "o", value: "✓" },
                { key: "u", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "'e' not in vowels", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Join the 17 kept characters",
          body:
            "The generator is lazy - nothing is built until `\"\".join(...)` pulls it. Join concatenates all pieces in one go, so the copying is linear instead of quadratic.\n\n17 consonants come out: `29 - 12 = 17`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "kept",
              chars: true,
              values: ["l", "t", "c", "d", "s", "c", "m", "m", "n", "t", "y", "f", "r", "c", "d", "r", "s"],
              caption: "yielded in order by the generator",
            },
            { kind: "calc", label: "kept", left: "29", op: "−", right: "12", result: "17" },
            { kind: "answer", label: "return", value: '"ltcdscmmntyfrcdrs"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "translate",
      name: "Translate with a deletion table",
      tagline: "Build the table once, then let the C-level translate() copy consonants and delete vowels in one pass.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'table = str.maketrans("", "", "aeiou")',
        "return s.translate(table)",
      ],
      code: `def remove_vowels(s):
    table = str.maketrans("", "", "aeiou")
    return s.translate(table)`,
      steps: [
        {
          title: "Build the deletion table",
          body:
            "`str.maketrans(from, to, delete)` maps characters to replacements, and every character in the third argument to `None` - meaning *delete*.\n\nWith two empty strings, the only entries are the five vowels → delete.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "table",
              entries: [
                { key: "a", value: "delete", state: "new" },
                { key: "e", value: "delete", state: "new" },
                { key: "i", value: "delete", state: "new" },
                { key: "o", value: "delete", state: "new" },
                { key: "u", value: "delete", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "table size", value: "5 entries" }] },
          ],
        },
        {
          title: "Look up 'l': not in table → kept",
          body:
            "`translate` walks the string and looks each character up in the table. `'l'` has no entry, so it is copied to the output unchanged.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "vars", items: [{ name: "lookup 'l'", value: "missing → copy", state: "active" }] },
          ],
        },
        {
          title: "Look up 'e': mapped → deleted",
          body:
            "`'e'` is in the table with value `None`, so it is skipped entirely - not replaced, deleted. `s[2]` is another `'e'`, same fate.\n\nThe output so far is `\"l\"`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "c", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "table",
              entries: [
                { key: "a", value: "delete" },
                { key: "e", value: "delete", state: "found" },
                { key: "i", value: "delete" },
                { key: "o", value: "delete" },
                { key: "u", value: "delete" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup 'e'", value: "None → delete", state: "found" }] },
          ],
        },
        {
          title: "One pass returns the answer",
          body:
            "The loop that walks the 29 characters runs inside C, not in Python. Each character costs one table lookup, and the table has a fixed five entries.\n\nResult: `\"ltcdscmmntyfrcdrs\"` - O(n) time and O(1) extra space.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why this is the fastest",
            text: "The per-character work is a C-level dictionary probe with no Python bytecode per iteration. The deletion table is constant size, so extra space does not grow with the input.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: chars,
              states: {
                0: "found",
                1: "out",
                2: "out",
                3: "found",
                4: "found",
                5: "out",
                6: "found",
                7: "out",
                8: "out",
                9: "found",
                10: "out",
                11: "found",
                12: "out",
                13: "found",
                14: "found",
                15: "out",
                16: "found",
                17: "out",
                18: "found",
                19: "found",
                20: "found",
                21: "out",
                22: "found",
                23: "found",
                24: "out",
                25: "found",
                26: "out",
                27: "found",
                28: "found",
              },
              caption: "kept: 17 consonants · deleted: 12 vowels",
            },
            { kind: "answer", label: "return", value: '"ltcdscmmntyfrcdrs"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
