import type { Lesson } from "../../lib/types";

export const reverseWordsInAString: Lesson = {
  question: 151,
  statement:
    "Given a string `s`, reverse the order of its words. A word is a maximal run of non-space characters, and words are separated by one or more spaces. Return the words in reverse order joined by a single space - the result has no leading, trailing or repeated spaces.",
  example: {
    input: 's = "the sky is blue"',
    output: '"blue is sky the"',
    explanation: 'The words are "the", "sky", "is", "blue"; reversing their order gives "blue is sky the".',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "split-reverse-join",
      name: "Split, reverse, join",
      tagline: "Python's split() already drops extra spaces, so the whole problem is three built-ins.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()      # any run of spaces is one separator",
        "words.reverse()",
        'return " ".join(words)',
      ],
      code: `def reverse_words(s):
    words = s.split()
    words.reverse()
    return " ".join(words)`,
      steps: [
        {
          title: "Split into words",
          body:
            '`s.split()` with no argument splits on **any run of whitespace** and drops empty pieces - leading, trailing and doubled spaces disappear for free.\n\nFor `s = "the sky is blue"` the four words come out in their original order.',
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why split() is enough",
            text: "With no argument it treats every whitespace run as one separator, so '  a  b ' gives ['a', 'b'] - no manual trimming or filtering needed.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 3: "muted", 7: "muted", 10: "muted" },
              caption: "the three spaces (muted) are exactly what split() cuts on",
            },
            { kind: "array", label: "words = s.split()", values: ["the", "sky", "is", "blue"] },
          ],
        },
        {
          title: "Reverse the word list",
          body:
            "`words.reverse()` swaps the list end to end: index 0 with 3, and 1 with 2. The words themselves are untouched - only their order flips.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "before",
              values: ["the", "sky", "is", "blue"],
              connectors: [
                { from: 0, to: 3, label: "swap", tone: "amber" },
                { from: 1, to: 2, label: "swap", tone: "amber" },
              ],
            },
            { kind: "array", label: "after reverse()", values: ["blue", "is", "sky", "the"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Join and return",
          body:
            '`" ".join(words)` glues the words together with exactly one space between neighbours - however messy the input spacing was, it cannot leak into the output.\n\nThe returned string is `"blue is sky the"`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["blue", "is", "sky", "the"], caption: 'joined with a single " " between each pair' },
            { kind: "answer", label: "return", value: '"blue is sky the"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-from-end",
      name: "Two pointers from the end",
      tagline: "Walk backwards, cut out one word at a time, and append it to the output.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = []",
        "i = len(s) - 1",
        "while i >= 0:",
        "    while i >= 0 and s[i] == ' ': i -= 1",
        "    end = i",
        "    while i >= 0 and s[i] != ' ': i -= 1",
        "    if end >= 0: words.append(s[i+1:end+1])",
        'return " ".join(words)',
      ],
      code: `def reverse_words(s):
    words = []
    i = len(s) - 1
    while i >= 0:
        while i >= 0 and s[i] == " ":
            i -= 1
        end = i
        while i >= 0 and s[i] != " ":
            i -= 1
        if end >= 0:
            words.append(s[i + 1:end + 1])
    return " ".join(words)`,
      steps: [
        {
          title: "Start at the last character",
          body:
            "`i` begins at the final index, 14. Words are cut from the back and appended to `words`, so the output order comes for free.\n\nAt every moment `s[i]` is the character under the read pointer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              pointers: [{ name: "i", index: 14 }],
              caption: "␣ marks a space",
            },
            { kind: "vars", items: [{ name: "words", value: "[]" }] },
          ],
        },
        {
          title: "s[14] = e is not a space",
          body:
            "The first inner loop skips spaces. Compute the test before acting on it: `s[14] == ' '` is False, so the loop body never runs and `i` stays at 14.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            {
              kind: "calc",
              label: "skip loop test",
              left: "'e'",
              op: "==",
              right: "' '",
              result: "False",
              verdictText: "not a space - stop skipping",
            },
          ],
        },
        {
          title: "end = 14 marks the word end",
          body:
            "`end` remembers where the current word ends, because `i` is about to move left and that position would be lost.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 14: "active" },
              pointers: [
                { name: "i", index: 14 },
                { name: "end", index: 14, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "14" }] },
          ],
        },
        {
          title: "Walk left until a space: i = 10",
          body:
            "The second loop decrements `i` while `s[i]` is not a space: e, u, l, b at 14, 13, 12, 11. At index 10 the character is a space, so the loop stops.\n\nThe word is the slice between the two marks: `s[11:15]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 10: "compare", 11: "found", 12: "found", 13: "found", 14: "found" },
              pointers: [{ name: "i", index: 10 }],
              window: { from: 11, to: 14 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "10" },
                { name: "end", value: "14" },
              ],
            },
          ],
        },
        {
          title: "Append s[11:15] = blue",
          body:
            '`s[i + 1:end + 1]` is `s[11:15]` → `"blue"`. It joins `words`, which already holds the output prefix.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 11: "found", 12: "found", 13: "found", 14: "found" },
              window: { from: 11, to: 14 },
            },
            { kind: "array", label: "words", values: ["blue"], states: { 0: "found" } },
          ],
        },
        {
          title: "Skip the space: i = 9",
          body:
            "The outer loop repeats. This time `s[10] == ' '` is True, so the skip loop moves `i` left to 9 - the `s` of `is`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 10: "out", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "calc",
              label: "skip loop test",
              left: "' '",
              op: "==",
              right: "' '",
              result: "True",
              verdictText: "space - move i left",
            },
          ],
        },
        {
          title: "Scan the next word: i = 7",
          body:
            "`end = 9`, then the scan walks over s and i and stops at the space at 7. The boundary is now fixed: the word lives in `s[8:10]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 7: "compare", 8: "found", 9: "found" },
              pointers: [{ name: "i", index: 7 }],
              window: { from: 8, to: 9 },
            },
            { kind: "vars", items: [{ name: "end", value: "9" }] },
          ],
        },
        {
          title: "Append s[8:10] = is",
          body: 'The slice is `"is"`, pushed after `"blue"`: `words = ["blue", "is"]`.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 8: "found", 9: "found" },
              window: { from: 8, to: 9 },
            },
            { kind: "array", label: "words", values: ["blue", "is"], states: { 1: "found" } },
          ],
        },
        {
          title: "Next word: sky",
          body:
            "Skip the space at 7 (`i = 6`), scan y, k, s down to the space at 3, then append `s[4:7]` = `\"sky\"`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 3: "compare", 4: "found", 5: "found", 6: "found", 7: "out", 8: "visited", 9: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 4, to: 6 },
            },
            { kind: "array", label: "words", values: ["blue", "is", "sky"], states: { 2: "found" } },
          ],
        },
        {
          title: "Last word: the",
          body:
            "Skip the space at 3 (`i = 2`), then scan e, h, t until `i` becomes -1. The guard `i >= 0` stops the loop at the start of the string, and the slice `s[0:3]` still works because `i + 1 = 0`.\n\n`words` now holds all four words.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "The guards matter",
            text: "Every inner loop repeats `i >= 0`. Without it, the scan would run off the front of the string, and `if end >= 0` skips slices for all-space input.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "-1" },
                { name: "end", value: "2" },
              ],
            },
            { kind: "array", label: "words", values: ["blue", "is", "sky", "the"], states: { 3: "found" } },
          ],
        },
        {
          title: "Join and return",
          body:
            '`" ".join(words)` produces `"blue is sky the"`. Each character is read at most once by the two scans, so the time is O(n); the words list holds O(n) characters.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"blue is sky the"', sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "reverse-in-place",
      name: "Reverse in place",
      tagline: "Reverse the whole string, then un-reverse each word while compacting the spaces.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "chars = list(s)",
        "chars.reverse()                    # whole string backwards",
        "i = write = 0",
        "while i < n:",
        "    while i < n and chars[i] == ' ': i += 1",
        "    if i < n:",
        "        if write: chars[write] = ' '; write += 1",
        "        start = write",
        "        while i < n and chars[i] != ' ': copy; i += 1; write += 1",
        "        reverse chars[start:write]",
        'return "".join(chars[:write])',
      ],
      code: `def reverse_words(s):
    chars = list(s)
    chars.reverse()
    n = len(chars)
    i = write = 0
    while i < n:
        while i < n and chars[i] == " ":
            i += 1
        if i < n:
            if write:
                chars[write] = " "
                write += 1
            start = write
            while i < n and chars[i] != " ":
                chars[write] = chars[i]
                write += 1
                i += 1
            chars[start:write] = chars[start:write][::-1]
    return "".join(chars[:write])`,
      steps: [
        {
          title: "Reverse the whole string",
          body:
            '`list(s)` makes the string mutable, then `chars.reverse()` flips it end to end: `"the sky is blue"` becomes `"eulb si yks eht"`.\n\nNow the words are already in the right order, but each one is spelled backwards - and the spaces are still wherever they were.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["e", "u", "l", "b", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 4: "muted", 7: "muted", 11: "muted" },
              caption: "the reverse of the input; ␣ marks a space",
            },
          ],
        },
        {
          title: "Read and write pointers at 0",
          body:
            "`i` reads the reversed string and `write` is the next free slot of the compacted output - both built inside the same list. The read pointer must first skip spaces; `chars[0] = 'e'`, so it stays at 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["e", "u", "l", "b", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              pointers: [
                { name: "i", index: 0 },
                { name: "write", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "write", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Copy the word eulb to the front",
          body:
            "`start = write = 0`, then the copy loop walks the word: `e`, `u`, `l`, `b` are written to positions 0-3 and both pointers advance to 4.\n\nNothing moved yet - the word was already there - but the machinery is in place for the next words.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["e", "u", "l", "b", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 4 },
                { name: "write", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "write", value: "4" },
                { name: "i", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Un-reverse the word: eulb → blue",
          body:
            "`chars[start:write]` is exactly the copied word, so reversing that slice fixes the spelling in place: `eulb` becomes `blue`. The read pointer already sits on the space at 4.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "l", "u", "e", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "chars[0:4]", value: '"eulb"' },
                { name: "reversed", value: '"blue"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Write one space, skip the old one",
          body:
            "`write = 4` is non-zero, so a single space is written at 4 and `write` becomes 5. Meanwhile `i` skips the original space at 4 and lands on 5, the `s` of the next word.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "l", "u", "e", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "write", index: 5, tone: "mint" },
              ],
              caption: "the output prefix is now 'blue '",
            },
            {
              kind: "vars",
              items: [
                { name: "write", value: "5" },
                { name: "i", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Next word: si → is",
          body:
            '`start = 5`, copy `s`, `i` to 5-6, then reverse the slice `chars[5:7]`: `"si"` becomes `"is"`. Both pointers end at 7.',
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 5: "found", 6: "found" },
              pointers: [
                { name: "i", index: 7 },
                { name: "write", index: 7, tone: "mint" },
              ],
              window: { from: 5, to: 6 },
              caption: "chars[5:7] reversed",
            },
            {
              kind: "vars",
              items: [
                { name: "chars[5:7]", value: '"si"' },
                { name: "reversed", value: '"is"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next word: yks → sky",
          body:
            'Skip the space at 7 (`i = 8`), write the separator at 7 (`write = 8`), copy `y`, `k`, `s` into 8-10 and reverse them to `"sky"`. `write` and `i` reach 11.',
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "e", "h", "t"],
              states: { 8: "found", 9: "found", 10: "found" },
              pointers: [
                { name: "i", index: 11 },
                { name: "write", index: 11, tone: "mint" },
              ],
              window: { from: 8, to: 10 },
              caption: "chars[8:11] reversed",
            },
            { kind: "vars", items: [{ name: "chars[8:11]", value: '"yks" → "sky"', state: "found" }] },
          ],
        },
        {
          title: "Last word: eht → the",
          body:
            'The final word is copied to 12-14 and reversed to `"the"`. Then `i = 15 = n`, so the outer loop stops - `write` is 15 and the trailing cells are simply ignored.',
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "t", "h", "e"],
              states: { 12: "found", 13: "found", 14: "found" },
              window: { from: 12, to: 14 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "15 = n", state: "muted" },
                { name: "write", value: "15", state: "found" },
                { name: "n", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Join the first write cells",
          body:
            '`"".join(chars[:write])` reads only the compacted prefix - no leading, trailing or doubled spaces - and returns `"blue is sky the"`.\n\nEvery character is copied at most once, so the scan is O(n) with O(1) extra space beyond the mutable list.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "chars[:15]",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "t", "h", "e"],
              states: { 4: "active", 7: "active", 11: "active" },
              caption: "exactly one space between words",
            },
            { kind: "answer", label: "return", value: '"blue is sky the"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
