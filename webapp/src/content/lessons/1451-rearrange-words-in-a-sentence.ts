import type { Lesson } from "../../lib/types";

export const rearrangeWordsInASentence: Lesson = {
  question: 1451,
  statement:
    "Given a sentence `text` whose first letter is uppercase and whose words are separated by single spaces, rearrange the words in increasing order of length. Words of equal length keep their original order. Return the sentence in the same format: first letter uppercase, all other letters lowercase.",
  example: {
    input: 'text = "Leetcode is cool"',
    output: '"Is cool leetcode"',
    explanation:
      'The words have lengths 8, 2 and 4: `is` (2) comes first, then `cool` (4), then `Leetcode` (8). Only the new first word is capitalized.',
  },
  tags: ["String", "Sorting"],
  approaches: [
    {
      id: "bubble-by-length",
      name: "Bubble sort by length",
      tagline: "Compare neighbouring words and swap only when the left one is strictly longer.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "words = text.split()",
        "for i in range(len(words)):",
        "    for j in range(len(words) - 1 - i):",
        "        if len(words[j]) > len(words[j + 1]):",
        "            words[j], words[j + 1] = words[j + 1], words[j]",
        'return " ".join(words).capitalize()',
      ],
      code: `def arrange_words(text):
    words = text.split()
    for i in range(len(words)):
        for j in range(len(words) - 1 - i):
            if len(words[j]) > len(words[j + 1]):
                words[j], words[j + 1] = words[j + 1], words[j]
    return " ".join(words).capitalize()`,
      steps: [
        {
          title: "Split into words",
          body:
            "`text.split()` gives `[Leetcode, is, cool]`. The number under each word is its length: 8, 2, 4.\n\nBubble sort will compare neighbours and swap them whenever the left word is longer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              caption: "length under each word",
            },
          ],
        },
        {
          title: "Compare 8 > 2",
          body:
            "The inner loop starts at `j = 0`: compare `Leetcode` (8) with `is` (2).\n\nFirst compute the comparison: `8 > 2` is True, so the two words are out of order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "j+1", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "left word is longer → swap",
            },
          ],
        },
        {
          title: "Swap → is goes first",
          body:
            "`words[j], words[j + 1] = words[j + 1], words[j]` exchanges the pair: `[is, Leetcode, cool]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is", "Leetcode", "cool"],
              indexLabels: [2, 8, 4],
              states: { 0: "found", 1: "active" },
            },
          ],
        },
        {
          title: "Compare 8 > 4",
          body:
            "`j = 1`: now `Leetcode` (8) stands next to `cool` (4). `8 > 4` is True again → swap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is", "Leetcode", "cool"],
              indexLabels: [2, 8, 4],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "j", index: 1 },
                { name: "j+1", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "left word is longer → swap",
            },
          ],
        },
        {
          title: "Swap → [is, cool, Leetcode]",
          body:
            "After one full pass the longest word has bubbled to the end: `[is, cool, Leetcode]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is", "cool", "Leetcode"],
              indexLabels: [2, 4, 8],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Pass 2: compare 2 > 4",
          body:
            "`i = 1`, so `j` only runs up to `len(words) - 1 - i = 1` - the last word is already final.\n\n`2 > 4` is False, no swap. Note the strict `>`: equal-length words never swap, so their original order survives.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is", "cool", "Leetcode"],
              indexLabels: [2, 4, 8],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0 },
                { name: "j+1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "Join and capitalize",
          body:
            "`' '.join(words)` rebuilds `is cool Leetcode`, then `.capitalize()` uppercases the first letter and lowercases the rest: `Is cool leetcode`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "joined", value: "is cool Leetcode" },
                { name: "capitalized", value: "Is cool leetcode", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return Is cool leetcode",
          body:
            "Bubble sort needs O(n²) comparisons. It works, but it does far more comparisons than necessary - the next approaches fix that.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Is cool leetcode",
              sub: "words ordered by length, ties untouched",
            },
          ],
        },
      ],
    },
    {
      id: "stable-sort",
      name: "Stable sort by length",
      tagline: "Python's sort is stable, so key=len orders by length and keeps ties in place for free.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "words = text.split()",
        "words.sort(key=len)",
        'return " ".join(words).capitalize()',
      ],
      code: `def arrange_words(text):
    words = text.split()
    words.sort(key=len)
    return " ".join(words).capitalize()`,
      steps: [
        {
          title: "Split into words",
          body:
            "`[Leetcode, is, cool]` with lengths 8, 2, 4. Sorting by length should put them in the order 2, 4, 8.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              caption: "length under each word",
            },
          ],
        },
        {
          title: "key=len: compare by length",
          body:
            "`key=len` tells the sort to look only at each word's length - the words themselves are never compared alphabetically.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "key(Leetcode)", value: "8" },
                { name: "key(is)", value: "2" },
                { name: "key(cool)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Stable: ties keep their order",
          body:
            "Python's sort is stable: words with the same length come out in their original relative order.\n\nFor example `Keep calm` (both length 4) stays `Keep calm`, never `calm Keep`. No tie-breaker code needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "equal lengths",
              values: ["Keep", "calm"],
              indexLabels: [4, 4],
              caption: "same length → original order kept",
            },
          ],
        },
        {
          title: "Sorted: [is, cool, Leetcode]",
          body:
            "Lengths 2, 4, 8. The array below shows the new order, with each length underneath again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is", "cool", "Leetcode"],
              indexLabels: [2, 4, 8],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Join the words",
          body: "`' '.join(words)` puts single spaces back: `is cool Leetcode`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [{ name: "joined", value: "is cool Leetcode" }],
            },
          ],
        },
        {
          title: "Capitalize → return",
          body:
            "`.capitalize()` makes the first character upper and everything else lower, which is exactly the required format: `Is cool leetcode`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Is cool leetcode",
              sub: "O(n log n) time · the stable sort does the tie-breaking",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-by-length",
      name: "Bucket by length",
      tagline: "Group words into buckets keyed by length, then read the buckets from shortest to longest.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "buckets = {}",
        "for word in text.split():",
        "    buckets.setdefault(len(word), []).append(word)",
        "result = []",
        "for length in sorted(buckets):",
        "    result.extend(buckets[length])",
        'return " ".join(result).capitalize()',
      ],
      code: `def arrange_words(text):
    buckets = {}
    for word in text.split():
        buckets.setdefault(len(word), []).append(word)
    result = []
    for length in sorted(buckets):
        result.extend(buckets[length])
    return " ".join(result).capitalize()`,
      steps: [
        {
          title: "Lengths are bucket keys",
          body:
            "A word's length is a small integer, so we can group words by it: bucket 2, bucket 4, bucket 8.\n\nEach word is appended to its bucket, so words inside a bucket stay in their original order for free.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
            },
            { kind: "hash", label: "buckets", entries: [], emptyHint: "empty to start" },
          ],
        },
        {
          title: "Leetcode → bucket 8",
          body:
            "Take the first word, `Leetcode`, compute its length 8 and append it to bucket 8. `setdefault` creates the list on first use.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [{ key: "8", value: "Leetcode", state: "new" }],
            },
          ],
        },
        {
          title: "is → bucket 2",
          body: "`is` has length 2: a brand-new bucket appears.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "8", value: "Leetcode" },
                { key: "2", value: "is", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cool → bucket 4",
          body: "`cool` has length 4. Now every word lives in exactly one bucket.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["Leetcode", "is", "cool"],
              indexLabels: [8, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "word", index: 2 }],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "8", value: "Leetcode" },
                { key: "2", value: "is" },
                { key: "4", value: "cool", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Walk the lengths in order",
          body:
            "`sorted(buckets)` gives the keys `[2, 4, 8]` - increasing length, exactly what the answer needs. There are at most as many keys as the longest word's length.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "2", value: "is", state: "active" },
                { key: "4", value: "cool", state: "active" },
                { key: "8", value: "Leetcode", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "sorted keys", value: "[2, 4, 8]" }] },
          ],
        },
        {
          title: "Extend result bucket by bucket",
          body:
            "For each length, `result.extend(bucket)` appends all its words: `is`, then `cool`, then `Leetcode`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["is", "cool", "Leetcode"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "2", value: "is", state: "found" },
                { key: "4", value: "cool", state: "found" },
                { key: "8", value: "Leetcode", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Join and capitalize → return",
          body:
            "`' '.join(result).capitalize()` gives `Is cool leetcode`. Every word is read once and each bucket is touched once: O(n) time.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Is cool leetcode",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
