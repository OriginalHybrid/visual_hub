import type { Lesson } from "../../lib/types";

export const isPrefixOfWord: Lesson = {
  question: 1455,
  statement:
    "Given a `sentence` of words separated by single spaces and a `searchWord`, return the 1-indexed position of the first word in `sentence` that starts with `searchWord`. If no word starts with it, return `-1`.",
  example: {
    input: 'sentence = "i love eating burger", searchWord = "burg"',
    output: "4",
    explanation: '"burg" is a prefix of "burger", which is the 4th word.',
  },
  tags: ["String", "String Matching"],
  approaches: [
    {
      id: "split-startswith",
      name: "Split + startswith",
      tagline: "Cut the sentence into words, then test each word with startswith until one matches.",
      time: "O(n·m)",
      space: "O(n)",
      pseudocode: [
        "words = sentence.split()",
        "for i, word in enumerate(words):",
        "    if word.startswith(searchWord):",
        "        return i + 1",
        "return -1",
      ],
      code: `def is_prefix_of_word(sentence, searchWord):
    words = sentence.split()
    for i, word in enumerate(words):
        if word.startswith(searchWord):
            return i + 1
    return -1`,
      steps: [
        {
          title: "Split into words",
          body:
            "`sentence.split()` cuts the string at every space and keeps the words in order: `[\"i\", \"love\", \"eating\", \"burger\"]`.\n\nThe problem asks for a 1-based position, so the cells are labelled 1 to 4 and `i` starts on word 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "eating", "burger"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "the small label under each cell is the 1-based word number",
            },
            {
              kind: "vars",
              items: [{ name: "searchWord", value: '"burg"' }],
            },
          ],
        },
        {
          title: "Word 1: 'i' vs 'burg'",
          body:
            "`startswith` compares characters from position 0: `word[0]` with `searchWord[0]`.\n\n`'i'` is not `'b'`, so the very first character already fails - there is no need to look at the rest.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'word 1 = "i"',
              chars: true,
              values: ["i"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'i'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Not a prefix → next word",
          body:
            "The check returned `False`, so word 1 is discarded and the loop advances: `i = 1`.\n\nNothing else changes - the words themselves stay right where they are.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "eating", "burger"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Word 2: 'love' vs 'burg'",
          body:
            "Same test on the next word: `'l'` against `'b'`.\n\nAgain a mismatch on the first character - `\"love\"` cannot start with `\"burg\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'word 2 = "love"',
              chars: true,
              values: ["l", "o", "v", "e"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'l'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Skip to word 3",
          body: "`False` again - move `i` to 2 and try the third word.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "eating", "burger"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "Word 3: 'eating' vs 'burg'",
          body:
            "`'e'` against `'b'` - another immediate mismatch.\n\nThree words checked, three failures on the first letter.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'word 3 = "eating"',
              chars: true,
              values: ["e", "a", "t", "i", "n", "g"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'e'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Skip to word 4",
          body: "One word left: `i = 3` points at `\"burger\"`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "eating", "burger"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Word 4: 'burger' starts with 'burg'",
          body:
            "This time every character lines up: `b = b`, `u = u`, `r = r`, `g = g`. The first four characters of `\"burger\"` are exactly `\"burg\"`.\n\n`startswith` returns `True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'word 4 = "burger"',
              chars: true,
              values: ["b", "u", "r", "g", "e", "r"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "'burg'",
              op: "==",
              right: "'burger'[:4]",
              result: "True",
              verdict: "match",
              verdictText: "the whole searchWord matched",
            },
          ],
        },
        {
          title: "Return i + 1 = 4",
          body:
            "The word at index `i = 3` matched, so return `i + 1 = 4` - the 1-based position.\n\nIf the loop ended without a match, the last line would return `-1` instead.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "eating", "burger"],
              indexLabels: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "i + 1 = 3 + 1" },
          ],
        },
      ],
    },
    {
      id: "in-place-scan",
      name: "In-place scan",
      tagline: "Walk the sentence once with two cursors - one for the text, one for the prefix - and never build the word list.",
      time: "O(n·m)",
      space: "O(1)",
      pseudocode: [
        "word_index, i = 1, 0",
        "while i < n:",
        "    j = 0",
        "    while j < m and i + j < n and sentence[i + j] == searchWord[j]:",
        "        j += 1",
        "    if j == m: return word_index",
        "    while i < n and sentence[i] != ' ': i += 1",
        "    i += 1; word_index += 1",
        "return -1",
      ],
      code: `def is_prefix_of_word(sentence, searchWord):
    word_index, i = 1, 0
    n, m = len(sentence), len(searchWord)
    while i < n:
        j = 0
        while j < m and i + j < n and sentence[i + j] == searchWord[j]:
            j += 1
        if j == m:
            return word_index
        while i < n and sentence[i] != ' ':
            i += 1
        i += 1
        word_index += 1
    return -1`,
      steps: [
        {
          title: "Three cursors, no word list",
          body:
            "`i` walks the sentence, `word_index` counts which word we are inside, and `j` counts how many prefix characters have matched. They start at `i = 0`, `word_index = 1`, `j = 0`.\n\n`␣` marks a space in the tiles.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word_index", value: "1" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 'i' with 'b'",
          body:
            "The inner loop tests `sentence[i + j]` against `searchWord[j]` - here `sentence[0]` against `searchWord[0]`.\n\n`'i'` is not `'b'`, so `j` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'i'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Skip to word 2",
          body:
            "`j = 0 < m = 4`, so word 1 is not a prefix. The scan slides `i` to the next space (index 1), steps over it and bumps `word_index` to 2: `i = 2`.\n\nThat is code lines 10-13 in one move.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word_index", value: "2" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Word 2: compare 'l' with 'b'",
          body:
            "Same test inside the second word: `sentence[2]` is `'l'`, `searchWord[0]` is `'b'`.\n\nMismatch again, so `j` never grows.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'l'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Skip to word 3",
          body: "Slide `i` past `\"love\"` and its trailing space: `i = 7`, `word_index = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 2: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "word_index", value: "3" }] },
          ],
        },
        {
          title: "Word 3: compare 'e' with 'b'",
          body: "`sentence[7] = 'e'` against `'b'` - mismatch, so `j` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'e'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Skip to word 4",
          body: "`i` jumps over `\"eating\"` and the space after it: `i = 14`, `word_index = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out", 13: "out" },
              pointers: [{ name: "i", index: 14 }],
            },
            { kind: "vars", items: [{ name: "word_index", value: "4" }] },
          ],
        },
        {
          title: "Word 4: 'b' = 'b' → j = 1",
          body:
            "First real match: `sentence[14]` and `searchWord[0]` are both `'b'`, so `j` becomes 1 and the loop continues with the next character.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 14: "compare" },
              pointers: [{ name: "i", index: 14 }],
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "'b'", op: "=", right: "'b'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Keep matching: u, r, g → j = 4",
          body:
            "The comparisons continue: `u = u`, `r = r`, `g = g`. Now `j = 4` equals `m = len(searchWord)`, so the whole prefix matched inside word 4.\n\nA shorter word would have hit a space or the end of the sentence first - the `i + j < n` guard handles that.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 14: "found", 15: "found", 16: "found", 17: "found" },
              pointers: [{ name: "i", index: 14 }],
              window: { from: 14, to: 17 },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "4" },
                { name: "m", value: "4" },
              ],
            },
          ],
        },
        {
          title: "j == m → return 4",
          body:
            "The prefix matched at the start of word 4, so `return word_index` gives `4`.\n\nEach word can cost up to `m` character comparisons (think `\"aaaa...\"` against `\"aaaab\"`), so the simple upper bound is O(n·m) - but the scan uses only a few integer variables, O(1) extra space.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 14: "found", 15: "found", 16: "found", 17: "found" },
              pointers: [{ name: "i", index: 14 }],
              window: { from: 14, to: 17 },
            },
            { kind: "answer", label: "return", value: "4", sub: "word_index at the match" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP prefix search",
      tagline: "Search for the space-plus-prefix pattern with Knuth-Morris-Pratt so a failed attempt never re-scans matched characters.",
      time: "O(n + m)",
      space: "O(m)",
      pseudocode: [
        "if sentence.startswith(searchWord): return 1",
        "pattern = ' ' + searchWord",
        "pi = prefix table of pattern",
        "k = 0",
        "for i, ch in enumerate(sentence):",
        "    while k > 0 and pattern[k] != ch: k = pi[k - 1]",
        "    if pattern[k] == ch: k += 1",
        "    if k == len(pattern): return word count up to the match",
        "return -1",
      ],
      code: `def is_prefix_of_word(sentence, searchWord):
    if sentence.startswith(searchWord):
        return 1
    pattern = ' ' + searchWord
    pi = [0] * len(pattern)
    k = 0
    for i in range(1, len(pattern)):
        while k and pattern[k] != pattern[i]:
            k = pi[k - 1]
        if pattern[k] == pattern[i]:
            k += 1
        pi[i] = k
    k = 0
    for i, ch in enumerate(sentence):
        while k and pattern[k] != ch:
            k = pi[k - 1]
        if pattern[k] == ch:
            k += 1
        if k == len(pattern):
            return 1 + sentence[:i - k + 2].count(' ')
    return -1`,
      steps: [
        {
          title: "The first word is special",
          body:
            "A word at index 0 has no space in front of it, so the KMP search below - which looks for `\" burg\"` - would miss it. That is why line 2 checks the first word directly.\n\nThe first word is `\"i\"`, not `\"burg\"`, so the check is `False` and we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: 'word 1 = "i"',
              chars: true,
              values: ["i"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: 'searchWord = "burg"',
              chars: true,
              values: ["b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'i'", op: "≠", right: "'b'", result: "False" },
          ],
        },
        {
          title: "Search for ' burg' instead",
          body:
            "Every later word begins right after a space, so searching for `\" \" + searchWord` matches exactly at word starts - the leading space is the anchor.\n\n`pattern = \" burg\"` has length `m + 1 = 5`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 1: "compare", 6: "compare", 13: "compare" },
              caption: "every space is a possible pattern start",
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              indexLabels: ["0", "1", "2", "3", "4"],
            },
          ],
        },
        {
          title: "Prefix table: pi = [0, 0, 0, 0, 0]",
          body:
            "`pi[i]` is the length of the longest proper prefix of `pattern[:i+1]` that is also a suffix - it says where KMP falls back after a mismatch.\n\nThe table is built by comparing the pattern with itself shifted one place: `'b'` vs `'␣'` mismatches, and every later pair does too. No border exists, so every entry is 0 and every mismatch restarts at `k = 0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "pattern vs pi",
              rows: [
                ["␣", "b", "u", "r", "g"],
                [0, 0, 0, 0, 0],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,1": "active" },
              caption: "row 0 = pattern · row 1 = pi",
            },
            {
              kind: "calc",
              left: "'b'",
              op: "≠",
              right: "'␣'",
              result: "True",
              verdictText: "no border → pi[1] = 0",
            },
          ],
        },
        {
          title: "i = 0: 'i' vs '␣'",
          body:
            "The scan starts with `k = 0` matched characters. `pattern[0]` is the space, but `sentence[0]` is `'i'`.\n\nWith `k = 0` there is nothing to fall back to - `k` stays 0 and `i` moves on.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "'i'", op: "≠", right: "'␣'", result: "True" },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "i = 1: the space matches",
          body:
            "`sentence[1]` is a space and `pattern[0]` is a space, so one pattern character is matched: `k = 1`.\n\nThe next character will be tested against `pattern[1] = 'b'`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "'␣'", op: "=", right: "'␣'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "i = 2: 'l' breaks it → fall back",
          body:
            "`sentence[2] = 'l'` but `pattern[1] = 'b'` - mismatch. `k` was 1, so KMP jumps to `k = pi[k - 1] = pi[0] = 0` instead of starting the pattern over from scratch.\n\nAfter the fallback, `pattern[0]` (a space) is compared with `'l'` again - still a mismatch, so `k` stays 0 and `i` advances.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "'l'", op: "≠", right: "'b'", result: "True" },
            { kind: "vars", items: [{ name: "k", value: "1 → 0", state: "active" }] },
          ],
        },
        {
          title: "i = 6: another space → k = 1",
          body:
            "The space before `\"eating\"` matches `pattern[0]` again, so `k = 1` and the next characters are checked against `'b'`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 6: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "'␣'", op: "=", right: "'␣'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "i = 7: 'e' breaks it → k = 0",
          body:
            "`'e'` is not `'b'`, so the attempt dies again. `k = pi[0] = 0`, and since `'e'` is not a space either, the scan simply continues.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "'e'", op: "≠", right: "'b'", result: "True" },
            { kind: "vars", items: [{ name: "k", value: "1 → 0", state: "active" }] },
          ],
        },
        {
          title: "i = 13: the last space matches",
          body:
            "The space before `\"burger\"` matches, so `k = 1` - and now the following characters are exactly the prefix we want.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 13: "found" },
              pointers: [{ name: "i", index: 13 }],
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 0: "found" },
            },
            { kind: "calc", left: "'␣'", op: "=", right: "'␣'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "b, u, r, g extend k to 5",
          body:
            "`pattern[1..4] = \"burg\"` matches `sentence[14..17]` character by character, so `k` climbs 1 → 2 → 3 → 4 → 5.\n\n`k == len(pattern)` means the full pattern was found - the match starts at `i - k + 1 = 13`, the space before `\"burger\"`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 13: "found", 14: "found", 15: "found", 16: "found", 17: "found" },
              pointers: [{ name: "i", index: 17 }],
              window: { from: 13, to: 17 },
            },
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["␣", "b", "u", "r", "g"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "len(pattern)", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Count spaces → return 4",
          body:
            "The match begins at index 13. `sentence[:14]` - everything up to and including that space - contains 3 spaces: after `\"i\"`, `\"love\"` and `\"eating\"`.\n\nWord number = 3 + 1 = `4`. The final `-1` covers sentences where no word matches.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "sentence",
              chars: true,
              values: ["i", "␣", "l", "o", "v", "e", "␣", "e", "a", "t", "i", "n", "g", "␣", "b", "u", "r", "g", "e", "r"],
              states: { 1: "compare", 6: "compare", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found" },
              window: { from: 13, to: 17 },
              caption: "spaces counted before the match: 3",
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "1 + spaces before the match" },
          ],
        },
      ],
    },
  ],
};
