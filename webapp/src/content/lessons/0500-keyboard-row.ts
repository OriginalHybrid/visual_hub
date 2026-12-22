import type { Lesson } from "../../lib/types";

export const keyboardRow: Lesson = {
  question: 500,
  statement:
    "Given an array of strings `words`, return the words that can be typed using letters that all sit on one row of the American keyboard: `qwertyuiop` (top), `asdfghjkl` (middle) or `zxcvbnm` (bottom). Matching is case-insensitive.",
  example: {
    input: 'words = ["Hello","Alaska","Dad","Peace"]',
    output: '["Alaska","Dad"]',
    explanation:
      '"Alaska" (a, l, s, k) and "Dad" (d, a) use only the middle row; "Hello" mixes h from the middle row with e, l, o from the top, and "Peace" mixes p, e from the top with a and c.',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "try-every-row",
      name: "Try every row",
      tagline: "For each word, test all three keyboard rows with all(...) and keep the word if one row contains every letter.",
      time: "O(n · L)",
      space: "O(1)",
      pseudocode: [
        "rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']",
        "result = []",
        "for word in words:",
        "    for row in rows:",
        "        if every letter of word (lowercased) is in row:",
        "            result.append(word); break",
        "return result",
      ],
      code: `def find_words(words):
    rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
    result = []
    for word in words:
        for row in rows:
            if all(ch.lower() in row for ch in word):
                result.append(word)
                break
    return result`,
      steps: [
        {
          title: "Three rows, four words",
          body:
            "The American keyboard has three letter rows. A word qualifies when every letter comes from a single row - case does not matter.\n\nEach word is tested against the rows in order, top to bottom.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row 1 (top)",
              chars: true,
              values: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
            },
            {
              kind: "array",
              label: "row 2 (middle)",
              chars: true,
              values: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
            },
            {
              kind: "array",
              label: "row 3 (bottom)",
              chars: true,
              values: ["z", "x", "c", "v", "b", "n", "m"],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Hello vs row 1",
          body:
            "Letters are lowercased on the fly and tested left to right: `h` is not in `qwertyuiop`, so `all(...)` is already False - the remaining letters are never checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: '"Hello" against row 1',
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "out", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "qwertyuiop" },
                { name: "'h' in row", value: "False", state: "muted" },
                { name: "all(...)", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Hello vs rows 2 and 3 → reject",
          body:
            "Row 2 contains `h`, but not `e` (`asdfghjkl`). Row 3 does not even contain `h` (`zxcvbnm`).\n\nNo row holds every letter, so Hello is dropped and `result` stays empty.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: '"Hello" against row 2',
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "found", 1: "out", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "array",
              label: '"Hello" against row 3',
              chars: true,
              values: ["H", "e", "l", "l", "o"],
              states: { 0: "out", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Alaska vs row 1",
          body: "The first letter `a` is not in the top row, so this row fails immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: '"Alaska" against row 1',
              chars: true,
              values: ["A", "l", "a", "s", "k", "a"],
              states: { 0: "out", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "row", value: "qwertyuiop" }, { name: "all(...)", value: "False" }] },
          ],
        },
        {
          title: "Alaska vs row 2 → keep",
          body:
            "Every letter - a, l, a, s, k, a - is in `asdfghjkl`, so `all(...)` is True. The word is appended and `break` stops the row loop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: '"Alaska" against row 2',
              chars: true,
              values: ["A", "l", "a", "s", "k", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "all(...)", value: "True", state: "found" },
                { name: "result", value: "['Alaska']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Dad: row 1 fails, row 2 keeps",
          body:
            "`d` is not in the top row, so row 1 is skipped. The middle row contains d, a, d - Dad is appended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: '"Dad" against row 2',
              chars: true,
              values: ["D", "a", "d"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 1 check", value: "'d' ∉ → False", state: "muted" },
                { name: "result", value: "['Alaska', 'Dad']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Peace vs all rows → reject",
          body:
            "Row 1 accepts `p` and `e` but not `a`. Row 2 has no `p`, and row 3 has no `p` either.\n\nPeace is dropped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: '"Peace" against row 1',
              chars: true,
              values: ["P", "e", "a", "c", "e"],
              states: { 0: "found", 1: "found", 2: "out", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "row 2", value: "'p' ∉ → False" },
                { name: "row 3", value: "'p' ∉ → False" },
                { name: "result", value: "['Alaska', 'Dad']" },
              ],
            },
          ],
        },
        {
          title: "Return ['Alaska', 'Dad']",
          body:
            "The loop ends and `result` holds exactly the single-row words.\n\nEach word is checked against at most 3 rows, so the time is O(total letters) and the extra space is O(1) besides the output.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "['Alaska', 'Dad']", sub: "Alaska uses a, l, s, k · Dad uses d, a - all middle row" },
          ],
        },
      ],
    },
    {
      id: "row-index-map",
      name: "Letter → row index",
      tagline: "Build one dictionary mapping every letter to its row index, then keep a word iff all its letters map to the same index.",
      time: "O(n · L)",
      space: "O(1)",
      pseudocode: [
        "rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']",
        "row_of = {}                       # letter -> row index",
        "for i, row in enumerate(rows):",
        "    for ch in row: row_of[ch] = i",
        "result = []",
        "for word in words:",
        "    indices = {row_of[ch.lower()] for ch in word}",
        "    if len(indices) == 1:",
        "        result.append(word)",
        "return result",
      ],
      code: `def find_words(words):
    rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
    row_of = {}
    for i, row in enumerate(rows):
        for ch in row:
            row_of[ch] = i
    result = []
    for word in words:
        indices = {row_of[ch.lower()] for ch in word}
        if len(indices) == 1:
            result.append(word)
    return result`,
      steps: [
        {
          title: "Map every letter to its row index",
          body:
            "Build one dictionary once: each letter of `qwertyuiop` → 0, `asdfghjkl` → 1, `zxcvbnm` → 2. A word is valid exactly when all of its letters map to the same index.\n\nNo row string is ever scanned again after this.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "row 0",
              chars: true,
              values: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
            },
            {
              kind: "array",
              label: "row 1",
              chars: true,
              values: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
            },
            {
              kind: "array",
              label: "row 2",
              chars: true,
              values: ["z", "x", "c", "v", "b", "n", "m"],
            },
            { kind: "vars", items: [{ name: "row_of", value: "26 letters → 0, 1 or 2" }] },
          ],
        },
        {
          title: "Hello → indices {0, 1} → reject",
          body:
            "Hello gives h→1, e→0, l→1, o→0. The set of indices is `{0, 1}`: two different rows, so `len(indices) == 1` is False and the word is dropped.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "row_of for hello",
              entries: [
                { key: "h", value: "1", state: "active" },
                { key: "e", value: "0" },
                { key: "l", value: "1" },
                { key: "o", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "indices", value: "{0, 1}" },
                { name: "len(indices)", value: "2 ≠ 1 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Alaska → {1} → keep",
          body:
            "a→1, l→1, s→1, k→1. The set is `{1}` - a single row - so the word is appended.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "row_of for alaska",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "l", value: "1", state: "found" },
                { key: "s", value: "1", state: "found" },
                { key: "k", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "indices", value: "{1}", state: "found" },
                { name: "result", value: "['Alaska']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Dad → {1} → keep",
          body: "d→1, a→1. Again one index, so Dad joins the result.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "row_of for dad",
              entries: [
                { key: "d", value: "1", state: "found" },
                { key: "a", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "indices", value: "{1}", state: "found" },
                { name: "result", value: "['Alaska', 'Dad']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Peace → {0, 1, 2} → reject",
          body:
            "p→0, e→0, a→1, c→2 - three different rows, so the word is dropped.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "row_of for peace",
              entries: [
                { key: "p", value: "0" },
                { key: "e", value: "0" },
                { key: "a", value: "1" },
                { key: "c", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "indices", value: "{0, 1, 2}" },
                { name: "len(indices)", value: "3 ≠ 1 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return ['Alaska', 'Dad']",
          body:
            "Every word costs one pass to collect its indices, so the time is O(total letters). `row_of` holds 26 entries - O(1) space.\n\nThe work per letter is a single dictionary lookup instead of a scan through a row string.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "['Alaska', 'Dad']", sub: "one hash lookup per letter" },
          ],
        },
      ],
    },
    {
      id: "set-of-rows",
      name: "Set of keyboard rows",
      tagline: "Turn each row into a set and keep a word when its letter set is a subset of one of them.",
      time: "O(n · L)",
      space: "O(1)",
      pseudocode: [
        "rows = [set('qwertyuiop'), set('asdfghjkl'), set('zxcvbnm')]",
        "result = []",
        "for word in words:",
        "    letters = set(word.lower())",
        "    if any(letters <= row for row in rows):",
        "        result.append(word)",
        "return result",
      ],
      code: `def find_words(words):
    rows = [set('qwertyuiop'), set('asdfghjkl'), set('zxcvbnm')]
    result = []
    for word in words:
        letters = set(word.lower())
        if any(letters <= row for row in rows):
            result.append(word)
    return result`,
      steps: [
        {
          title: "Turn each row into a set",
          body:
            "A set answers \"is this letter in the row?\" in O(1) and, more importantly, supports subset tests: `letters <= row` is True when every letter of the word is in that row.\n\nDuplicates in the word collapse for free - `Alaska` becomes `{a, l, s, k}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row 1",
              chars: true,
              values: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
              caption: "as a set: order and duplicates no longer matter",
            },
            {
              kind: "array",
              label: "row 2",
              chars: true,
              values: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
            },
            {
              kind: "array",
              label: "row 3",
              chars: true,
              values: ["z", "x", "c", "v", "b", "n", "m"],
            },
          ],
        },
        {
          title: "Hello → {h, e, l, o} vs row 1",
          body:
            "The word set is `{h, e, l, o}`. Row 1 = `{q, …, p}` does not contain `h`, so the subset test is False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "letters of hello",
              entries: [
                { key: "h", value: "∉ row 1", state: "muted" },
                { key: "e", value: "∈", state: "found" },
                { key: "l", value: "∈", state: "found" },
                { key: "o", value: "∈", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "{h,e,l,o} <= row 1", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Hello vs rows 2 and 3 → reject",
          body:
            "Row 2 lacks `e`, row 3 lacks `h`. No row is a superset, so Hello is dropped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "letters of hello",
              entries: [
                { key: "h", value: "∈ row 2", state: "found" },
                { key: "e", value: "∉ row 2", state: "muted" },
                { key: "l", value: "∈ row 2", state: "found" },
                { key: "o", value: "∉ row 2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 3", value: "h ∉ → False", state: "muted" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Alaska → {a, l, s, k} vs rows",
          body:
            "Row 1 lacks `a`. Row 2 = `{a, s, d, f, g, h, j, k, l}` contains all four letters → subset True, so Alaska is appended.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "letters of alaska vs row 2",
              entries: [
                { key: "a", value: "∈", state: "found" },
                { key: "l", value: "∈", state: "found" },
                { key: "s", value: "∈", state: "found" },
                { key: "k", value: "∈", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 1", value: "a ∉ → False", state: "muted" },
                { name: "row 2", value: "⊆ → True", state: "found" },
                { name: "result", value: "['Alaska']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Dad → {d, a} vs rows",
          body:
            "Row 1 lacks `d`, but row 2 contains both `d` and `a` → True. Dad is appended.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "letters of dad vs row 2",
              entries: [
                { key: "d", value: "∈", state: "found" },
                { key: "a", value: "∈", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 1", value: "d ∉ → False", state: "muted" },
                { name: "result", value: "['Alaska', 'Dad']", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Peace → {p, e, a, c} → reject",
          body:
            "Row 1 lacks `a`, rows 2 and 3 lack `p`. No subset holds, so Peace is dropped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "letters of peace",
              entries: [
                { key: "p", value: "∉ row 2", state: "muted" },
                { key: "e", value: "∈ row 1", state: "found" },
                { key: "a", value: "∉ row 1", state: "muted" },
                { key: "c", value: "∉ row 1", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row 2", value: "p ∉ → False", state: "muted" },
                { name: "row 3", value: "p ∉ → False", state: "muted" },
                { name: "result", value: "['Alaska', 'Dad']" },
              ],
            },
          ],
        },
        {
          title: "Return ['Alaska', 'Dad']",
          body:
            "Each word builds one set and runs at most three subset tests - O(total letters) time, O(1) extra space for the three fixed row sets.\n\nThe subset test reads like the definition of the problem: every letter of the word must belong to one row.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "['Alaska', 'Dad']", sub: "letters ⊆ one keyboard row" },
          ],
        },
      ],
    },
  ],
};
