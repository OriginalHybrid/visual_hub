import type { Lesson } from "../../lib/types";

/** Render a string as array cells - a space becomes "" and the widget shows ␣. */
const cells = (s: string) => [...s].map((c) => (c === " " ? "" : c));

/** Exact snapshots of the character list in the in-place approach (all length 24). */
const START = "  this   is  a sentence ";
const PACKED = "this is a sentence" + " ".repeat(6);
const LAST_WORD_PLACED = "this is a " + " ".repeat(6) + "sentence";
const FINAL = ["this", "is", "a", "sentence"].join("   ");

export const rearrangeSpacesBetweenWords: Lesson = {
  question: 1592,
  statement:
    "You are given a string `text` whose words are separated by one or more spaces. Rearrange the spaces so that every pair of neighbouring words has the same number of spaces between them, and that number is as large as possible. If the spaces cannot be shared evenly, the leftovers go at the end - the returned string must have the same length as `text`.",
  example: {
    input: 'text = "  this   is  a sentence "',
    output: '"this   is   a sentence"',
    explanation: "9 spaces and 4 words → 9 // (4 − 1) = 3 spaces between each pair, 0 left over.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "split-join",
      name: "Split + join",
      tagline: "Pull out the words, count the spaces, then glue everything back with the widest equal gap.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = text.split()",
        "spaces = text.count(' ')",
        "if len(words) == 1:",
        "    return words[0] + ' ' * spaces",
        "gap, extra = divmod(spaces, len(words) - 1)",
        "return (' ' * gap).join(words) + ' ' * extra",
      ],
      code: `def reorder_spaces(text):
    words = text.split()
    spaces = text.count(' ')
    if len(words) == 1:
        return words[0] + ' ' * spaces
    gap, extra = divmod(spaces, len(words) - 1)
    return (' ' * gap).join(words) + ' ' * extra`,
      steps: [
        {
          title: "Split the text into words",
          body:
            "`text.split()` with no argument splits on **any run** of whitespace and throws the runs away - the 9 spaces simply vanish from the word list.\n\nWhat is left is the words in order: `[\"this\", \"is\", \"a\", \"sentence\"]`. The original characters stay visible above, with every space drawn as `␣`.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "split() vs split(' ')",
            text: "text.split(' ') keeps empty strings for consecutive spaces; text.split() collapses every run - that is why the words come out clean and the spaces have to be counted separately.",
          },
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: cells(START),
              caption: "24 characters - the ␣ cells are spaces",
            },
            { kind: "array", label: "words", values: ["this", "is", "a", "sentence"], states: { 0: "active" } },
          ],
        },
        {
          title: "Count the spaces: 9",
          body:
            "`text.count(' ')` only counts space characters: 2 + 3 + 2 + 1 + 1 = 9. Nothing moves yet - this is a pure measurement.\n\nThe number of gaps is `words - 1 = 3`, so the 9 spaces will have to be shared over 3 gaps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "where the spaces are",
              entries: [
                { key: "before 'this'", value: "2" },
                { key: "this → is", value: "3" },
                { key: "is → a", value: "2" },
                { key: "a → sentence", value: "1" },
                { key: "after 'sentence'", value: "1" },
                { key: "total", value: "9", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "spaces", value: "9" },
                { name: "words", value: "4" },
                { name: "gaps", value: "3" },
              ],
            },
          ],
        },
        {
          title: "One word? Everything trails",
          body:
            "If `split()` found a single word there are no gaps to fill, so the guard returns early and every space is appended after the word.\n\nFor `text = \"  hello  \"`: 4 spaces and 1 word → `\"hello    \"`. No division by zero, no special cases later.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "words", value: "1" },
                { name: "spaces", value: "4" },
                { name: "result", value: "'hello    '", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Share 9 spaces over 3 gaps",
          body:
            "`divmod(9, 3)` returns `(3, 0)`: each gap gets 3 spaces and 0 are left over.\n\nThis is the **largest** equal gap possible - 4 spaces per gap would need 12 spaces, and we only have 9.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "gap = spaces // (words - 1)",
              left: "9",
              op: "÷",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "3 × 3 = 9 - nothing left over",
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "3", state: "found" },
                { name: "extra", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Join the words with the gap",
          body:
            "`(' ' * 3).join(words)` puts exactly three spaces between neighbours: `this   is   a   sentence`.\n\n`extra` is 0, so `' ' * 0` appends nothing. The result is 24 characters - the same length as the input, because every space was placed somewhere.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["this", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "joined by ' ' * 3",
            },
            { kind: "vars", items: [{ name: "extra", value: "0" }] },
          ],
        },
        {
          title: "Leftovers always go last",
          body:
            "Another run: `text = \" a  b c \"` has 5 spaces and 3 words. `divmod(5, 2) = (2, 1)` → 2 spaces per gap, 1 left over.\n\nThe leftover is appended at the end, never squeezed into a gap: `\"a  b  c \"`. That keeps the total length unchanged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "check: gap × gaps + extra",
              left: "2 × 2",
              op: "+",
              right: "1",
              result: "5",
              verdict: "match",
              verdictText: "all 5 spaces accounted for",
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "2" },
                { name: "extra", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Answer",
          body:
            "Back to the main example: 4 words, 3 gaps of 3 spaces, 0 trailing. The returned string is exactly the input with its spaces redistributed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: cells(FINAL),
              states: { 4: "active", 5: "active", 6: "active", 9: "active", 10: "active", 11: "active", 13: "active", 14: "active", 15: "active" },
              caption: "the three 3-space gaps are highlighted",
            },
            { kind: "answer", label: "return", value: '"this   is   a sentence"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place",
      name: "In-place two-pass",
      tagline: "Pack every word to the front, then push them back out from the right with equal gaps - O(1) extra space.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "spaces = text.count(' ')",
        "words  = len(text.split())",
        "chars  = list(text)",
        "left = i = 0",
        "while i < len(chars):              # pack words to the left",
        "    while chars[i] is a letter:",
        "        swap chars[left], chars[i]",
        "        left += 1;  i += 1",
        "    if a word was just packed: left += 1   # one separator",
        "    i += 1",
        "gap, extra = divmod(spaces, words - 1) if words > 1 else (0, spaces)",
        "right = len(chars) - 1 - extra",
        "i = len(chars) - 1",
        "while i >= 0:                      # spread words from the right",
        "    while chars[i] is a letter:",
        "        swap chars[right], chars[i]",
        "        right -= 1;  i -= 1",
        "    if a word was just placed: right -= gap",
        "    i -= 1",
        "return ''.join(chars)",
      ],
      code: `def reorder_spaces(text):
    spaces = text.count(' ')
    words = len(text.split())
    text = list(text)
    left = i = 0
    while i < len(text):
        has_word = False
        while i < len(text) and text[i] != ' ':
            text[left], text[i] = text[i], text[left]
            left, i, has_word = left + 1, i + 1, True
        if has_word:
            left += 1
        i += 1
    gap, extra = divmod(spaces, words - 1) if words > 1 else (0, spaces)
    right, i = len(text) - 1 - extra, len(text) - 1
    while i >= 0:
        has_word = False
        while i >= 0 and text[i] != ' ':
            text[right], text[i] = text[i], text[right]
            right, i, has_word = right - 1, i - 1, True
        if has_word:
            right -= gap
        i -= 1
    return ''.join(text)`,
      steps: [
        {
          title: "Count spaces and words first",
          body:
            "No `split()` this time - one pass over the characters. A space bumps `spaces`; a letter bumps `words` only when it **starts** a word (index 0, or right after a space).\n\nOur text gives 9 spaces and 4 words. Everything else is going to happen on a mutable `list(text)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: cells(START),
              states: { 0: "active", 1: "active", 6: "active", 7: "active", 8: "active", 11: "active", 12: "active", 14: "active", 23: "active" },
              caption: "the 9 active cells are spaces",
            },
            {
              kind: "vars",
              items: [
                { name: "spaces", value: "9" },
                { name: "words", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Pack letters to the left",
          body:
            "`left` marks the next free slot, `i` scans for letters. At `i = 2` we find `'t'` and swap it into slot 0; then `'h'`, `'i'`, `'s'` follow.\n\nEvery swap only moves a letter **left**, into a position `i` has already passed - so nothing unread is ever overwritten.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text (as list)",
              chars: true,
              values: cells(START),
              states: { 0: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "has_word", value: "True" }] },
          ],
        },
        {
          title: "After each word, keep one space",
          body:
            "When the inner scan hits a space the word is finished, so `left` is bumped once - that single slot is the separator. The next word starts right after it.\n\nWhen every word has been packed the prefix reads `this is a sentence` followed by the leftover spaces, and `left = 19`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "text after packing",
              chars: true,
              values: cells(PACKED),
              states: { 0: "found", 5: "found", 8: "found", 10: "found", 18: "active" },
              pointers: [{ name: "left", index: 19 }],
              window: { from: 0, to: 18 },
              caption: "words packed left with single separators",
            },
          ],
        },
        {
          title: "Share the spaces: divmod(9, 3)",
          body:
            "Exactly as in the first approach: `gap = 3` spaces between words and `extra = 0` at the end.\n\n`right` starts at `len - 1 - extra = 23`, the last slot of the string.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "9",
              op: "÷",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "gap 3 · extra 0",
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "3", state: "found" },
                { name: "extra", value: "0" },
                { name: "right", value: "23" },
              ],
            },
          ],
        },
        {
          title: "Move the last word to the end",
          body:
            "`i` walks from the right and copies each letter of `sentence` to `right`, which walks left from 23. The word lands exactly at the end of the string.\n\nIts old slots are left as spaces - that is the space we are about to redistribute.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "text (spreading)",
              chars: true,
              values: cells(LAST_WORD_PLACED),
              states: {
                10: "muted",
                11: "muted",
                12: "muted",
                13: "muted",
                14: "muted",
                15: "muted",
                16: "found",
                17: "found",
                18: "found",
                19: "found",
                20: "found",
                21: "found",
                22: "found",
                23: "found",
              },
              pointers: [
                { name: "i", index: 9, tone: "mint" },
                { name: "right", index: 15 },
              ],
            },
          ],
        },
        {
          title: "Leave a gap of 3",
          body:
            "After a word is placed, `right` is moved back by `gap` more slots: `15 - 3 = 12`. The three cells 13-15 are now reserved for spaces.\n\nThe next word will end at 12. Because the words are written from right to left, the gaps appear automatically.",
          pseudoLine: 18,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "text (spreading)",
              chars: true,
              values: cells(LAST_WORD_PLACED),
              states: { 13: "active", 14: "active", 15: "active" },
              pointers: [{ name: "right", index: 12 }],
              caption: "13-15 will stay spaces; next word ends at 12",
            },
            { kind: "vars", items: [{ name: "gap", value: "3" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "Repeating the same dance places `a` at 12, `is` at 7-8 and `this` back at 0-3. Every letter ends up in place and every space is either a gap or trailing.\n\nNo extra list of words was ever built - just the character list itself.",
          pseudoLine: 20,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "text (final)",
              chars: true,
              values: cells(FINAL),
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 7: "found", 8: "found", 12: "found", 16: "found", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "found", 23: "found" },
            },
            { kind: "answer", label: "return", value: '"this   is   a sentence"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
