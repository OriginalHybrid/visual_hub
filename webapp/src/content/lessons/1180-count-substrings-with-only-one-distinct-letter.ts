import type { Lesson } from "../../lib/types";

export const countSubstringsWithOneDistinctLetter: Lesson = {
  question: 1180,
  statement:
    "Given a string `s`, return how many of its substrings contain only one distinct letter. A substring is any contiguous piece of `s`, and a single character always qualifies.",
  example: {
    input: 's = "aaaba"',
    output: "8",
    explanation: 'The runs are "aaa", "b" and "a": 3·4/2 + 1 + 1 = 6 + 1 + 1 = 8.',
  },
  tags: ["String", "Counting"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "Enumerate all substrings and keep the ones whose set of letters has size 1.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        if len(set(s[i..j])) == 1:",
        "            total += 1",
        "return total",
      ],
      code: `def count_letters(s):
    total = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            if len(set(s[i:j + 1])) == 1:
                total += 1
    return total`,
      steps: [
        {
          title: "Every substring, one by one",
          body:
            "A substring is a window `s[i..j]`. The most literal plan: fix `i`, sweep `j`, and for each window build the set of its letters.\n\nA window counts only when that set has exactly one element. Nothing checked yet: `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: {a} → count",
          body:
            'The first window is `s[0..0] = "a"`. Its set is `{a}` - one letter - so the condition on line 4 is true and line 5 runs: `total = 1`.\n\nThe set is always built first; the count happens only after its size is known.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: 'set("a")', entries: [{ key: "a", value: "1 letter" }] },
            {
              kind: "vars",
              items: [
                { name: "len(set)", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'j = 1: "aa" → total 2',
          body:
            'Extend the window: `s[0..1] = "aa"`. The set is still `{a}` - size 1 - so it counts too: `total = 2`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: 'set("aa")', entries: [{ key: "a", value: "1 letter" }] },
            {
              kind: "vars",
              items: [
                { name: "len(set)", value: "1" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'j = 2: "aaa" → total 3',
          body:
            '`s[0..2] = "aaa"` - one distinct letter again: `total = 3`. Every window starting at 0 that survives has now been counted.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: 'set("aaa")', entries: [{ key: "a", value: "1 letter" }] },
            {
              kind: "vars",
              items: [
                { name: "len(set)", value: "1" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'j = 3: "aaab" → reject',
          body:
            "The window now contains `s[3] = 'b'`, so its set is `{a, b}` - size 2. The condition fails and `total` stays 3.\n\nEvery longer window from `i = 0` keeps that `b`, so none of them can pass either - yet this loop keeps checking them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: 'set("aaab")',
              entries: [
                { key: "a", value: "seen" },
                { key: "b", value: "2nd letter", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(set)", value: "2", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 1: +2 → total 5",
          body:
            'Restart with `i = 1`: `j = 1` gives `"a"` and `j = 2` gives `"aa"` (+2), then `j = 3` contains the `b` and is rejected.\n\n`total` moves from 3 to 5.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "hash", label: 'set("aa")', entries: [{ key: "a", value: "1 letter" }] },
            {
              kind: "vars",
              items: [
                { name: "len(set)", value: "1" },
                { name: "total", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: +1 → total 6",
          body:
            'From 2 only `"a"` qualifies; `"ab"` and `"aba"` both contain the `b`. `total = 6`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: 'counted "a"', value: "+1" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: +1 → total 7",
          body: 'From 3, `"b"` qualifies and `"ba"` does not. `total = 7`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: 'counted "b"', value: "+1" },
                { name: "total", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: return 8",
          body:
            'The last window is the single `"a"` at index 4: +1 → `total = 8`. Both loops are exhausted, so return 8.\n\nMost of that work was wasted - many windows repeated a check an earlier window had already failed.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "answer", label: "return", value: "8", sub: "6 + 1 + 1 from the runs aaa, b, a" },
          ],
        },
      ],
    },
    {
      id: "extend-while-equal",
      name: "Extend while the letter matches",
      tagline: "From each start, walk right only while the letter stays the same - no set needed.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        if s[j] != s[i]: break",
        "        total += 1",
        "return total",
      ],
      code: `def count_letters(s):
    total = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            if s[j] != s[i]:
                break
            total += 1
    return total`,
      steps: [
        {
          title: "Compare, don't rebuild",
          body:
            "The set in approach 1 only answered one question: are all letters in the window equal? Since the window grows one character at a time, we can simply compare each new character with the window's first letter.\n\n`i = 0`, `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: 'i = 0: "a", "aa", "aaa" → 3',
          body:
            "For `j = 0, 1, 2` the character `s[j]` equals `s[0] = 'a'`, so the loop never breaks and each one counts: `total = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "s[j]", value: "'a'" },
                { name: "same?", value: "yes" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 3: 'b' ≠ 'a' → break",
          body:
            "The next character is `s[3] = 'b'`, compared with `s[0] = 'a'` - different, so the inner loop breaks immediately. No longer window from 0 can be single-letter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "s[j]", value: "'b'" },
                { name: "same?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: +2 → total 5",
          body:
            "Move the start to 1: `s[1]` and `s[2]` both equal `'a'` (+2), then `s[3] = 'b'` stops the walk. `total = 5`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "vars", items: [{ name: "total", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 2: +1 → total 6",
          body: 'From 2: `"a"` counts, `"ab"` breaks on the `b`. `total = 6`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 'b' → total 7",
          body: 'From 3: `"b"` counts, `"ba"` breaks on the `a`. `total = 7`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "vars", items: [{ name: "total", value: "7", state: "found" }] },
          ],
        },
        {
          title: "i = 4: return 8",
          body:
            'The final start has nothing to its right, so `"a"` counts once: `total = 8`. Return it.\n\nWorst case - a string like `"aaaa"` - every start walks the rest of the string: O(n²).',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 4 },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "run-lengths",
      name: "Run lengths + triangular numbers",
      tagline: "A run of L equal letters hides L(L+1)/2 substrings - scan the runs and add them up.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, run = 0, 1",
        "for i in 1..n-1:",
        "    if s[i] == s[i-1]:",
        "        run += 1",
        "    else:",
        "        total += run * (run + 1) // 2",
        "        run = 1",
        "return total + run * (run + 1) // 2",
      ],
      code: `def count_letters(s):
    total = 0
    run = 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            run += 1
        else:
            total += run * (run + 1) // 2
            run = 1
    return total + run * (run + 1) // 2`,
      steps: [
        {
          title: "A run of L hides L(L+1)/2",
          body:
            "Any substring with one letter lives entirely inside a maximal run of that letter. A run of length L has L windows of length 1, L-1 of length 2, ... and 1 of length L - that is `L(L+1)/2`.\n\nSo: measure each run, add its triangle number. `run = 1` already covers the first letter.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'a' == 'a' → run 2",
          body: "Compare `s[1] = 'a'` with `s[0] = 'a'`: equal, so the run continues: `run = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "s[i-1]", value: "'a'" },
                { name: "equal?", value: "yes" },
                { name: "run", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: again → run 3",
          body: "`s[2] = 'a'` equals `s[1]`: `run = 3`. The window `\"aaa\"` is the longest run so far.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "s[i-1]", value: "'a'" },
                { name: "equal?", value: "yes" },
                { name: "run", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'b' ≠ 'a' → run ends",
          body:
            "`s[3] = 'b'` differs from `s[2] = 'a'`. The run of `a` is over and the `else` branch will flush it.\n\nComparison first, decision second.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'b'" },
                { name: "s[i-1]", value: "'a'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Flush run 3: 6 substrings",
          body:
            "`3·(3+1)/2 = 6`: the run `\"aaa\"` hides 3 + 2 + 1 = 6 valid substrings. Add them - `total = 6` - and reset `run = 1` for the `b`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why the triangle number works",
            text: "Length 1: 3 windows, length 2: 2 windows, length 3: 1 window. 3 + 2 + 1 = 6 = 3·4/2.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              label: "run · (run + 1) // 2",
              left: "3 × (3 + 1)",
              op: "÷",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "6 substrings in this run",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6", state: "found" },
                { name: "run", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 'a' ≠ 'b' → run ends",
          body: "`s[4] = 'a'` differs from `s[3] = 'b'`, so the single-letter run of `b` is flushed next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'a'" },
                { name: "s[i-1]", value: "'b'" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Flush run 1: total 7",
          body: "`1·(1+1)/2 = 1` → `total = 7`, and `run = 1` again - now for the final `a`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "run · (run + 1) // 2",
              left: "1 × (1 + 1)",
              op: "÷",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7", state: "found" },
                { name: "run", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add the pending run → 8",
          body:
            "The loop ends while the last run (`\"a\"`, length 1) is still open, so the return line adds it too: `7 + 1·(1+1)/2 = 7 + 1 = 8`.\n\nOne pass, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "total + run · (run + 1) // 2",
              left: "7",
              op: "+",
              right: "1",
              result: "8",
              verdict: "match",
              verdictText: "return 8",
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
