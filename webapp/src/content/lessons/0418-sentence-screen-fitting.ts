import type { Lesson } from "../../lib/types";

export const sentenceScreenFitting: Lesson = {
  question: 418,
  statement:
    "Given a screen with `rows` rows and `cols` columns, and a `sentence` given as a list of words, fill the screen with the sentence repeated as many times as possible. Words are placed left to right in order, separated by single spaces, and wrap to the next row when the next word (plus its space) no longer fits. A word is never split across rows. Return how many complete copies of the sentence fit on the screen.",
  example: {
    input: 'rows = 2, cols = 8, sentence = ["hello", "world"]',
    output: "1",
    explanation:
      'Row 0 fits "hello" - adding " world" would need 11 columns in total. Row 1 fits "world". Exactly one full sentence lands on the screen.',
  },
  tags: ["String", "Dynamic Programming", "Simulation"],
  approaches: [
    {
      id: "word-simulation",
      name: "Word-by-word simulation",
      tagline: "Place one word at a time with a column counter, and restart the sentence whenever it ends.",
      time: "O(rows · cols)",
      space: "O(1)",
      pseudocode: [
        "n = len(sentence)",
        "idx, count = 0, 0          # next word, completed copies",
        "for each row:",
        "    used = 0               # columns used in this row",
        "    while True:",
        "        need = len(sentence[idx]) + (1 if used else 0)",
        "        if used + need > cols: break",
        "        used += need",
        "        idx += 1",
        "        if idx == n: idx, count = 0, count + 1",
        "return count",
      ],
      code: `def words_typing(sentence, rows, cols):
    n = len(sentence)
    idx, count = 0, 0
    for _ in range(rows):
        used = 0
        while True:
            need = len(sentence[idx]) + (1 if used else 0)
            if used + need > cols:
                break
            used += need
            idx += 1
            if idx == n:
                idx, count = 0, count + 1
    return count`,
      steps: [
        {
          title: "Row 0 starts empty",
          body:
            "`idx` is the next word to place, `count` is how many complete copies are done, and `used` is how many columns the current row already occupies.\n\nNothing has been placed yet: `idx = 0`, `count = 0`, `used = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              pointers: [{ name: "idx", index: 0 }],
            },
            {
              kind: "array",
              label: "row 0",
              chars: true,
              values: ["·", "·", "·", "·", "·", "·", "·", "·"],
              caption: "8 empty columns",
            },
            {
              kind: "vars",
              items: [
                { name: "idx", value: "0" },
                { name: "count", value: "0" },
                { name: "used", value: "0" },
              ],
            },
          ],
        },
        {
          title: "hello needs 5 columns",
          body:
            "First word of the row, so no space is needed: `need = len('hello') + 0 = 5`.\n\nAdd it to the columns already used: `used + need = 0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "active" },
              pointers: [{ name: "idx", index: 0 }],
            },
            { kind: "calc", label: "used + need", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "need", value: "5" },
                { name: "cols", value: "8" },
              ],
            },
          ],
        },
        {
          title: "5 ≤ 8 → place hello",
          body:
            "The sum fits in the 8-column row, so we commit the word: `used = 0 + 5 = 5` and `idx` advances to 1. Since `idx != n = 2`, no copy is complete yet.\n\nRow 0 now reads `hello`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row 0",
              chars: true,
              values: ["h", "e", "l", "l", "o", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              pointers: [{ name: "idx", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "5" },
                { name: "idx", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "world needs 6 columns",
          body:
            "`world` is not first in the row, so it also needs the separating space: `need = 1 + 5 = 6`.\n\nTotal columns for this word: `used + need = 5 + 6 = 11`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "idx", index: 1 }],
            },
            {
              kind: "array",
              label: "row 0",
              chars: true,
              values: ["h", "e", "l", "l", "o", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "calc", label: "used + need", left: "5", op: "+", right: "6", result: "11" },
          ],
        },
        {
          title: "11 > 8 → wrap to row 1",
          body:
            "`11` exceeds `cols = 8`, so the `if` fires and we `break` out of the row loop. `world` is not placed and `idx` stays 1.\n\nThe next row starts fresh with `used = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "used + need",
              left: "5",
              op: "+",
              right: "6",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 8 → does not fit",
            },
            {
              kind: "array",
              label: "row 0",
              chars: true,
              values: ["h", "e", "l", "l", "o", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1" },
                { name: "used", value: "0" },
                { name: "idx", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 1: world needs 5",
          body:
            "Fresh row, so no leading space: `need = len('world') = 5`. Compare: `used + need = 0 + 5 = 5 ≤ 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row 1",
              chars: true,
              values: ["·", "·", "·", "·", "·", "·", "·", "·"],
              caption: "fresh row",
            },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "idx", index: 1 }],
            },
            { kind: "calc", label: "used + need", left: "0", op: "+", right: "5", result: "5" },
          ],
        },
        {
          title: "Place world → used = 5",
          body: "It fits: `used = 0 + 5 = 5` and `idx` becomes 2.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row 1",
              chars: true,
              values: ["w", "o", "r", "l", "d", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "5" },
                { name: "idx", value: "2" },
              ],
            },
          ],
        },
        {
          title: "idx == n → count = 1",
          body:
            "`idx = 2` equals `n = 2`, so the whole sentence was placed: reset `idx = 0` and increment `count` to 1.\n\nOne complete copy of the sentence is on the screen; the next word to place is `hello` again.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "idx", value: "0", state: "active" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hello needs 6 more",
          body:
            "On row 1, `used = 5` already. `hello` needs a space plus its 5 letters: `need = 6`, so `used + need = 5 + 6 = 11`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "row 1",
              chars: true,
              values: ["w", "o", "r", "l", "d", "·", "·", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "active" },
              pointers: [{ name: "idx", index: 0 }],
            },
            { kind: "calc", label: "used + need", left: "5", op: "+", right: "6", result: "11" },
          ],
        },
        {
          title: "11 > 8 → break again",
          body:
            "Too wide again, so `break`. Row 1 was the last row - the outer loop has no more iterations left.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "used + need",
              left: "5",
              op: "+",
              right: "6",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 8 → break",
            },
            {
              kind: "vars",
              items: [
                { name: "rows left", value: "0" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return count = 1",
          body: "The simulation placed exactly one full sentence on the 2 × 8 screen.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one full sentence on 2 × 8" }],
        },
      ],
    },
    {
      id: "next-index-dp",
      name: "Precompute each row fill",
      tagline: "A row starting at word i always fills the same way - compute it once per i, then each row is O(1).",
      time: "O(n · cols + rows)",
      space: "O(n)",
      pseudocode: [
        "n = len(sentence)",
        "fits = [0] * n               # words per row from word i",
        "for i in range(n):",
        "    used, k = 0, i",
        "    while used + len(sentence[k]) + (1 if used else 0) <= cols:",
        "        used += len(sentence[k]) + (1 if used else 0)",
        "        k = (k + 1) % n",
        "        fits[i] += 1",
        "total, start = 0, 0",
        "for each row:",
        "    total += fits[start]",
        "    start = (start + fits[start]) % n",
        "return total // n",
      ],
      code: `def words_typing(sentence, rows, cols):
    n = len(sentence)
    fits = [0] * n
    for i in range(n):
        used, k = 0, i
        while used + len(sentence[k]) + (1 if used else 0) <= cols:
            used += len(sentence[k]) + (1 if used else 0)
            k = (k + 1) % n
            fits[i] += 1
    total, start = 0, 0
    for _ in range(rows):
        total += fits[start]
        start = (start + fits[start]) % n
    return total // n`,
      steps: [
        {
          title: "Precompute every row fill",
          body:
            "A row that starts at word `i` always packs the same words - so compute that once per starting word and store it in `fits[i]`.\n\nWith `n = 2` words there are just two starting points to prepare.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
            },
            { kind: "hash", label: "fits", entries: [], emptyHint: "to fill" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "cols", value: "8" },
              ],
            },
          ],
        },
        {
          title: "i = 0: hello needs 5",
          body:
            "Start at `hello` on an empty row: no space yet, so `need = 5` and `used + need = 0 + 5 = 5`. Since `5 ≤ 8`, the while condition holds.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "active" },
              pointers: [{ name: "k", index: 0 }],
            },
            { kind: "calc", label: "used + need", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "used", value: "0" },
                { name: "fits[0]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Place it → fits[0] = 1",
          body:
            "`used = 5`, `k` advances to 1 (wrapping with `% n`), and one word is counted: `fits[0] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "fits", entries: [{ key: "hello", value: "1 word", state: "new" }] },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "5" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next: world needs 6 more",
          body:
            "`world` needs its 5 letters plus a space: `need = 6`. Then `used + need = 5 + 6 = 11`, and `11 > 8` - the while condition fails here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "used + need", left: "5", op: "+", right: "6", result: "11" },
            { kind: "hash", label: "fits", entries: [{ key: "hello", value: "1 word" }] },
          ],
        },
        {
          title: "11 > 8 → fits[0] stays 1, i = 1",
          body:
            "The row from `hello` holds exactly one word. Now start the precomputation from `world`: `used = 0`, `k = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "used + need",
              left: "5",
              op: "+",
              right: "6",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 8 → stop this row",
            },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i = 1: world needs 5",
          body: "Start at `world` instead: `need = 5`, and `0 + 5 = 5 ≤ 8` - it fits too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "used + need", left: "0", op: "+", right: "5", result: "5" },
            { kind: "hash", label: "fits", entries: [{ key: "hello", value: "1 word" }] },
          ],
        },
        {
          title: "Place it → fits[1] = 1",
          body: "`used = 5`, `k` wraps back to 0, `fits[1] = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "fits",
              entries: [
                { key: "hello", value: "1 word" },
                { key: "world", value: "1 word", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "sentence",
              values: ["hello", "world"],
              states: { 1: "visited" },
              pointers: [{ name: "k", index: 0 }],
            },
          ],
        },
        {
          title: "hello next → 11 > 8, table done",
          body:
            "`hello` now needs a space too: `used + need = 5 + 6 = 11 > 8`, so the second row also holds exactly one word. The table is complete: `fits = [1, 1]`.\n\nEvery row of the screen now costs a single lookup.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "used + need", left: "5", op: "+", right: "6", result: "11" },
            {
              kind: "hash",
              label: "fits",
              entries: [
                { key: "hello", value: "1 word", state: "found" },
                { key: "world", value: "1 word", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 0: total = 1, start = 1",
          body:
            "Row 0 starts at word 0: `total += fits[0]` gives `0 + 1 = 1`. The next row starts at word `(0 + 1) % 2 = 1`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "total += fits[0]", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1" },
                { name: "start", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Row 1: total = 2, start = 0",
          body:
            "Row 1 starts at word 1: `total += fits[1]` gives `1 + 1 = 2`, and `start = (1 + 1) % 2 = 0`. The row loop is done.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "total += fits[1]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "found" },
                { name: "start", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 2 // 2 = 1",
          body:
            "`total = 2` words were placed and one sentence has `n = 2` words, so `total // n = 1` complete copies fit.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n · cols + rows) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "text-cursor",
      name: "Text cursor (modulo)",
      tagline: "Glue the sentence into one long text and move a cursor cols cells per row, snapping back to a word boundary.",
      time: "O(chars + rows)",
      space: "O(chars)",
      pseudocode: [
        'text = " ".join(sentence) + " "   # every word ends with a space',
        "L = len(text)",
        "pos = 0                           # cursor in the endless repetition",
        "for each row:",
        "    pos += cols                   # greedily fill the row",
        '    if text[pos % L] == " ":',
        "        pos += 1                  # row ended exactly at a space",
        "    else:",
        '        while pos > 0 and text[(pos - 1) % L] != " ":',
        "            pos -= 1              # back up to just after a space",
        "return pos // L",
      ],
      code: `def words_typing(sentence, rows, cols):
    text = " ".join(sentence) + " "
    L = len(text)
    pos = 0
    for _ in range(rows):
        pos += cols
        if text[pos % L] == " ":
            pos += 1
        else:
            while pos > 0 and text[(pos - 1) % L] != " ":
                pos -= 1
    return pos // L`,
      steps: [
        {
          title: "Glue the sentence into one text",
          body:
            'Join the words with single spaces and append one trailing space: `"hello world "`, so `L = 12`. Now imagine this text repeating forever - laying words on a row is just moving a cursor through it.\n\nThe trailing space means every word ends with a space, so the cursor can always stop right after one.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              pointers: [{ name: "pos", index: 0 }],
              caption: "␣ = space · the text repeats forever",
            },
            {
              kind: "vars",
              items: [
                { name: "L", value: "12" },
                { name: "pos", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Row 0: pos = 0 + 8 = 8",
          body: "Filling 8 columns of a row just adds 8 to the cursor: `pos = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              pointers: [{ name: "pos", index: 8 }],
            },
          ],
        },
        {
          title: "text[8 % 12] = 'r' - not a space",
          body:
            "The cursor landed in the middle of `world`: index 8 holds `r`. A word cannot be cut, so the cursor must back up to the previous space.\n\nCompute the position first: `8 % 12 = 8`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "pos % L", left: "8", op: "%", right: "12", result: "8" },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              states: { 8: "active" },
              pointers: [{ name: "pos", index: 8 }],
            },
            {
              kind: "vars",
              items: [{ name: "text[8]", value: "'r'", state: "muted" }],
            },
          ],
        },
        {
          title: "Back up to after the space: pos = 6",
          body:
            "Walk left while the previous character is not a space: 8 → 7 (`text[7] = 'o'`) → 6 (`text[6] = 'w'`), then stop because `text[5] = ' '`.\n\n`pos = 6` points at `world`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              states: { 5: "found", 6: "active", 7: "visited", 8: "visited" },
              pointers: [{ name: "pos", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "6", state: "active" },
                { name: "stopped at", value: "text[5] = ' '" },
              ],
            },
          ],
        },
        {
          title: "Row 1: pos = 6 + 8 = 14",
          body: "Next row adds another 8 columns: `pos = 14`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "8", result: "14" },
            {
              kind: "vars",
              items: [{ name: "pos", value: "14" }],
            },
          ],
        },
        {
          title: "14 % 12 = 2 → text[2] = 'l'",
          body:
            "The cursor lives in the endless repetition, so take `14 % 12 = 2`. Position 2 holds `l` - still not a space, so back up again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "pos % L", left: "14", op: "%", right: "12", result: "2" },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              states: { 2: "active", 6: "visited" },
              pointers: [{ name: "pos % L", index: 2 }],
            },
          ],
        },
        {
          title: "Back up: 14 → 13 → 12",
          body:
            "Check the character just before the cursor, always modulo `L`: `text[13 % 12] = text[1] = 'e'` → 13; `text[12 % 12] = text[0] = 'h'` → 12; `text[11] = ' '` → stop.\n\n`pos = 12` is exactly one full text length.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", "␣", "w", "o", "r", "l", "d", "␣"],
              states: { 0: "visited", 1: "visited", 11: "found" },
              caption: "pos = 12 wraps to the start of the next copy",
            },
            {
              kind: "vars",
              items: [{ name: "pos", value: "12", state: "active" }],
            },
          ],
        },
        {
          title: "Return 12 // 12 = 1",
          body:
            "The cursor advanced 12 character-steps - exactly one full text - so `pos // L = 12 // 12 = 1` complete sentences fit.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "12", op: "//", right: "12", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(chars + rows) time · O(chars) space" },
          ],
        },
      ],
    },
  ],
};
