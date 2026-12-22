import type { Lesson } from "../../lib/types";

export const lastSubstringInLexicographicalOrder: Lesson = {
  question: 1163,
  statement:
    "Given a string `s`, return the last substring of `s` in lexicographical order - the largest substring under ordinary dictionary comparison, where the first differing character decides and a shorter prefix is smaller (`\"ab\" < \"aba\"`).",
  example: {
    input: 's = "abab"',
    output: '"bab"',
    explanation: 'The 10 substrings include "abab", "ba" and "b"; the largest is "bab".',
  },
  tags: ["String", "Two Pointers", "Suffix Array"],
  approaches: [
    {
      id: "every-substring",
      name: "Every substring",
      tagline: "Generate all n(n+1)/2 substrings and keep the largest one seen.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        'best = ""',
        "for i in 0..n-1:",
        "    for j in i+1..n:",
        "        if s[i:j] > best:",
        "            best = s[i:j]",
        "return best",
      ],
      code: `def last_substring(s):
    best = ""
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            if s[i:j] > best:
                best = s[i:j]
    return best`,
      steps: [
        {
          title: 'i = 0: "a" becomes best',
          body:
            "Enumerate every substring `s[i:j]` and keep the largest in `best`. The first candidate is `\"a\"` - the empty string is smaller than any non-empty string, so it wins immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
              caption: "window = s[i:j] = s[0:1]",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"a"' },
                { name: "compare", value: '"a" > ""', state: "found" },
                { name: "best", value: '"a"' },
              ],
            },
          ],
        },
        {
          title: '"ab" beats "a"',
          body:
            "j = 2 → candidate `\"ab\"`. It shares the prefix `\"a\"` with the current best and then has an extra character. A prefix always loses to its extension, so `\"ab\" > \"a\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"ab"' },
                { name: "compare", value: 'shared prefix "a" → longer wins', state: "found" },
                { name: "best", value: '"ab"' },
              ],
            },
          ],
        },
        {
          title: "Longest at i = 0 wins",
          body:
            "`\"aba\" > \"ab\"` and `\"abab\" > \"aba\"` for the same reason - each candidate has the previous one as a prefix. After i = 0, best = `\"abab\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "best", value: '"abab"', state: "found" }] },
          ],
        },
        {
          title: 'i = 1: "b" beats "abab"',
          body:
            "Now i = 1, j = 2 → `\"b\"`. Compare the first characters: `'b' > 'a'`, so `\"b\"` wins no matter what follows.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: '"b"' },
                { name: "compare", value: "'b' > 'a' → first char decides", state: "found" },
                { name: "best", value: '"b"' },
              ],
            },
          ],
        },
        {
          title: 'i = 1: "bab" is the best yet',
          body:
            "Extend the window: `\"ba\" > \"b\"`, then `\"bab\" > \"ba\"` (prefix rule again). best = `\"bab\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "best", value: '"bab"', state: "found" }] },
          ],
        },
        {
          title: "i = 2 and i = 3 lose",
          body:
            "i = 2 gives `\"a\"` and `\"ab\"` - both start with 'a' < 'b'. i = 3 gives `\"b\"`, a prefix of `\"bab\"` → smaller. Nothing beats `\"bab\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: '"a" vs "bab"', value: "'a' < 'b' → loses" },
                { name: '"b" vs "bab"', value: "prefix → loses", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Return "bab"',
          body:
            "All 4·5/2 = 10 substrings were compared. The largest is `\"bab\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"bab"', sub: "O(n³) comparisons" }],
        },
      ],
    },
    {
      id: "suffix-array",
      name: "Suffix array",
      tagline: "Only suffixes can win - sort them and take the last one.",
      time: "O(n² log n)",
      space: "O(n²)",
      pseudocode: ["suffixes = [s[i:] for every start i]", "sort suffixes lexicographically", "return the last suffix"],
      code: `def last_substring(s):
    suffixes = [s[i:] for i in range(len(s))]
    suffixes.sort()
    return suffixes[-1]`,
      steps: [
        {
          title: "Only suffixes can win",
          body:
            "Every substring is `s[i:j]` - a prefix of the suffix `s[i:]`. And a prefix never beats its extension (`\"ab\" < \"abab\"`). So the largest substring is always the largest **suffix**.\n\nThat shrinks n(n+1)/2 candidates to just n.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
              caption: "the suffix starting at 0 - every substring starting at 0 is its prefix",
            },
            { kind: "vars", items: [{ name: '"aba" vs "abab"', value: 'prefix → "abab" wins', state: "found" }] },
          ],
        },
        {
          title: "The four suffixes",
          body:
            "For `\"abab\"` the suffixes are `\"abab\"`, `\"bab\"`, `\"ab\"`, `\"b\"`. They overlap heavily - copying them literally costs O(n²) memory.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "suffixes by start index",
              entries: [
                { key: "0", value: '"abab"' },
                { key: "1", value: '"bab"' },
                { key: "2", value: '"ab"' },
                { key: "3", value: '"b"' },
              ],
            },
          ],
        },
        {
          title: 'Compare "abab" vs "bab"',
          body:
            "Sorting compares strings character by character. The first characters already differ: `s[0] = 'a'` versus `s[1] = 'b'`, and `'a' < 'b'`.\n\nThe decision is made by one character: `\"bab\"` is larger.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "abab", index: 0 },
                { name: "bab", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "'a'" },
                { name: "s[1]", value: "'b'" },
                { name: "verdict", value: '"bab" > "abab"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Compare "bab" vs "b"',
          body:
            "`\"bab\"` and `\"b\"` share the prefix `\"b\"`. Then `\"b\"` ends while `\"bab\"` continues - the longer string wins.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "bab", index: 1 },
                { name: "b", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "shared prefix", value: '"b"' },
                { name: "verdict", value: '"bab" > "b" (longer)', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Compare "abab" vs "ab"',
          body:
            "Same prefix story: `\"ab\"` is a prefix of `\"abab\"`, so `\"abab\"` is larger.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "abab", index: 0 },
                { name: "ab", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "shared prefix", value: '"ab"' },
                { name: "verdict", value: '"abab" > "ab"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Sorted → last is "bab"',
          body:
            "The full order is `\"ab\" < \"abab\" < \"b\" < \"bab\"`. The last suffix starts at index 1, so return `s[1:] = \"bab\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "sorted suffixes",
              entries: [
                { key: '"ab"', value: "start 2" },
                { key: '"abab"', value: "start 0" },
                { key: '"b"', value: "start 3" },
                { key: '"bab"', value: "start 1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"bab"', sub: "s[1:]" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Keep the best start and one challenger, and skip whole blocks the moment they differ.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "left, right, matched = 0, 1, 0",
        "while right + matched < n:",
        "    if s[left+matched] == s[right+matched]:",
        "        matched += 1; continue",
        "    if s[left+matched] > s[right+matched]:",
        "        right += matched + 1",
        "    else:",
        "        left = max(right, left + matched + 1)",
        "        right = left + 1",
        "    matched = 0",
        "return s[left:]",
      ],
      code: `def last_substring(s):
    left, right, l = 0, 1, 0
    while right + l < len(s):
        if s[left + l] == s[right + l]:
            l += 1
            continue
        if s[left + l] > s[right + l]:
            right += l + 1
        else:
            left = max(right, left + l + 1)
            right = left + 1
        l = 0
    return s[left:]`,
      steps: [
        {
          title: "Two candidates: left = 0, right = 1",
          body:
            "The O(n) trick keeps only two candidate starts: `left` (current best) and `right` (challenger), plus `l` - how many characters they have matched so far.\n\nAt the start we compare the suffixes `\"abab\"` and `\"bab\"`, beginning at offset l = 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
                { name: "l", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 'a' vs 'b' at offset 0",
          body:
            "`s[left+l] = s[0] = 'a'` and `s[right+l] = s[1] = 'b'`. They differ, so the shared prefix ends here.\n\n`'b' > 'a'`: the challenger is bigger.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left+l", index: 0 },
                { name: "right+l", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left+l]", value: "'a'" },
                { name: "s[right+l]", value: "'b'" },
                { name: "verdict", value: "challenger wins", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Challenger wins → jump left",
          body:
            "The left candidate can no longer be the answer, and neither can any start inside the matched block - each is a shifted copy that the challenger's block beats. So `left = max(right, left + l + 1) = max(1, 1) = 1`, then `right = 2` and `l` resets.\n\nWe are now comparing the suffixes `\"bab\"` and `\"ab\"`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "max(1, 0+1)", value: "1", state: "active" },
                { name: "left", value: "1" },
                { name: "right", value: "2" },
                { name: "l", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 'b' vs 'a' at offset 0",
          body:
            "`s[1] = 'b'` versus `s[2] = 'a'`. Different again - and this time `'b'` is the bigger character, so `left` keeps the lead.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "left+l", index: 1 },
                { name: "right+l", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left+l]", value: "'b'" },
                { name: "s[right+l]", value: "'a'" },
                { name: "verdict", value: "left wins", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Left wins → move right past the block",
          body:
            "Since `s[left+l] > s[right+l]`, the challenger and the next `l` starts after it are all beaten by the corresponding shifts of `left`.\n\n`right += l + 1` → `2 + 1 = 3`. Now compare `\"bab\"` with `\"b\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 0: "out", 1: "active", 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 + 1", value: "3", state: "active" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compare 'b' vs 'b' → match",
          body:
            "`s[1] = 'b'` equals `s[3] = 'b'`, so the two suffixes share one more character: `l = 1`.\n\nThat means `\"bab\"` and `\"b\"` agree on their first character.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "left+l", index: 1 },
                { name: "right+l", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "match", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "l", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right + l = 4 → stop",
          body:
            "The loop condition is `right + l < n`: `3 + 1 = 4` is not < 4, so we stop. The challenger ran out of characters - `\"b\"` is a prefix of `\"bab\"` - so `left = 1` is still the best start.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a", "b"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right+l", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right + l", value: "4" },
                { name: "n", value: "4" },
                { name: "loop", value: "stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Return s[1:] = "bab"',
          body:
            "The best start is `left = 1`, so the last substring is `s[1:] = \"bab\"`. Each step moves `right` or `left` forward, so the whole scan is O(n).",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"bab"', sub: "O(n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
