import type { Lesson } from "../../lib/types";

export const reverseWordsInStringIII: Lesson = {
  question: 557,
  statement:
    "Given a string `s`, reverse the order of characters in each word, keeping the words in their original order and every space exactly where it was.",
  example: {
    input: `s = "Let's take LeetCode contest"`,
    output: `"s'teL ekat edoCteeL tsetnoc"`,
    explanation: "Each word is reversed on its own: Let's → s'teL, take → ekat, LeetCode → edoCteeL, contest → tsetnoc.",
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "split-reverse-join",
      name: "Split, reverse, join",
      tagline: "Let Python cut the sentence into words, flip each word with a slice, and glue them back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split(' ')",
        "reversed_words = [word[::-1] for word in words]",
        "return ' '.join(reversed_words)",
      ],
      code: `def reverse_words(s):
    words = s.split(' ')
    reversed_words = [word[::-1] for word in words]
    return ' '.join(reversed_words)`,
      steps: [
        {
          title: "Four words, three spaces",
          body:
            "The sentence has 27 characters. The spaces sit at indexes 5, 10 and 19, and they are exactly what separates the four words: `Let's`, `take`, `LeetCode`, `contest`.\n\nThe plan: cut at each space, flip every word, glue them back.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 5: "compare", 10: "compare", 19: "compare" },
              caption: "indexes 5, 10 and 19 hold the spaces",
            },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "27" },
                { name: "spaces", value: "3" },
              ],
            },
          ],
        },
        {
          title: "split(' ') → four words",
          body:
            "Splitting on a single space gives `Let's`, `take`, `LeetCode` and `contest`. The spaces themselves are consumed as separators and never appear in the result.\n\nFrom here each word is handled independently.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "split(' ') vs split()",
            text: "split(' ') keeps empty pieces when spaces repeat - \"a  b\" becomes ['a', '', 'b'] - while a bare split() collapses runs of whitespace. The sentence only has single spaces, so both work here.",
          },
          visual: [
            { kind: "array", label: "words", values: ["Let's", "take", "LeetCode", "contest"] },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "Reverse Let's: L ↔ s",
          body:
            "`word[::-1]` reads a word from its last character to its first. Conceptually it swaps the ends and walks inward.\n\nFirst pair: `L` and `s` → `s e t ' L`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "Let's",
              chars: true,
              values: ["L", "e", "t", "'", "s"],
              states: { 0: "found", 2: "active", 4: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "after", value: "s e t ' L" }] },
          ],
        },
        {
          title: "Next pair: e ↔ '",
          body:
            "The pointers move inward: `left = 1`, `right = 3`. Swapping `e` and `'` gives `s ' t e L`, and now `left = right = 2` - nothing left to swap.\n\nSo `\"Let's\"[::-1] = \"s'teL\"`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "Let's",
              chars: true,
              values: ["s", "'", "t", "e", "L"],
              states: { 1: "found", 2: "active", 3: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "s'teL", state: "found" }] },
          ],
        },
        {
          title: "All four words reversed",
          body:
            "The list comprehension repeats the same slice for every word: `take → ekat`, `LeetCode → edoCteeL`, `contest → tsetnoc`.\n\nLengths never change - only the order inside each word.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "reversed_words",
              values: ["s'teL", "ekat", "edoCteeL", "tsetnoc"],
            },
          ],
        },
        {
          title: "Join → the answer",
          body:
            "`' '.join(...)` puts exactly one space between consecutive words, restoring the sentence shape with every word mirrored: `s'teL ekat edoCteeL tsetnoc`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["s", "'", "t", "e", "L", " ", "e", "k", "a", "t", " ", "e", "d", "o", "C", "t", "e", "e", "L", " ", "t", "s", "e", "t", "n", "o", "c"],
              states: { 5: "muted", 10: "muted", 19: "muted" },
              caption: "the original spaces are still at 5, 10 and 19",
            },
            { kind: "answer", label: "return", value: "s'teL ekat edoCteeL tsetnoc", sub: "each word reversed, spaces kept" },
          ],
        },
      ],
    },
    {
      id: "scan-boundaries",
      name: "Find boundaries, slice each word",
      tagline: "Walk with two indexes to find where each word ends, then reverse only that slice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "out, i = [], 0",
        "while i < len(s):",
        "    j = i",
        "    while j < len(s) and s[j] != ' ':  j += 1",
        "    out.append(s[i:j][::-1])",
        "    i = j + 1",
        "return ' '.join(out)",
      ],
      code: `def reverse_words(s):
    out, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] != ' ':
            j += 1
        out.append(s[i:j][::-1])
        i = j + 1
    return ' '.join(out)`,
      steps: [
        {
          title: "i marks the start of a word",
          body:
            "This version finds the words itself instead of calling `split`. `i` is the start of the current word, `out` collects the reversed pieces.\n\nInitially `i = 0` and `out = []`, pointing at the `L` of `Let's`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: "j scans over the letters",
          body:
            "`j` copies `i` and moves right while the character is not a space. At `j = 4` the cell holds `'s'`, and `'s' != ' '` is true - so `j` advances to 5.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "'s'", op: "!=", right: "' '", result: "True" },
          ],
        },
        {
          title: "j = 5: the space → word ends",
          body:
            "At `j = 5` the character is the space. `' ' != ' '` is false, so the inner loop exits and the word is exactly `s[0:5]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "' '", op: "!=", right: "' '", result: "False" },
            { kind: "vars", items: [{ name: "word", value: "s[0:5]" }] },
          ],
        },
        {
          title: "Reverse just the slice",
          body:
            "`s[0:5][::-1]` flips only the word - the space at index 5 is not part of the slice - and `out.append` stores it: `out = [s'teL]`.\n\nNothing else in the string moved.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted" },
            },
            { kind: "array", label: "out", values: ["s'teL"] },
          ],
        },
        {
          title: "Skip the space: i = 6",
          body:
            "The next word starts right after the space, so `i = j + 1 = 6`. The space is stepped over, never copied - it stays in the original string.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 5: "muted" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "i", value: "6" }] },
          ],
        },
        {
          title: "Repeat for the other words",
          body:
            "The same three moves run for each word: find the end (`j = 10`, then 19, then 27 where the string ends), reverse the slice, step over the space.\n\nThe last word has no trailing space - `j < len(s)` stops the scan there instead.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "out", values: ["s'teL", "ekat", "edoCteeL", "tsetnoc"], states: { 3: "active" } },
            {
              kind: "vars",
              items: [
                { name: "word ranges", value: "0-5, 6-10, 11-19, 20-27" },
                { name: "i", value: "27 → loop ends" },
              ],
            },
          ],
        },
        {
          title: "Join → the answer",
          body:
            "`' '.join(out)` glues the four reversed words with single spaces: `s'teL ekat edoCteeL tsetnoc`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "s'teL ekat edoCteeL tsetnoc", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers, reverse in place",
      tagline: "Find each word, then swap its ends inward - no slices, no second list of words.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars, i = list(s), 0",
        "while i < len(chars):",
        "    j = i",
        "    while j < len(chars) and chars[j] != ' ':  j += 1",
        "    left, right = i, j - 1",
        "    while left < right:",
        "        swap chars[left], chars[right]",
        "        left += 1;  right -= 1",
        "    i = j + 1",
        "return \"\".join(chars)",
      ],
      code: `def reverse_words(s):
    chars = list(s)
    i = 0
    while i < len(chars):
        j = i
        while j < len(chars) and chars[j] != ' ':
            j += 1
        left, right = i, j - 1
        while left < right:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1
        i = j + 1
    return "".join(chars)`,
      steps: [
        {
          title: "Strings are immutable → copy to a list",
          body:
            "Python strings cannot be changed in place, so `list(s)` turns the sentence into 27 mutable characters. `i = 0` marks the start of the first word.\n\nFrom here on the algorithm only swaps cells - no new strings are built until the very end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(chars)", value: "27" },
              ],
            },
          ],
        },
        {
          title: "j walks over the letters",
          body:
            "`j` starts at `i` and moves right while the character is not a space. At `j = 4` the cell holds `'s'`: `'s' != ' '` is true, so `j += 1` makes `j = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "'s'", op: "!=", right: "' '", result: "True" },
            { kind: "vars", items: [{ name: "j", value: "4 → 5", state: "new" }] },
          ],
        },
        {
          title: "j = 5: the space stops the scan",
          body:
            "Now `' ' != ' '` is false, so the inner while ends. The word occupies `[0, 5)` - first index 0, last index 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "' '", op: "!=", right: "' '", result: "False" },
          ],
        },
        {
          title: "left = 0, right = 4",
          body:
            "Point `left` at the first character of the word and `right` at its last one: `right = j - 1 = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Check 0 < 4 → True",
          body:
            "The swap loop runs while `left < right`. Compute `0 < 4`: true, so there is a pair to exchange.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "t", "'", "s", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "<", right: "4", result: "True" },
          ],
        },
        {
          title: "Swap L ↔ s",
          body:
            "Exchange the two characters: `chars[0] = 's'` and `chars[4] = 'L'` → `s e t ' L`.\n\nThen the loop's last two lines move the pointers inward: `left = 1`, `right = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word 1",
              chars: true,
              values: ["s", "e", "t", "'", "L"],
              states: { 0: "found", 2: "active", 4: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "swapped", value: "L ↔ s" }] },
          ],
        },
        {
          title: "Check 1 < 3 → True",
          body: "Again: `1 < 3` is true, so the next pair gets swapped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word 1",
              chars: true,
              values: ["s", "e", "t", "'", "L"],
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "Swap e ↔ '",
          body:
            "`chars[1] = 'e'` and the apostrophe at `chars[3]` trade places → `s ' t e L`. Now `left = 2` and `right = 2`, so `2 < 2` is false and the loop stops.\n\nThe first word is fully reversed: `s'teL`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word 1",
              chars: true,
              values: ["s", "'", "t", "e", "L"],
              states: { 1: "found", 2: "active", 3: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "word 1", value: "s'teL", state: "found" }] },
          ],
        },
        {
          title: "i = 6 → next word",
          body:
            "Step over the space and continue: `i = j + 1 = 6`. The outer loop repeats the same three phases for `take`, `LeetCode` and `contest`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["s", "'", "t", "e", "L", " ", "t", "a", "k", "e", " ", "L", "e", "e", "t", "C", "o", "d", "e", " ", "c", "o", "n", "t", "e", "s", "t"],
              states: { 5: "muted" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "i", value: "6" }] },
          ],
        },
        {
          title: "After all words: everything reversed",
          body:
            "The full array now reads `s'teL ekat edoCteeL tsetnoc` - the spaces never moved, only the letters inside each word.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["s", "'", "t", "e", "L", " ", "e", "k", "a", "t", " ", "e", "d", "o", "C", "t", "e", "e", "L", " ", "t", "s", "e", "t", "n", "o", "c"],
              states: { 5: "muted", 10: "muted", 19: "muted" },
              caption: "spaces still at 5, 10 and 19",
            },
          ],
        },
        {
          title: "Join → the answer",
          body:
            "`\"\".join(chars)` turns the list back into a string. O(n) time and a handful of index variables - the interview-grade solution.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "s'teL ekat edoCteeL tsetnoc", sub: "O(n) time · O(n) for the list" },
          ],
        },
      ],
    },
  ],
};
