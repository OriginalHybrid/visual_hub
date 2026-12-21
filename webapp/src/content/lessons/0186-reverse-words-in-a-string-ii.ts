import type { Lesson } from "../../lib/types";

export const reverseWordsII: Lesson = {
  question: 186,
  statement:
    "Given a character array `s` that spells a sentence, reverse the order of the words in place. Words are separated by exactly one space, there are no leading or trailing spaces, and each element of `s` is a single character.",
  example: {
    input: 's = ["t","h","e"," ","s","k","y"," ","i","s"," ","b","l","u","e"]',
    output: '["b","l","u","e"," ","i","s"," ","s","k","y"," ","t","h","e"]',
    explanation: 'The words are "the", "sky", "is", "blue"; reversed they read "blue is sky the", one character per cell.',
  },
  tags: ["Array", "String", "Two Pointers"],
  approaches: [
    {
      id: "split-reverse-join",
      name: "Split, reverse, join",
      tagline: "Read the characters into words, reverse the word list, and write the sentence back.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'text = "".join(s)',
        'words = text.split(" ")',
        "words.reverse()",
        's[:] = list(" ".join(words))',
      ],
      code: `def reverse_words(s):
    words = "".join(s).split(" ")
    words.reverse()
    s[:] = list(" ".join(words))`,
      steps: [
        {
          title: "Join the characters",
          body:
            '`s` is a list of single characters, so `"".join(s)` glues them into the ordinary string `"the sky is blue"`.\n\nOnce the sentence is one string, the spaces make splitting easy - nothing needs to move yet.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 3: "muted", 7: "muted", 10: "muted" },
              caption: "␣ marks a space",
            },
            { kind: "vars", items: [{ name: "text", value: '"the sky is blue"' }] },
          ],
        },
        {
          title: "Split into four words",
          body:
            '`text.split(" ")` cuts at each space and keeps the pieces in order: `["the", "sky", "is", "blue"]`.\n\nFrom here on we only shuffle whole words - the letters inside each word stay untouched.',
          pseudoLine: 2,
          codeLine: 2,
          visual: [{ kind: "array", label: "words", values: ["the", "sky", "is", "blue"] }],
        },
        {
          title: "Swap the outer words",
          body:
            "`words.reverse()` walks the list from both ends. First pair: index 0 and index 3 - `the` and `blue` trade places.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "before",
              values: ["the", "sky", "is", "blue"],
              connectors: [{ from: 0, to: 3, label: "swap", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              values: ["blue", "sky", "is", "the"],
              states: { 0: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Swap the inner words",
          body:
            "Second pair: index 1 and index 2 - `sky` and `is`. The list is now fully reversed and the pointers meet in the middle.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "before",
              values: ["blue", "sky", "is", "the"],
              connectors: [{ from: 1, to: 2, label: "swap", tone: "amber" }],
            },
            {
              kind: "array",
              label: "after",
              values: ["blue", "is", "sky", "the"],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Join the words back",
          body:
            '`" ".join(words)` puts exactly one space between neighbours: `"blue is sky the"`.\n\nOnly the order of the words needed reversing - no character was ever moved inside a word.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["blue", "is", "sky", "the"],
              caption: 'joined with a single " " between each pair',
            },
            { kind: "vars", items: [{ name: "text", value: '"blue is sky the"', state: "found" }] },
          ],
        },
        {
          title: "Write back into s",
          body:
            "`s[:] = ...` replaces the contents of the original list instead of rebinding the name - the caller sees the change.\n\nThe work is linear, but the joined text, the word list and the final joined string each hold O(n) characters - that is the price of the simple version.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "t", "h", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "s",
              value: '"blue is sky the"',
              sub: "O(n) time · O(n) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-twice",
      name: "Reverse twice in place",
      tagline: "Reverse the whole array, then reverse each word back. Only swaps - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "reverse s[0:n]                 # whole array",
        "i = 0",
        "for j in 0..n:",
        "    if j == n or s[j] == ' ':",
        "        reverse s[i:j]          # one word",
        "        i = j + 1",
      ],
      code: `def reverse_words(s):
    n = len(s)
    def reverse(lo, hi):
        while lo < hi - 1:
            s[lo], s[hi - 1] = s[hi - 1], s[lo]
            lo += 1
            hi -= 1
    reverse(0, n)              # 1) reverse everything
    i = 0
    for j in range(n + 1):      # 2) reverse each word back
        if j == n or s[j] == " ":
            reverse(i, j)
            i = j + 1`,
      steps: [
        {
          title: "Two reversals, not one",
          body:
            'If we reverse the whole array once, the words land in the right order but each word is spelled backwards: `"the sky is blue"` becomes `"eulb si yks eht"`.\n\nThe fix is a second pass: reverse every word again. Two reversals, zero extra arrays - all swaps happen inside `s`.',
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["t", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "e"],
              states: { 3: "muted", 7: "muted", 10: "muted" },
              caption: "␣ marks a space",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "15" },
                { name: "plan", value: "reverse all, then each word" },
              ],
            },
          ],
        },
        {
          title: "Swap the ends: t ↔ e",
          body:
            "`reverse(0, 15)` swaps the outermost pair: `s[0] = 't'` with `s[14] = 'e'` (the `hi` bound is exclusive). `e` moves to the front, `t` to the back.\n\nOnly after the swap do the pointers step inward.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "h", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "u", "t"],
              states: { 0: "active", 14: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi-1", index: 14, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 14, label: "t ↔ e", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "'t' → 'e'" },
                { name: "s[14]", value: "'e' → 't'" },
                { name: "after", value: "lo = 1, hi = 14" },
              ],
            },
          ],
        },
        {
          title: "Swap 1 ↔ 13: h and u",
          body:
            "`lo = 1`, `hi = 14`: swap `s[1] = 'h'` with `s[13] = 'u'`. The pair just fixed stays behind as visited cells.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "u", "e", "", "s", "k", "y", "", "i", "s", "", "b", "l", "h", "t"],
              states: { 0: "visited", 1: "active", 13: "active", 14: "visited" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi-1", index: 13, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 13, label: "h ↔ u", tone: "amber" }],
            },
          ],
        },
        {
          title: "Swap 2 ↔ 12: e and l",
          body: "The third pair is `s[2] = 'e'` and `s[12] = 'l'`. Each swap handles two cells at once, so the loop runs only 7 times for 15 cells.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "u", "l", "", "s", "k", "y", "", "i", "s", "", "b", "e", "h", "t"],
              states: { 0: "visited", 1: "visited", 2: "active", 12: "active", 13: "visited", 14: "visited" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi-1", index: 12, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 12, label: "e ↔ l", tone: "amber" }],
            },
          ],
        },
        {
          title: "Reversed: eulb si yks eht",
          body:
            "The remaining pairs swap too: ␣↔b, s↔␣, k↔s, y↔i, and the centre stays put. Now `lo = 7` and `hi = 8`, so `lo < hi - 1` is False and the helper stops.\n\nThe word order is solved - the spelling is not.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "u", "l", "b", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted", 5: "visited", 6: "visited", 7: "muted", 8: "visited", 9: "visited", 10: "visited", 11: "muted", 12: "visited", 13: "visited", 14: "visited" },
              caption: "the whole array, reversed",
            },
            { kind: "vars", items: [{ name: "lo", value: "7" }, { name: "hi", value: "8" }, { name: "while test", value: "7 < 7 → False", state: "muted" }] },
          ],
        },
        {
          title: "Word 1: eulb → blue",
          body:
            "Now scan for spaces with `j`. At `j = 4` the character is a space, so the first word is `s[0:4] = \"eulb\"`. Reverse exactly that slice: `\"blue\"`.\n\nThen `i` jumps to `j + 1 = 5`, the start of the next word.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "s", "i", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[0:4]", value: '"eulb"' },
                { name: "reversed", value: '"blue"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Word 2: si → is",
          body:
            "`i = 5`, and the next space is at `j = 7`. The slice `s[5:7] = \"si\"` becomes `\"is\"`, and `i` moves to 8.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "y", "k", "s", "", "e", "h", "t"],
              states: { 5: "found", 6: "found", 7: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 7, tone: "mint" },
              ],
              window: { from: 5, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[5:7]", value: '"si"' },
                { name: "reversed", value: '"is"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Word 3: yks → sky",
          body:
            "The space at `j = 11` closes the third word: reverse `s[8:11] = \"yks\"` into `\"sky\"`, then `i = 12`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "e", "h", "t"],
              states: { 8: "found", 9: "found", 10: "found", 11: "compare" },
              pointers: [
                { name: "i", index: 8 },
                { name: "j", index: 11, tone: "mint" },
              ],
              window: { from: 8, to: 10 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[8:11]", value: '"yks"' },
                { name: "reversed", value: '"sky"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Word 4: eht → the",
          body:
            "The last word has no space after it - `j = 15` equals `n`, which is why the loop condition is `j == n or s[j] == ' '` and `range(n + 1)` runs one past the end.\n\nReverse `s[12:15] = \"eht\"` into `\"the\"`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "t", "h", "e"],
              states: { 12: "found", 13: "found", 14: "found" },
              pointers: [{ name: "i", index: 12 }],
              window: { from: 12, to: 14 },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "15 = n" },
                { name: "s[12:15]", value: '"eht"' },
                { name: "reversed", value: '"the"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Done: blue is sky the",
          body:
            "After the last word `i = 16`, so the loop ends. The whole-array pass swaps each character once, and each character then belongs to exactly one word reversal - O(n) time, O(1) extra space.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "l", "u", "e", "", "i", "s", "", "s", "k", "y", "", "t", "h", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "found", 6: "found", 7: "muted", 8: "found", 9: "found", 10: "found", 11: "muted", 12: "found", 13: "found", 14: "found" },
            },
            {
              kind: "answer",
              label: "s",
              value: '"blue is sky the"',
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
