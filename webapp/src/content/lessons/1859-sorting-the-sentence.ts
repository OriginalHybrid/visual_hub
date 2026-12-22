import type { Lesson } from "../../lib/types";

export const sortingTheSentence: Lesson = {
  question: 1859,
  statement:
    "A sentence is a list of words separated by single spaces, and every word ends with a single digit `1`-`9` that marks its position in the original sentence. Given the shuffled sentence `s`, return the words in their original order, digits removed, joined by single spaces.",
  example: {
    input: 's = "is2 sentence4 This1 a3"',
    output: '"This is a sentence"',
    explanation:
      "This1 is position 1, is2 is position 2, a3 is position 3 and sentence4 is position 4.",
  },
  tags: ["String", "Sorting"],
  approaches: [
    {
      id: "scan-each-position",
      name: "Scan for each position",
      tagline: "For position 1, 2, 3, ... search every word for the one ending in that digit.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()",
        "ordered = []",
        "for pos in 1 .. len(words):",
        "    for word in words:",
        "        if word[-1] == str(pos):",
        "            ordered.append(word[:-1])",
        'return " ".join(ordered)',
      ],
      code: `def sort_sentence(s):
    words = s.split()
    ordered = []
    for pos in range(1, len(words) + 1):
        for word in words:
            if word[-1] == str(pos):
                ordered.append(word[:-1])
    return " ".join(ordered)`,
      steps: [
        {
          title: "Split into four words",
          body:
            '`s.split()` cuts the sentence at every space: `["is2", "sentence4", "This1", "a3"]`. The digit at the end of a word is its original position: is2 wants 2, sentence4 wants 4, This1 wants 1, a3 wants 3.\n\nSo the outer loop will ask for positions 1, 2, 3 and 4 in order, and each time we scan the whole list for the matching word.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              caption: "each word carries its own position digit",
            },
            {
              kind: "vars",
              items: [
                { name: "positions to fill", value: "1, 2, 3, 4" },
                { name: "ordered", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "pos = 1 · is2 ends in 2",
          body:
            "The first position we need is 1. Check the first word: `is2` ends in 2, and `2 ≠ 1`.\n\nIt cannot be the word for position 1, so the inner loop moves to the next word.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1" },
                { name: "word", value: "is2" },
                { name: "digit", value: "2" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pos = 1 · This1 ends in 1",
          body:
            "Keep scanning: `sentence4` ends in 4, also not 1. Then `This1` ends in 1 - exactly the position we need, so `word[-1] == str(pos)` is true.\n\nThe two compared values are shown in the chips: the word's digit 1 and pos 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1" },
                { name: "word", value: "This1" },
                { name: "digit", value: "1" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append This",
          body:
            'The condition held, so `word[:-1]` - the word without its digit - is appended to `ordered`: `ordered = ["This"]`.\n\nPosition 1 is done. The outer loop moves on to pos = 2.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "ordered", value: '["This"]' }] },
          ],
        },
        {
          title: "pos = 2 · is2 matches",
          body:
            "Now pos = 2 and the scan restarts at the beginning. `is2` ends in 2, and `2 == 2`, so it is the word for position 2.\n\nThis1 is already placed - that is why it is dashed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "found", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "2" },
                { name: "digit", value: "2" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append is",
          body:
            'Add "is" after "This": `ordered = ["This", "is"]`. The result array keeps growing one position at a time.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "pos = 3 · a3 matches",
          body:
            "Scan for a word ending in 3: is2 (2), sentence4 (4), This1 (1) - none - then `a3` ends in 3.\n\nThe match is highlighted at index 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "3" },
                { name: "digit", value: "3" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append a",
          body: '`ordered = ["This", "is", "a"]`. Only position 4 is left.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "pos = 4 · sentence4 matches",
          body:
            "For the last position, the scan finds `sentence4` at index 1 (is2 ends in 2, so it is skipped first).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "out", 1: "found", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "4" },
                { name: "digit", value: "4" },
                { name: "match", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append sentence",
          body:
            'All four slots are filled: `ordered = ["This", "is", "a", "sentence"]`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Join → This is a sentence",
          body:
            'The last line joins the words with single spaces: `"This is a sentence"`.\n\nIt is correct, but every position rescanned the whole list - that is the O(n²) part this approach pays for its simplicity.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"This is a sentence"',
            },
          ],
        },
      ],
    },
    {
      id: "sort-by-digit",
      name: "Sort by trailing digit",
      tagline: "The digit is the position - and single digits sort in numeric order, so just sort the words by their last character.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()",
        "keys = last character of each word",
        "sort words by keys",
        "strip the digit from every word",
        'return " ".join(words)',
      ],
      code: `def sort_sentence(s):
    words = s.split()
    words.sort(key=lambda w: w[-1])
    stripped = [w[:-1] for w in words]
    return " ".join(stripped)`,
      steps: [
        {
          title: "Split into words",
          body:
            'Start from the same split: `["is2", "sentence4", "This1", "a3"]`. Each word hides its destination in its final character.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Read the sort key",
          body:
            "The key is simply the last character of each word: 2, 4, 1, 3. The small label under each cell shows it.\n\nSorting these keys will put the words in sentence order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              indexLabels: ["2", "4", "1", "3"],
              caption: "small number = sort key (the trailing digit)",
            },
            {
              kind: "vars",
              items: [{ name: "keys", value: '["2", "4", "1", "3"]' }],
            },
          ],
        },
        {
          title: "Order the keys",
          body:
            "Every key is a single digit, so string order and number order agree: `'1' < '2' < '3' < '4'`.\n\nSorting gives 1, 2, 3, 4 - the positions of the sentence, in order.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted keys",
              values: ["1", "2", "3", "4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Reorder the words",
          body:
            'Python sorts the words using those keys: `["This1", "is2", "a3", "sentence4"]`.\n\nNow the words sit in the right order - only the digits are still attached.',
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words after sort",
              values: ["This1", "is2", "a3", "sentence4"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Strip the digits",
          body:
            'A list comprehension keeps `w[:-1]` for each word, dropping the final character: `["This", "is", "a", "sentence"]`.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stripped",
              values: ["This", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Join → This is a sentence",
          body:
            "One join with spaces produces the answer. Sorting costs O(n log n) comparisons, which is already fast - but we can skip sorting entirely.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"This is a sentence"',
            },
          ],
        },
      ],
    },
    {
      id: "place-by-index",
      name: "Place each word by index",
      tagline: "The digit tells you exactly where the word goes - write it straight into that slot and skip sorting entirely.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = s.split()",
        'ordered = [""] * len(words)',
        "for word in words:",
        "    pos = int(word[-1]) - 1",
        "    ordered[pos] = word[:-1]",
        'return " ".join(ordered)',
      ],
      code: `def sort_sentence(s):
    words = s.split()
    ordered = [""] * len(words)
    for word in words:
        pos = int(word[-1]) - 1
        ordered[pos] = word[:-1]
    return " ".join(ordered)`,
      steps: [
        {
          title: "Split into words",
          body:
            '`["is2", "sentence4", "This1", "a3"]` - four words, so four slots are needed in the answer.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
            },
          ],
        },
        {
          title: "Create four empty slots",
          body:
            '`ordered = [""] * 4` reserves the space. Slot 0 will hold the word for position 1, slot 1 the word for position 2, and so on - the digit is 1-based, Python indexes are 0-based.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["", "", "", ""],
              caption: "slot i ← word whose digit is i + 1",
            },
          ],
        },
        {
          title: "is2 → pos = 2 − 1",
          body:
            "Take the first word, `is2`. Its digit is 2, so the target index is `2 - 1 = 1`.\n\nComputing the index first is the whole trick - it is the exact slot the word belongs to.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "calc",
              label: "pos = int(word[-1]) − 1",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Write is into slot 1",
          body:
            '`ordered[1] = "is"`. The second slot is filled, the first one is still empty.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["", "is", "", ""],
              states: { 1: "found" },
              pointers: [{ name: "pos", index: 1 }],
            },
          ],
        },
        {
          title: "sentence4 → pos = 4 − 1",
          body:
            "Next word `sentence4` has digit 4: `4 - 1 = 3`, the last slot.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            {
              kind: "calc",
              label: "pos = int(word[-1]) − 1",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
            },
          ],
        },
        {
          title: "Write sentence into slot 3",
          body: '`ordered[3] = "sentence"`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["", "is", "", "sentence"],
              states: { 1: "found", 3: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
          ],
        },
        {
          title: "This1 → pos = 1 − 1",
          body:
            "`This1` has digit 1: `1 - 1 = 0` - the very first slot.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "word", index: 2 }],
            },
            {
              kind: "calc",
              label: "pos = int(word[-1]) − 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
            },
          ],
        },
        {
          title: "Write This into slot 0",
          body: '`ordered[0] = "This"`. Three slots are filled now.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "", "sentence"],
              states: { 0: "found", 1: "found", 3: "found" },
              pointers: [{ name: "pos", index: 0 }],
            },
          ],
        },
        {
          title: "a3 → pos = 3 − 1",
          body:
            "The last word `a3` has digit 3: `3 - 1 = 2`, the only slot still empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["is2", "sentence4", "This1", "a3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "word", index: 3 }],
            },
            {
              kind: "calc",
              label: "pos = int(word[-1]) − 1",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "Write a into slot 2",
          body: '`ordered[2] = "a"`. Every slot is filled after a single pass over the words.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "pos", index: 2 }],
            },
          ],
        },
        {
          title: "Join → This is a sentence",
          body:
            'Joining the slots gives `"This is a sentence"`.\n\nEach word is read once and written once, so this is O(n) - the optimal approach.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["This", "is", "a", "sentence"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"This is a sentence"',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
