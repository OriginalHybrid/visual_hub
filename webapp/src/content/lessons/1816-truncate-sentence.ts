import type { Lesson } from "../../lib/types";

const SENTENCE = "Hello how are you Contestant";
const SENTENCE_CHARS = SENTENCE.split("");
const RESULT_CHARS = "Hello how are you".split("");

export const truncateSentence: Lesson = {
  question: 1816,
  statement:
    "A sentence is a list of words separated by a single space, with no leading or trailing spaces. Given the sentence `s` and an integer `k`, return `s` truncated so that it contains only its first `k` words.",
  example: {
    input: 's = "Hello how are you Contestant", k = 4',
    output: '"Hello how are you"',
    explanation: "The first 4 words are Hello, how, are and you; Contestant is dropped.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "split-slice",
      name: "Split, slice, join",
      tagline: "Cut the sentence into words, keep the first k, glue them back with single spaces.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'words = s.split(" ")     # every word, in order',
        "kept = words[:k]         # only the first k",
        'return " ".join(kept)    # rejoin with single spaces',
      ],
      code: `def truncate_sentence(s, k):
    words = s.split(" ")
    kept = words[:k]
    return " ".join(kept)`,
      steps: [
        {
          title: "Spaces are the word boundaries",
          body:
            "`s` is 28 characters long and every word is separated by exactly one space. With `k = 4` we want the first four words, so the spaces at indexes 5, 9, 13 and 17 are the boundaries that matter.\n\nEverything after the fourth space (`Contestant`) is going to be thrown away.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 5: "compare", 9: "compare", 13: "compare", 17: "compare" },
              caption: "one highlighted space tile between every pair of words",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "len(s)", value: "28" },
              ],
            },
          ],
        },
        {
          title: 'split(" ") gives 5 words',
          body:
            '`s.split(" ")` cuts at every space and returns the words in order: `["Hello", "how", "are", "you", "Contestant"]`.\n\nEach word becomes one cell in the list below.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Hello", "how", "are", "you", "Contestant"],
              caption: "5 words, in the original order",
            },
            { kind: "vars", items: [{ name: "len(words)", value: "5" }] },
          ],
        },
        {
          title: "5 words, but only 4 are wanted",
          body:
            "Compare the counts: `len(words) = 5` and `k = 4`, so one word must go.\n\nSlicing is forgiving: `words[:k]` keeps at most `k` items. If `k` were 9, it would quietly keep all 5 instead of raising an error.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Hello", "how", "are", "you", "Contestant"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare" },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "4",
              result: "1",
              verdictText: "one word is dropped",
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Slice [:4] keeps the first four",
          body:
            "Indexes 0 to 3 survive; index 4 (`Contestant`) is outside the slice and marked as dropped.\n\nThe mint window shows exactly the kept range.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Hello", "how", "are", "you", "Contestant"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "kept", value: '["Hello", "how", "are", "you"]' },
                { name: "dropped", value: "Contestant", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "join inserts one space between words",
          body:
            '`" ".join(kept)` walks the kept words and puts a single space **between** neighbours - never before the first or after the last.\n\nThe three highlighted tiles below are exactly those inserted spaces.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: RESULT_CHARS,
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "compare",
                6: "found",
                7: "found",
                8: "found",
                9: "compare",
                10: "found",
                11: "found",
                12: "found",
                13: "compare",
                14: "found",
                15: "found",
                16: "found",
              },
              caption: "17 characters: 14 letters + 3 inserted spaces",
            },
            { kind: "vars", items: [{ name: "result", value: '"Hello how are you"' }] },
          ],
        },
        {
          title: "Return the truncated sentence",
          body:
            'The final string is `"Hello how are you"` - the first 4 words with exactly one space between them.\n\nThis version is short and clear, but it builds the whole word list: O(n) extra space. The next approaches trim that down.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: '"Hello how are you"', sub: "4 words · 17 characters" },
          ],
        },
      ],
    },
    {
      id: "maxsplit",
      name: "Split with a limit",
      tagline: "Same idea, but tell split to stop after the k-th space instead of cutting the whole sentence.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        'head = s.split(" ", k)      # at most k cuts',
        'return " ".join(head[:k])   # drop the leftover tail',
      ],
      code: `def truncate_sentence(s, k):
    head = s.split(" ", k)
    return " ".join(head[:k])`,
      steps: [
        {
          title: "Only the prefix is needed",
          body:
            "The previous approach split the entire sentence, then threw the tail away. `str.split` accepts a maximum number of cuts, so we can stop as soon as the k-th space is found.\n\nWith `k = 4` the split never looks past index 17.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              window: { from: 0, to: 17 },
              states: {
                18: "muted",
                19: "muted",
                20: "muted",
                21: "muted",
                22: "muted",
                23: "muted",
                24: "muted",
                25: "muted",
                26: "muted",
                27: "muted",
              },
              caption: "the tail is never scanned",
            },
          ],
        },
        {
          title: 'split(" ", 4) stops after four cuts',
          body:
            'Four cuts produce at most five pieces: `["Hello", "how", "are", "you", "Contestant"]`.\n\nThe last piece is not a word - it is whatever remained after the fourth cut, still glued together.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "head",
              values: ["Hello", "how", "are", "you", "Contestant"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "compare" },
              caption: "the last piece is the untouched remainder",
            },
            {
              kind: "vars",
              items: [
                { name: "cuts", value: "4" },
                { name: "pieces", value: "5 (at most k + 1)" },
              ],
            },
          ],
        },
        {
          title: "Slice off the leftover tail",
          body:
            "`head[:k]` keeps the first four pieces and drops the fifth.\n\nIf the sentence had only 3 words, `head` would have 3 pieces and `[:4]` would keep all of them - no special case needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "head",
              values: ["Hello", "how", "are", "you", "Contestant"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "tail", value: "Contestant", state: "muted" }] },
          ],
        },
        {
          title: "join → the same result",
          body:
            'Joining the kept pieces with single spaces gives `"Hello how are you"` again.\n\nSame answer, less work: the scan stopped at the fourth space and only `k + 1` pieces were ever created.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: RESULT_CHARS,
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "compare",
                6: "found",
                7: "found",
                8: "found",
                9: "compare",
                10: "found",
                11: "found",
                12: "found",
                13: "compare",
                14: "found",
                15: "found",
                16: "found",
              },
            },
            { kind: "vars", items: [{ name: "result", value: '"Hello how are you"' }] },
          ],
        },
        {
          title: "Short sentence, big k",
          body:
            'Take `s = "Hi there"` and `k = 5`. `split(" ", 5)` finds only one space, so `head = ["Hi", "there"]`, and `[:5]` keeps everything.\n\n`join` returns `"Hi there"` unchanged - no padding, no error.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "head",
              values: ["Hi", "there"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "pieces", value: "2" },
                { name: "result", value: '"Hi there"' },
              ],
            },
          ],
        },
        {
          title: "Return",
          body:
            'For the canonical input the answer is `"Hello how are you"`. Worst-case time is still O(n), but the split stops early and the extra list is only O(k).',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "answer", label: "return", value: '"Hello how are you"', sub: "O(n) time · O(k) extra space" },
          ],
        },
      ],
    },
    {
      id: "scan-cut",
      name: "Scan and cut at the k-th space",
      tagline: "Walk the string once, count spaces, and return the slice the moment the k-th one appears.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i, ch in enumerate(s):",
        '    if ch == " ":',
        "        k -= 1",
        "        if k == 0:",
        "            return s[:i]",
        "return s",
      ],
      code: `def truncate_sentence(s, k):
    for i, ch in enumerate(s):
        if ch == " ":
            k -= 1
            if k == 0:
                return s[:i]
    return s`,
      steps: [
        {
          title: "Count spaces instead of building words",
          body:
            "Every space closes one word. So after seeing `k` spaces we have just finished the k-th word - and that position is exactly where the answer ends.\n\nScan with index `i`, starting at 0, and keep `k = 4` in a variable we are allowed to shrink.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "First space at i = 5",
          body:
            'Letters at 0-4 are ordinary characters - the `if` is false for them, so the scan just moves on.\n\nAt index 5 the character is a space: this one ends the word `Hello`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "' '" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "k = 4 − 1 = 3",
          body:
            "One word is finished, so decrement `k`. Then the check: is `k` zero? Not yet - it is 3 - so the loop continues.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 5: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3", state: "new" },
                { name: "k == 0", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Second space at 9 → k = 2",
          body:
            "The next space sits at index 9, right after `how`. Decrement again: `3 − 1 = 2`, still not zero.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 5: "visited", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Third space at 13 → k = 1",
          body:
            "Index 13 ends `are`: `2 − 1 = 1`. One word left to finish.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 5: "visited", 9: "visited", 13: "active" },
              pointers: [{ name: "i", index: 13 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "k", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Fourth space at 17 → k = 0",
          body:
            "Index 17 ends `you`: `1 − 1 = 0`. This is the first time the counter reaches zero.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              states: { 5: "visited", 9: "visited", 13: "visited", 17: "active" },
              pointers: [{ name: "i", index: 17 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "k reaches 0" },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
          ],
        },
        {
          title: "k == 0 → cut here",
          body:
            "The check `if k == 0` is now true, so the function returns immediately. No further characters are read.\n\n`i = 17` points at the space itself, and `s[:i]` excludes it - that is why the answer has no trailing space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: SENTENCE_CHARS,
              window: { from: 0, to: 16 },
              states: { 17: "out" },
              pointers: [{ name: "i", index: 17 }],
              caption: "kept prefix vs the excluded space",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "17" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return s[:17]",
          body:
            'The slice is `"Hello how are you"`. Note the last line `return s`: if the sentence has fewer than `k` words, the loop ends without `k` ever hitting 0 and the whole sentence is returned.\n\nOnly two variables are used - O(n) time, O(1) extra space.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s[:17]",
              chars: true,
              values: RESULT_CHARS,
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "compare",
                6: "found",
                7: "found",
                8: "found",
                9: "compare",
                10: "found",
                11: "found",
                12: "found",
                13: "compare",
                14: "found",
                15: "found",
                16: "found",
              },
            },
            { kind: "answer", label: "return", value: '"Hello how are you"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
