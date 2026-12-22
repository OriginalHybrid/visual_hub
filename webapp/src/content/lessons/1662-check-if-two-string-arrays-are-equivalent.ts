import type { Lesson } from "../../lib/types";

export const checkIfTwoStringArraysAreEquivalent: Lesson = {
  question: 1662,
  statement:
    "Given two string arrays `word1` and `word2`, return `true` if the two arrays represent the same string. An array represents the string formed by concatenating its elements in order.",
  example: {
    input: 'word1 = ["ab", "c"], word2 = ["a", "bc"]',
    output: "true",
    explanation: 'Both arrays represent "abc".',
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "join-and-compare",
      name: "Join and compare",
      tagline: "Glue each array into one string, then compare the two strings.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        's1 = "".join(word1)',
        's2 = "".join(word2)',
        "return s1 == s2",
      ],
      code: `def array_strings_are_equal(word1, word2):
    s1 = "".join(word1)
    s2 = "".join(word2)
    return s1 == s2`,
      steps: [
        {
          title: "Join word1: ab + c",
          body:
            '`"".join(word1)` walks the pieces in order and glues them: `"ab"` then `"c"` becomes `"abc"`.\n\nThe pieces are highlighted on the left; the characters they produce appear on the right. Nothing has been compared yet - we are only building `s1`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "word1", values: ["ab", "c"], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "s1",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "s1", value: '"abc"', state: "new" }] },
          ],
        },
        {
          title: "Join word2: a + bc",
          body:
            'The same gluing for `word2`: `"a"` then `"bc"` also produces `"abc"`.\n\nBoth sides now stand for the same three characters - but that still has to be checked.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "word2", values: ["a", "bc"], states: { 0: "active", 1: "active" } },
            {
              kind: "array",
              label: "s2",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "s2", value: '"abc"', state: "new" }] },
          ],
        },
        {
          title: "Same length: 3 = 3",
          body:
            "`s1 == s2` first looks at the lengths: `len(s1) = 3` and `len(s2) = 3`. If they differed, the strings would differ and the answer would already be `False`.\n\nHere they agree, so the comparison moves on to the characters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(s1)", value: "3" },
                { name: "len(s2)", value: "3" },
                { name: "same length", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "First two characters agree",
          body:
            "Now walk both strings index by index: `s1[0] = 'a'` equals `s2[0] = 'a'`, and `s1[1] = 'b'` equals `s2[1] = 'b'`.\n\nTwo positions matched, one is left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "s1 vs s2",
              rows: [
                ["a", "b", "c"],
                ["a", "b", "c"],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "0,1": "found",
                "1,1": "found",
                "0,2": "muted",
                "1,2": "muted",
              },
              caption: "row 0 = s1, row 1 = s2, column = character index",
            },
          ],
        },
        {
          title: "c = c → every position equal",
          body:
            "The last pair `s1[2] = 'c'` and `s2[2] = 'c'` matches too. No position differs, so `s1 == s2` is `True`.\n\nJoining is easy to read, but the two joined strings need O(n) extra memory - the next approach avoids them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "s1 vs s2",
              rows: [
                ["a", "b", "c"],
                ["a", "b", "c"],
              ],
              states: {
                "0,0": "found",
                "1,0": "found",
                "0,1": "found",
                "1,1": "found",
                "0,2": "found",
                "1,2": "found",
              },
            },
            { kind: "answer", label: "return", value: "True", sub: '"abc" == "abc"' },
          ],
        },
      ],
    },
    {
      id: "two-pointer-walk",
      name: "Two-pointer walk",
      tagline:
        "Read both arrays character by character with a cursor per array - no concatenation, O(1) extra space.",
      time: "O(n1 + n2)",
      space: "O(1)",
      pseudocode: [
        "w1 = w2 = 0",
        "i1 = i2 = 0",
        "while w1 < len(word1) and w2 < len(word2):",
        "    if word1[w1][i1] != word2[w2][i2]:",
        "        return False",
        "    i1 += 1",
        "    if i1 == len(word1[w1]):",
        "        w1, i1 = w1 + 1, 0",
        "    i2 += 1",
        "    if i2 == len(word2[w2]):",
        "        w2, i2 = w2 + 1, 0",
        "return w1 == len(word1) and w2 == len(word2)",
      ],
      code: `def array_strings_are_equal(word1, word2):
    w1 = w2 = 0
    i1 = i2 = 0
    while w1 < len(word1) and w2 < len(word2):
        if word1[w1][i1] != word2[w2][i2]:
            return False
        i1 += 1
        if i1 == len(word1[w1]):
            w1, i1 = w1 + 1, 0
        i2 += 1
        if i2 == len(word2[w2]):
            w2, i2 = w2 + 1, 0
    return w1 == len(word1) and w2 == len(word2)`,
      steps: [
        {
          title: "Four indexes, all at zero",
          body:
            "Two cursors, each with two parts: `w1` picks the word inside `word1` and `i1` the character inside that word; `w2` and `i2` do the same on the right.\n\nThe matrices show words as rows and their characters as columns, so each cursor starts at row 0, column 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1", value: "0" },
                { name: "i1", value: "0" },
                { name: "w2", value: "0" },
                { name: "i2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Loop while both sides have words",
          body:
            "The guard is `w1 < len(word1) and w2 < len(word2)`: `0 < 2` and `0 < 2`, so it is true and we may read one character from each side.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "words left in word1", value: "2" },
                { name: "words left in word2", value: "2" },
                { name: "guard", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Read a vs a",
          body:
            "`word1[w1][i1] = word1[0][0] = 'a'` and `word2[w2][i2] = word2[0][0] = 'a'`.\n\nBoth cells are lit - only now do we compare them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word1[w1][i1]", value: "a" },
                { name: "word2[w2][i2]", value: "a" },
              ],
            },
          ],
        },
        {
          title: "a = a → advance i1",
          body:
            "Equal, so the `!=` test is false and we reach `i1 += 1`: `i1` becomes 1.\n\nLine 8 checks `i1 == len('ab') = 2` - false, so the cursor stays inside word 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1", value: "0" },
                { name: "i1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i2 wraps into word 1",
          body:
            "The right side advances too: `i2` becomes 1, which equals `len('a') = 1`. The wrap fires and sets `w2, i2 = 1, 0` - the finished word `\"a\"` is behind us.\n\n`w2` now points at `\"bc\"`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "w2", value: "1", state: "new" },
                { name: "i2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Read b vs b",
          body:
            "`word1[0][1] = 'b'` and `word2[1][0] = 'b'` - equal again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "visited", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word1[w1][i1]", value: "b" },
                { name: "word2[w2][i2]", value: "b" },
              ],
            },
          ],
        },
        {
          title: "i1 wraps into word 1",
          body:
            "`i1 += 1` gives 2, and `len('ab') = 2`, so `w1, i1 = 1, 0`: the left cursor moves to `\"c\"`.\n\nOn the right `i2` becomes 1, still below `len('bc') = 2`, so no wrap there.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "out", "0,1": "out", "1,0": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1", value: "1", state: "new" },
                { name: "i1", value: "0" },
                { name: "w2", value: "1" },
                { name: "i2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Read c vs c",
          body:
            "`word1[1][0] = 'c'` and `word2[1][1] = 'c'` - the final pair matches too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "out", "0,1": "out", "1,0": "active" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word1[w1][i1]", value: "c" },
                { name: "word2[w2][i2]", value: "c" },
              ],
            },
          ],
        },
        {
          title: "i1 wraps: w1 = 2",
          body:
            "`i1 = 1 = len('c')`, so the wrap sets `w1, i1 = 2, 0`. `w1 = 2` equals `len(word1)` - the left array is finished.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "out", "0,1": "out", "1,0": "out" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1", value: "2", state: "new" },
                { name: "i1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i2 wraps: w2 = 2",
          body:
            "`i2 = 2 = len('bc')`, so `w2, i2 = 2, 0`. Both arrays are now fully consumed.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "out", "0,1": "out", "1,0": "out" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "w2", value: "2", state: "new" },
                { name: "i2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Guard is false → exit loop",
          body:
            "`w1 < len(word1)` is `2 < 2` = false, so the while loop stops. No character was left unread on either side.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "out", "0,1": "out", "1,0": "out" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "out", "1,0": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1 < len(word1)", value: "False", state: "muted" },
                { name: "guard", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`w1 == len(word1) and w2 == len(word2)` is `True and True` → `True`: every character matched and both arrays were exhausted.\n\nEach character is read once and only four integer indexes are stored - O(n) time, O(1) extra space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "word1",
              rows: [["a", "b"], ["c"]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "matrix",
              label: "word2",
              rows: [["a"], ["b", "c"]],
              states: { "0,0": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
