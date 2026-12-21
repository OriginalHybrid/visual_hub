import type { Lesson } from "../../lib/types";

export const lengthOfLastWord: Lesson = {
  question: 58,
  statement:
    "Given a string `s` made of words and spaces, return the length of the **last** word. A word is a maximal run of non-space characters.",
  example: {
    input: 's = "Hello World"',
    output: "5",
    explanation: 'The last word is "World", which has length 5.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "split",
      name: "Split and measure the last word",
      tagline: "Let Python cut the string into words, pick the final one, and take its length.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()      # any whitespace, empty pieces dropped",
        "last = words[-1]",
        "return len(last)",
      ],
      code: `def length_of_last_word(s):
    words = s.split()
    last = words[-1]
    return len(last)`,
      steps: [
        {
          title: "Start with the whole string",
          body:
            "The goal is the length of the final word. The most literal plan: let Python cut the string into words, then measure the last one.\n\nIn `\"Hello World\"` the only space sits at index 5 - that is where the cut will happen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 5: "compare" },
              caption: "the empty tile at index 5 is the space character",
            },
            { kind: "vars", items: [{ name: "s", value: '"Hello World"' }] },
          ],
        },
        {
          title: "split() cuts at every space",
          body:
            "`s.split()` with no argument splits on runs of whitespace and drops empty pieces, so the result is `[\"Hello\", \"World\"]`.\n\nLeading and trailing spaces vanish too - `\"  hi  \"` gives `[\"hi\"]` - so messy input is handled for free.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "split() vs split(' ')",
            text: "split(' ') keeps empty strings between double spaces; split() without an argument does not. The reference solution strips first, then splits on single spaces for the same effect.",
          },
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Hello", "World"],
              caption: "two words at index 0 and index 1",
            },
            { kind: "vars", items: [{ name: "len(words)", value: "2" }] },
          ],
        },
        {
          title: "The last word: words[-1]",
          body:
            "Negative indexes count from the end, so `words[-1]` is the final word, `\"World\"`.\n\nNo loop and no comparison - Python indexes the last element directly.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Hello", "World"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "last", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(words) - 1", value: "2 - 1 = 1" },
                { name: "last", value: '"World"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Measure it: len("World") = 5',
          body:
            "Spell the word out - W, o, r, l, d - and count: 5 characters, no space inside.\n\nReturn 5. The whole job was one split, one index and one len.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "last",
              chars: true,
              values: ["W", "o", "r", "l", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "5 characters",
            },
            { kind: "answer", label: "return", value: "5", sub: 'length of "World"' },
          ],
        },
      ],
    },
    {
      id: "reverse-scan",
      name: "Scan from the right",
      tagline: "Walk backwards counting letters; stop at the first space after the word. O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "length = 0",
        "for ch in reversed(s):",
        "    if ch == ' ':",
        "        if length: break",
        "    else:",
        "        length += 1",
        "return length",
      ],
      code: `def length_of_last_word(s):
    length = 0
    for ch in reversed(s):
        if ch == ' ':
            if length:
                break
        else:
            length += 1
    return length`,
      steps: [
        {
          title: "Start from the end",
          body:
            "No splitting, no extra list: walk the string backwards and count letters until a space appears after the word.\n\n`length = 0`, and the pointer starts on the final character, `s[10] = 'd'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 10: "active" },
              pointers: [{ name: "ch", index: 10 }],
            },
            { kind: "vars", items: [{ name: "length", value: "0" }] },
          ],
        },
        {
          title: "Read 'd': count it",
          body:
            "Each loop turn asks one question: is the current character a space? Here it is the letter `'d'`, so the `else` branch runs and `length` grows by one.\n\nThe arithmetic is the whole update: `0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 10: "visited" },
              pointers: [{ name: "ch", index: 10 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "a letter adds 1 to length" },
            { kind: "vars", items: [{ name: "length", value: "1", state: "new" }] },
          ],
        },
        {
          title: "l, r, o, W → length = 5",
          body:
            "Four more letters run the same branch, so the counter climbs `1 + 4 = 5`. The full word `\"World\"` is now measured.\n\nThe iterations are identical, so we fast-forward: the pointer sits on the last counted character, `'W'`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" },
              pointers: [{ name: "ch", index: 6 }],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "length", value: "5", state: "found" }] },
          ],
        },
        {
          title: "A space at index 5",
          body:
            "The next character is the space. Before stopping, the code checks `if length` - 5 is truthy, so this space really does end the word.\n\nWhy the check matters: with trailing spaces like `\"Hello World   \"`, `length` is still 0 there, the condition is false, and the scan simply skips them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 5: "compare", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              pointers: [{ name: "ch", index: 5, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "' '" },
                { name: "length", value: "5" },
                { name: "length > 0", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Break out of the loop",
          body:
            "`break` stops the scan immediately - everything further left is irrelevant. This is the first space from the right, and everything after it is the last word.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 5: "out", 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              pointers: [{ name: "ch", index: 5, tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "action", value: "break", state: "active" }] },
          ],
        },
        {
          title: "Return length = 5",
          body:
            "The counter is the answer: 5. Every character was visited at most once and only two variables were needed - O(n) time, O(1) space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", " ", "W", "o", "r", "l", "d"],
              states: { 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              window: { from: 6, to: 10 },
              caption: "the last word",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
