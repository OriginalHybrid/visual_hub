import type { Lesson } from "../../lib/types";

export const uniqueSubstringsInWraparoundString: Lesson = {
  question: 467,
  statement:
    "The string `base` is `abcdefghijklmnopqrstuvwxyz` repeated forever, so it wraps around: `...xyzabc...`. Given a string `p`, return how many distinct non-empty substrings of `p` also appear in `base`.",
  example: {
    input: 'p = "zab"',
    output: "6",
    explanation:
      'The distinct wraparound substrings are "z", "a", "b", "za", "ab" and "zab" - all found in ...xyzabc... .',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "every-substring",
      name: "Every substring + set",
      tagline: "Generate all substrings, keep the wraparound ones in a set, and return its size.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "def is_wrap(s):",
        "    for k in 1..len(s)-1:",
        "        if (s[k] - s[k-1]) % 26 != 1: return False",
        "    return True",
        "found = set()",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        sub = p[i:j+1]",
        "        if is_wrap(sub): found.add(sub)",
        "return len(found)",
      ],
      code: `def find_substring_in_wrapround_string(p):
    def is_wrap(s):
        for k in range(1, len(s)):
            if (ord(s[k]) - ord(s[k - 1])) % 26 != 1:
                return False
        return True
    found = set()
    for i in range(len(p)):
        for j in range(i, len(p)):
            sub = p[i:j + 1]
            if is_wrap(sub):
                found.add(sub)
    return len(found)`,
      steps: [
        {
          title: "Six substrings to test",
          body:
            "Every substring is a pair `(i, j)` with `j ≥ i`. For `n = 3` that is `3·4/2 = 6` candidates.\n\n`is_wrap` checks adjacent characters: a substring is valid when each character is the previous one + 1 modulo 26.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "p", chars: true, values: ["z", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "candidates", value: "6" },
                { name: "valid so far", value: "0" },
              ],
            },
          ],
        },
        {
          title: '"z" has no neighbours → valid',
          body:
            '`i = j = 0` gives the single character `"z"`. The `k` loop runs zero times, so `is_wrap` returns True without comparing anything.\n\nAdd it: `found = {"z"}`.',
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"z"' },
                { name: "neighbour pairs", value: "0" },
                { name: "wraps", value: "True" },
              ],
            },
            { kind: "hash", label: "found", entries: [{ key: "z", value: "✓", state: "new" }] },
          ],
        },
        {
          title: '"za": (a − z) mod 26 = 1',
          body:
            'For `sub = "za"` the only adjacent pair is `z → a`. Compute the gap: `(0 − 25) mod 26 = 1` - exactly one step forward on the wraparound alphabet.\n\nSo `"za"` is valid too and joins the set.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              label: "gap from z to a",
              left: "(0 − 25)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "difference 1 → wraparound",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: '"zab": a → b also steps by 1',
          body:
            '`z → a` we already know is 1; now check `a → b`: `(1 − 0) mod 26 = 1`.\n\nEvery adjacent pair fits, so the whole string `"zab"` is added - 3 found so far.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              label: "gap from a to b",
              left: "(1 − 0)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "difference 1 → wraparound",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓" },
                { key: "zab", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 1: add "a"',
          body:
            'Move the start to index 1. `sub = "a"` is a single character, valid with no comparisons.\n\nThe set now holds 4 strings.',
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓" },
                { key: "zab", value: "✓" },
                { key: "a", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 1, j = 2: add "ab"',
          body:
            '`"ab"`: `(1 − 0) mod 26 = 1`, so it is a wraparound string as well. Added → 5 strings.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "(1 − 0)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "wraps → add",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓" },
                { key: "zab", value: "✓" },
                { key: "a", value: "✓" },
                { key: "ab", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 2: add "b"',
          body:
            'The last start gives the last substring `"b"` - again trivially valid.\n\nSix candidates, six distinct strings: `found` has 6 elements.',
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 2: "active" },
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓" },
                { key: "zab", value: "✓" },
                { key: "a", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "b", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len(found) = 6",
          body:
            'All six substrings of `"zab"` are wraparound strings and none repeats, so the answer is 6.\n\nThe set is what makes this correct: `"cac"` produces the character `"c"` twice, but `{c, a}` still counts 2.',
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "found (final)",
              entries: [
                { key: "z", value: "✓" },
                { key: "za", value: "✓" },
                { key: "zab", value: "✓" },
                { key: "a", value: "✓" },
                { key: "ab", value: "✓" },
                { key: "b", value: "✓" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: 'six distinct wraparound substrings of "zab"',
            },
          ],
        },
      ],
    },
    {
      id: "extend-runs",
      name: "Extend runs only",
      tagline: "Never re-check a substring from scratch: from each start, extend while the next character follows and record (last char, length).",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pairs = set()",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        if j > i and (p[j] - p[j-1]) % 26 != 1: break",
        "        pairs.add((p[j], j - i + 1))",
        "return len(pairs)",
      ],
      code: `def find_substring_in_wrapround_string(p):
    pairs = set()
    for i in range(len(p)):
        for j in range(i, len(p)):
            if j > i and (ord(p[j]) - ord(p[j - 1])) % 26 != 1:
                break
            pairs.add((p[j], j - i + 1))
    return len(pairs)`,
      steps: [
        {
          title: "A valid substring = (last char, length)",
          body:
            'Any substring of `base` is fixed by where it ends and its length: `("b", 2)` is `"ab"`, `("b", 3)` is `"zab"`. Store those pairs instead of full strings.\n\nStart a run at `i = 0`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "p", chars: true, values: ["z", "a", "b"] },
            { kind: "hash", label: "pairs", entries: [], emptyHint: "no pairs yet" },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: 'j = 0: add ("z", 1)',
          body:
            'First character alone. The length is `j − i + 1 = 0 − 0 + 1 = 1`, so the pair is `("z", 1)`.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "length", left: "0 − 0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "pairs", entries: [{ key: '("z", 1)', value: "✓", state: "new" }] },
          ],
        },
        {
          title: "z → a steps by 1 → extend",
          body:
            'For `j = 1` check the new character against the previous one: `(0 − 25) mod 26 = 1`, so the run continues.\n\nPair `("a", 2)`, i.e. `"za"`, is new.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              left: "(0 − 25)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "continues the run",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a → b steps by 1 → extend again",
          body:
            '`j = 2`: `(1 − 0) mod 26 = 1`. The run is now `"zab"`, pair `("b", 3)`.\n\nThree pairs after the first start.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "(1 − 0)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "continues the run",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓" },
                { key: '("b", 3)', value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 1: restart, ("a", 1)',
          body:
            'A new start resets the run. `j = 1` gives `("a", 1)` - `"a"` was seen before, but only with length 2, so this shorter pair is new too.\n\n4 pairs.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓" },
                { key: '("b", 3)', value: "✓" },
                { key: '("a", 1)', value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 1, j = 2: ("b", 2)',
          body:
            '`a → b` continues the run, so `("b", 2)` = `"ab"` is added.\n\n5 pairs now.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "(1 − 0)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "continues the run",
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓" },
                { key: '("b", 3)', value: "✓" },
                { key: '("a", 1)', value: "✓" },
                { key: '("b", 2)', value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'i = 2: ("b", 1) → 6 pairs',
          body:
            'Last start, last pair: `("b", 1)`. Six substrings mapped to six different pairs here - no collisions.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 2: "active" },
            },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓" },
                { key: '("b", 3)', value: "✓" },
                { key: '("a", 1)', value: "✓" },
                { key: '("b", 2)', value: "✓" },
                { key: '("b", 1)', value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            '`len(pairs) = 6` - the same answer as before, but with no string comparisons.\n\nOn `"cac"`: `(c, 1)`, then `c → a` breaks the run; `(a, 1)`, then `a → c` breaks; `(c, 1)` repeats. The set is `{(c, 1), (a, 1)}` → 2.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "pairs (final)",
              entries: [
                { key: '("z", 1)', value: "✓" },
                { key: '("a", 2)', value: "✓" },
                { key: '("b", 3)', value: "✓" },
                { key: '("a", 1)', value: "✓" },
                { key: '("b", 2)', value: "✓" },
                { key: '("b", 1)', value: "✓" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n²) time · O(n) distinct pairs",
            },
          ],
        },
      ],
    },
    {
      id: "end-length-array",
      name: "Longest run per character",
      tagline: "A valid substring is fixed by its last character and length - so keep only the longest run ending at each letter and sum.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "letters = [0] * 26",
        "result, length = 0, 0",
        "for i, ch in enumerate(p):",
        "    curr = ch - 'a'",
        "    if i > 0 and (p[i-1] - 'a' + 1) % 26 != curr:",
        "        length = 0",
        "    length += 1",
        "    if length > letters[curr]:",
        "        result += length - letters[curr]",
        "        letters[curr] = length",
        "return result",
      ],
      code: `def find_substring_in_wrapround_string(p):
    letters = [0] * 26
    result, length = 0, 0
    for i, ch in enumerate(p):
        curr = ord(ch) - ord("a")
        if i > 0 and (ord(p[i - 1]) - ord("a") + 1) % 26 != curr:
            length = 0
        length += 1
        if length > letters[curr]:
            result += length - letters[curr]
            letters[curr] = length
    return result`,
      steps: [
        {
          title: "26 counters, all zero",
          body:
            "`letters[c]` stores the length of the longest wraparound run ending at character `c`. Every valid substring ending at `c` is a prefix of such a run, so the longest one covers all shorter lengths.\n\n`result` counts distinct substrings seen so far; `length` is the current run length.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "p", chars: true, values: ["z", "a", "b"] },
            {
              kind: "hash",
              label: "letters (max run ending at each letter)",
              entries: [],
              emptyHint: "all 26 letters start at 0",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "0" },
                { name: "length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: run length 0 + 1 = 1",
          body:
            "For `ch = 'z'` there is no previous character, so the reset check `i > 0` is skipped.\n\nRun length: `0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "length", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "'z' = 25" },
                { name: "length", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "letters['z'] = 0 → add 1",
          body:
            "The run ending at `'z'` has length 1, and `letters[25]` is still 0. Every length beyond the stored maximum is a new substring, so add `1 − 0 = 1` and store 1.\n\n`result = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "new max for z → add 1",
            },
            { kind: "hash", label: "letters", entries: [{ key: "z", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "result", value: "1", state: "found" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: z → a wraps, length = 2",
          body:
            "Previous char `'z'` is 25: `(25 + 1) mod 26 = 0`, which equals `'a'`. No reset.\n\nRun length becomes `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "(25 + 1)",
              op: "mod",
              right: "26",
              result: "0",
              verdict: "match",
              verdictText: "= 'a' → no reset",
            },
            { kind: "calc", label: "length", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "2", state: "active" }] },
          ],
        },
        {
          title: "letters['a'] = 0 → add 2",
          body:
            "`2 > 0`, so add `2 − 0 = 2`. `letters['a']` becomes 2 - that is `\"a\"` and `\"za\"`, the two substrings ending at `'a'`.\n\n`result = 1 + 2 = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "new max for a → add 2",
            },
            {
              kind: "hash",
              label: "letters",
              entries: [
                { key: "z", value: "1" },
                { key: "a", value: "2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "found" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: a → b wraps, length = 3",
          body:
            "`(0 + 1) mod 26 = 1` equals `'b'` - still one continuous wraparound run.\n\n`length = 2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "(0 + 1)",
              op: "mod",
              right: "26",
              result: "1",
              verdict: "match",
              verdictText: "= 'b' → no reset",
            },
            { kind: "calc", label: "length", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "length", value: "3", state: "active" }] },
          ],
        },
        {
          title: "letters['b'] = 0 → add 3",
          body:
            'Add `3 − 0 = 3` for the substrings `"b"`, `"ab"`, `"zab"`.\n\n`result = 3 + 3 = 6`.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "p",
              chars: true,
              values: ["z", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "new max for b → add 3",
            },
            {
              kind: "hash",
              label: "letters",
              entries: [
                { key: "z", value: "1" },
                { key: "a", value: "2" },
                { key: "b", value: "3", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "6", state: "found" },
                { name: "length", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "Each character contributes only lengths longer than the best run already seen ending there - exactly the distinct wraparound substrings, counted once each.\n\nOn `\"cac\"`: `c` → 1, `a` → reset then 1, `c` again → reset but `letters['c']` is already 1, so nothing is added. Result 2.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "letters (final)",
              entries: [
                { key: "z", value: "1" },
                { key: "a", value: "2" },
                { key: "b", value: "3" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n) time · O(1) space - one pass over p",
            },
          ],
        },
      ],
    },
  ],
};
