import type { Lesson } from "../../lib/types";

export const uniqueLength3PalindromicSubsequences: Lesson = {
  question: 1930,
  statement:
    "Given a string `s`, return the number of unique palindromes of length three that are a subsequence of `s`. A subsequence keeps the original order but may skip characters. Even if the same palindrome can be formed in several ways, it is counted once.",
  example: {
    input: 's = "aabca"',
    output: "3",
    explanation: "The three palindromes are `aaa` (indices 0,1,4), `aba` (0,2,4) and `aca` (0,3,4).",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "brute-force-triples",
      name: "Brute force triples",
      tagline: "Try every i < j < k and keep the palindromes in a set.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "found = set()",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(j + 1, n):",
        "            if s[i] == s[k]:",
        "                found.add(s[i] + s[j] + s[k])",
        "return len(found)",
      ],
      code: `def count_palindromic_subseq(s):
    n = len(s)
    found = set()
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if s[i] == s[k]:
                    found.add(s[i] + s[j] + s[k])
    return len(found)`,
      steps: [
        {
          title: "Every triple i < j < k",
          body:
            "A length-3 subsequence is just three positions in increasing order. Three nested loops visit every triple exactly once.\n\nWe start at `(0, 1, 2)` with an empty `found` set.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "no palindrome yet" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Ends differ: a vs b",
          body:
            "A triple is a palindrome exactly when the outer characters match - the middle can be anything. Here `s[0] = 'a'` but `s[2] = 'b'`, so this triple is rejected.\n\nThe loops simply move on to the next triple.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "a" },
                { name: "s[k]", value: "b" },
                { name: "ends equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "First hit: aaa from (0, 1, 4)",
          body:
            "Several triples with mismatched ends are skipped until `k = 4`: now `s[0] = 'a'` and `s[4] = 'a'` match.\n\nThe triple is `'a' + 'a' + 'a' = 'aaa'`, so we add it to the set. The set is what makes equal palindromes count only once.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "active", 1: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
            },
            { kind: "hash", label: "found", entries: [{ key: "aaa", value: "added", state: "new" }] },
          ],
        },
        {
          title: "(0, 2, 4) → aba",
          body:
            "Same outer pair, different middle: `s[0] + s[2] + s[4] = 'a' + 'b' + 'a' = 'aba'`. One more row in the set.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "active", 2: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "kept", state: "muted" },
                { key: "aba", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0, 3, 4) → aca",
          body:
            "With `j = 3`: `'a' + 'c' + 'a' = 'aca'`. Three distinct palindromes now share the same outer pair of `a`s - only the middle character differs.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "kept", state: "muted" },
                { key: "aba", value: "kept", state: "muted" },
                { key: "aca", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1, 2, 4) → aba again",
          body:
            "Now `i = 1` and `k = 4` also hold `a`s, giving `'a' + 'b' + 'a' = 'aba'` a second time.\n\nThe set already contains it, so nothing changes - this is exactly why we store strings instead of counting triples.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 1: "compare", 2: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "kept", state: "muted" },
                { key: "aba", value: "duplicate - ignored", state: "found" },
                { key: "aca", value: "kept", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return len(found) = 3",
          body:
            "After all triples are tried the set holds `aaa`, `aba`, `aca`. Its size is the answer: 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "1", state: "found" },
                { key: "aba", value: "1", state: "found" },
                { key: "aca", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "three unique palindromes" },
          ],
        },
      ],
    },
    {
      id: "first-last",
      name: "First and last occurrences",
      tagline: "A palindrome a?a is fixed by its outer letter: count the distinct middles between its first and last index.",
      time: "O(26n) = O(n)",
      space: "O(1)",
      pseudocode: [
        "first, last = {}, {}",
        "for i, ch in enumerate(s):",
        "    first.setdefault(ch, i)",
        "    last[ch] = i",
        "total = 0",
        "for ch in first:",
        "    total += len(set(s[first[ch]+1:last[ch]]))",
        "return total",
      ],
      code: `def count_palindromic_subseq(s):
    first, last = {}, {}
    for i, ch in enumerate(s):
        first.setdefault(ch, i)
        last[ch] = i
    total = 0
    for ch in first:
        total += len(set(s[first[ch] + 1:last[ch]]))
    return total`,
      steps: [
        {
          title: "i = 0: a is new",
          body:
            "One scan records where each letter starts and ends. For a new letter, `first['a'] = 0`; `last['a'] = 0` too, since this is also the latest sighting so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "first", entries: [{ key: "a", value: "0", state: "new" }] },
            { kind: "hash", label: "last", entries: [{ key: "a", value: "0", state: "new" }] },
          ],
        },
        {
          title: "i = 1: b is new",
          body:
            "First time we see `b`, so both maps get an entry: `first['b'] = 1` and `last['b'] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: b again → only last moves",
          body:
            "`setdefault` does nothing because `b` is already in `first`. But `last['b']` is overwritten: it becomes 2.\n\nThat asymmetry is the whole trick - `first` keeps the earliest index, `last` ends at the latest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3: c is new",
          body:
            "`c` appears once so far: `first['c'] = 3`, `last['c'] = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "3", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "2" },
                { key: "c", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: a closes at 4",
          body:
            "`a` is seen again, so `last['a'] = 4` while `first['a']` stays 0. Now `a` spans the whole interesting part of the string, `s[0..4]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "b", value: "1" },
                { key: "c", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "4", state: "active" },
                { key: "b", value: "2" },
                { key: "c", value: "3" },
              ],
            },
          ],
        },
        {
          title: "For a: 3 distinct middles",
          body:
            "Every palindrome with outer `a` is `a + middle + a`, where the middle sits strictly between the two `a`s: `s[1:4] = 'abc'`.\n\nThe distinct characters are `a`, `b`, `c`, so `a` contributes 3: `aaa`, `aba`, `aca`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "found" },
              pointers: [
                { name: "first[a] + 1", index: 1 },
                { name: "last[a]", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              caption: "the slice s[1:4]",
            },
            {
              kind: "hash",
              label: "set(s[1:4])",
              entries: [
                { key: "a", value: "→ aaa", state: "found" },
                { key: "b", value: "→ aba", state: "found" },
                { key: "c", value: "→ aca", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "a contributes", value: "3", state: "found" }] },
          ],
        },
        {
          title: "For b and c: empty slices",
          body:
            "`b`: first is 1, last is 2, so `s[2:2]` is empty. `c`: first = last = 3, so `s[4:3]` is empty too.\n\nA letter that appears only once (or twice in a row) can never be the outer letter of a palindrome - there is no middle between its ends.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "b first", index: 1 },
                { name: "b last", index: 2, tone: "mint" },
                { name: "c", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[2:2]", value: "empty" },
                { name: "s[4:3]", value: "empty" },
                { name: "b + c contribute", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Total = 3 + 0 + 0 = 3",
          body:
            "Sum the contributions of every outer letter: `a` gives 3, `b` and `c` give nothing. Each palindrome is counted exactly once because it is tied to one outer letter and one distinct middle.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              label: "total",
              items: [
                { name: "a", value: "3", state: "found" },
                { name: "b", value: "0" },
                { name: "c", value: "0" },
                { name: "total", value: "3", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(26n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "enumerate-middles",
      name: "Enumerate the middle",
      tagline: "For each middle position, a letter wraps it exactly when it starts before and ends after it.",
      time: "O(26n) = O(n)",
      space: "O(1)",
      pseudocode: [
        "first, last = {}, {}",
        "for i, ch in enumerate(s):",
        "    first.setdefault(ch, i)",
        "    last[ch] = i",
        "found = set()",
        "for j in range(1, len(s) - 1):",
        "    for ch in first:",
        "        if first[ch] < j < last[ch]:",
        "            found.add(ch + s[j] + ch)",
        "return len(found)",
      ],
      code: `def count_palindromic_subseq(s):
    first, last = {}, {}
    for i, ch in enumerate(s):
        first.setdefault(ch, i)
        last[ch] = i
    found = set()
    for j in range(1, len(s) - 1):
        for ch in first:
            if first[ch] < j < last[ch]:
                found.add(ch + s[j] + ch)
    return len(found)`,
      steps: [
        {
          title: "Only inner positions can be middles",
          body:
            "Flip the construction around: a palindrome is `outer + middle + outer`, so commit to the **middle** position first.\n\n`j` needs a character on both sides, so it runs from 1 to `n - 2` - here just 1, 2, 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "j range", value: "1..3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "First and last occurrences",
          body:
            "One scan with `setdefault` and an overwrite gives the span of every letter: `first` keeps the earliest index, `last` the latest.\n\nThese two maps are all the memory we need - at most 26 letters each.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "4" },
                { key: "b", value: "2" },
                { key: "c", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
            },
          ],
        },
        {
          title: "j = 1, middle a: a wraps",
          body:
            "Test each letter `ch` with `first[ch] < j < last[ch]`.\n\nFor `a`: `0 < 1 < 4` is true, so `a + s[1] + a = aaa`. For `b`, first is 1 and `1 < 1` fails; for `c`, first is 3 and `3 < 1` fails.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "hash",
              label: "wrap test",
              entries: [
                { key: "a", value: "0 < 1 < 4 → yes", state: "found" },
                { key: "b", value: "first 1, not < 1", state: "muted" },
                { key: "c", value: "first 3, not < 1", state: "muted" },
              ],
            },
            { kind: "hash", label: "found", entries: [{ key: "aaa", value: "added", state: "new" }] },
          ],
        },
        {
          title: "j = 2, middle b: a wraps → aba",
          body:
            "Now the middle is `b`. `a` still satisfies `0 < 2 < 4`, giving `aba`. `b` fails because `2 < last[b] = 2` is false, and `c` has not started yet (`first = 3`).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "hash",
              label: "wrap test",
              entries: [
                { key: "a", value: "0 < 2 < 4 → yes", state: "found" },
                { key: "b", value: "last 2, not > 2", state: "muted" },
                { key: "c", value: "first 3, not < 2", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "kept", state: "muted" },
                { key: "aba", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 3, middle c: a wraps → aca",
          body:
            "Last middle: `c`. Only `a` passes (`0 < 3 < 4`), giving `aca`. `b` ended at 2 and `c` itself ends at 3, so neither can wrap.\n\nEvery palindrome is determined by its outer and middle letters, so the set never double counts.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "a"],
              states: { 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "hash",
              label: "wrap test",
              entries: [
                { key: "a", value: "0 < 3 < 4 → yes", state: "found" },
                { key: "b", value: "last 2, not > 3", state: "muted" },
                { key: "c", value: "last 3, not > 3", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "kept", state: "muted" },
                { key: "aba", value: "kept", state: "muted" },
                { key: "aca", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len(found) = 3",
          body:
            "Each middle position costs at most 26 comparisons, so the whole scan is O(26n) = O(n) - and no long slices are ever built. The set holds 3 palindromes, so the answer is 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "aaa", value: "1", state: "found" },
                { key: "aba", value: "1", state: "found" },
                { key: "aca", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "one pass over middles · O(1) space" },
          ],
        },
      ],
    },
  ],
};
