import type { Lesson } from "../../lib/types";

export const checkIfStringIsAPrefixOfArray: Lesson = {
  question: 1961,
  statement:
    "Given a string `s` and an array of strings `words`, return `true` if `s` is a prefix string of `words` - that is, if `s` equals the concatenation of the first `k` words for some `k ≥ 1`. Return `false` otherwise.",
  example: {
    input: 's = "iloveleetcode", words = ["i","love","leetcode","apples"]',
    output: "true",
    explanation: '"i" + "love" + "leetcode" = "iloveleetcode" - the first three words spell s exactly.',
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "char-by-char",
      name: "Char-by-char walk",
      tagline: "Match s one character at a time against the current word, and require a word boundary at the end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = j = 0                # word index, index inside words[i]",
        "for ch in s:",
        "    if i == len(words) or words[i][j] != ch:",
        "        return False",
        "    j += 1",
        "    if j == len(words[i]):",
        "        i += 1",
        "        j = 0",
        "return j == 0            # s must end at a word boundary",
      ],
      code: `def is_prefix_string(s, words):
    i = j = 0
    for ch in s:
        if i == len(words) or words[i][j] != ch:
            return False
        j += 1
        if j == len(words[i]):
            i += 1
            j = 0
    return j == 0`,
      steps: [
        {
          title: "Compare s[0] with words[0][0]",
          body:
            "Two cursors: `i` is the current word, `j` the position inside it. Start at `i = j = 0` and read `s[0] = 'i'`.\n\n`words[0][0]` is also `'i'` - a match - so we may advance.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "'i'",
              op: "==",
              right: "'i'",
              result: "True",
              verdict: "match",
              verdictText: "character matches",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "Word 0 finished → i = 1, j = 0",
          body:
            "`j` became 1, which is `len('i')`, so the whole word has been consumed. Move to the next word and reset `j`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found" },
              pointers: [{ name: "next", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "new" }, { name: "j", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Walk 'love' one character at a time",
          body:
            "The next four characters of `s` must equal `'love'` in order. `s[1] = 'l'` matches `words[1][0]`, so `j` advances to 1.\n\nIf any character disagreed, line 5 would return `False` immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "'l'",
              op: "==",
              right: "'l'",
              result: "True",
              verdict: "match",
              verdictText: "character matches",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "j", value: "1", state: "new" }] },
          ],
        },
        {
          title: "After 'e', word 1 is done",
          body:
            "`j` reaches 4 = `len('love')`, so again `i += 1`, `j = 0`. Both words so far matched exactly.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "new" }, { name: "j", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Consume 'leetcode' to the end of s",
          body:
            "Eight characters remain in `s` and eight in `'leetcode'` - they match one by one, and after the final `'e'`, `j = 8 = len('leetcode')`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found" },
              window: { from: 5, to: 12 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "s ends on a boundary → True",
          body:
            "`s` is exhausted and `j == 0`: the last word ended exactly where `s` ended. Return `True`.\n\nThe final check matters - for `s = 'ilovel'` the loop would end with `j = 1` in the middle of `'leetcode'`, and the answer would be `False`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: "s ended exactly at a word boundary" },
          ],
        },
      ],
    },
    {
      id: "join-and-compare",
      name: "Grow the concatenation",
      tagline: "Append words one by one and compare the joined text with s after every append.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "joined = \"\"",
        "for w in words:",
        "    joined += w",
        "    if joined == s:",
        "        return True",
        "    if len(joined) >= len(s):",
        "        return False",
        "return False",
      ],
      code: `def is_prefix_string(s, words):
    joined = ""
    for w in words:
        joined += w
        if joined == s:
            return True
        if len(joined) >= len(s):
            return False
    return False`,
      steps: [
        {
          title: "Append 'i': joined = 'i'",
          body:
            "The naive idea: concatenate words and compare with `s`. After the first word, `joined = 'i'` - not equal to `s`, and shorter (1 < 13), so keep going.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 0 }],
            },
            { kind: "vars", items: [{ name: "joined", value: "'i'" }, { name: "len(joined)", value: "1" }, { name: "len(s)", value: "13" }] },
          ],
        },
        {
          title: "Append 'love': joined = 'ilove'",
          body:
            "`joined` becomes `'ilove'`. Still not equal and still shorter than `s` (5 < 13).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              window: { from: 0, to: 4 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 1 }],
            },
            { kind: "vars", items: [{ name: "joined", value: "'ilove'" }, { name: "len(joined)", value: "5" }, { name: "len(s)", value: "13" }] },
          ],
        },
        {
          title: "Append 'leetcode': joined == s",
          body:
            "After `'leetcode'`, `joined` is exactly `s` - 13 characters, equal - so return `True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found" },
              window: { from: 0, to: 12 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 2 }],
            },
            {
              kind: "calc",
              left: "13",
              op: "==",
              right: "13",
              result: "True",
              verdict: "match",
              verdictText: "len(joined) == len(s) and equal",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The answer is `True` - `s` is the concatenation of the first three words.\n\nThe length guard is what keeps this honest: for `s = 'ilovel'`, `joined` would overshoot to `'iloveleetcode'` (14 ≥ 6) without ever being equal, and the function returns `False`. A plain `''.join(words).startswith(s)` would wrongly accept that mid-word cut.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "startswith is too loose",
            text: "s must be made of whole words, so compare complete concatenations - never a raw prefix of the joined text.",
          },
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "'i' + 'love' + 'leetcode'" },
          ],
        },
      ],
    },
    {
      id: "startswith-slice",
      name: "startswith with an offset",
      tagline: "Keep a cursor in s and let each word claim the next slice with startswith(w, i).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "for w in words:",
        "    if not s.startswith(w, i):",
        "        return False",
        "    i += len(w)",
        "    if i == len(s):",
        "        return True",
        "return False",
      ],
      code: `def is_prefix_string(s, words):
    i = 0
    for w in words:
        if not s.startswith(w, i):
            return False
        i += len(w)
        if i == len(s):
            return True
    return False`,
      steps: [
        {
          title: "i = 0: s starts with 'i'",
          body:
            "`i` is the position in `s` where the next word must begin. `s.startswith('i', 0)` is `True`, so the first word claims `s[0:1]` and `i` becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 0 }],
            },
            {
              kind: "calc",
              left: "'i'",
              op: "==",
              right: "s[0:1]",
              result: "True",
              verdict: "match",
              verdictText: "startswith",
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1: s starts with 'love'",
          body:
            "The next word must match at position 1: `s[1:5]` is `'love'`, so yes. `i` advances by 4 to 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 1 }],
            },
            {
              kind: "calc",
              left: "'love'",
              op: "==",
              right: "s[1:5]",
              result: "True",
              verdict: "match",
              verdictText: "startswith",
            },
            { kind: "vars", items: [{ name: "i", value: "5", state: "new" }] },
          ],
        },
        {
          title: "i = 5: s starts with 'leetcode'",
          body:
            "`s[5:13]` is `'leetcode'`, so the last word claims the rest of the string and `i` becomes 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found" },
              window: { from: 5, to: 12 },
            },
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "apples"],
              pointers: [{ name: "w", index: 2 }],
            },
            {
              kind: "calc",
              left: "'leetcode'",
              op: "==",
              right: "s[5:13]",
              result: "True",
              verdict: "match",
              verdictText: "startswith",
            },
            { kind: "vars", items: [{ name: "i", value: "13", state: "new" }] },
          ],
        },
        {
          title: "i == len(s) exactly → True",
          body:
            "`i` is now 13 = `len(s)`, meaning a word ended exactly at the end of `s`. Return `True`.\n\nIf `i` stopped short after all words were used, the final `return False` would fire instead.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "==",
              right: "13",
              result: "True",
              verdict: "match",
              verdictText: "boundary reached",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
        {
          title: "A wrong first word → False",
          body:
            "With `words = ['apples', 'i', 'love', 'leetcode']`, the very first check is `s.startswith('apples', 0)` - but `s[0:6]` is `'ilovel'`, not `'apples'` - so it fails and returns `False`.\n\nThis is the official second example: the words must appear in order, starting from index 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["i", "l", "o", "v", "e", "l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "compare" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "array",
              label: "words",
              values: ["apples", "i", "love", "leetcode"],
              pointers: [{ name: "w", index: 0 }],
            },
            {
              kind: "calc",
              left: "'apples'",
              op: "==",
              right: "s[0:6]",
              result: "False",
              verdictText: "'ilovel' ≠ 'apples'",
            },
          ],
        },
      ],
    },
  ],
};
