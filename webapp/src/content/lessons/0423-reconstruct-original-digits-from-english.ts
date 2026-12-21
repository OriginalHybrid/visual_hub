import type { Lesson } from "../../lib/types";

export const reconstructOriginalDigits: Lesson = {
  question: 423,
  statement:
    "Given a string `s` that contains the English words for digits 0-9 scrambled together, return the digits in ascending order as a string. Every word (`\"zero\"`, `\"one\"`, ..., `\"nine\"`) appears in full, but its letters can be mixed with the letters of other words.",
  example: {
    input: 's = "owoztneoer"',
    output: '"012"',
    explanation: 'The letters are exactly "zero" + "one" + "two", so the hidden digits are 0, 1 and 2.',
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Try each digit as many times as its word fits, and undo when the search dead-ends.",
      time: "Exponential worst case",
      space: "O(n) recursion",
      pseudocode: [
        "count = Counter(s)",
        "def search(digit, picked):",
        "    if digit == 10:",
        "        return picked if count is empty else None",
        "    word = Counter(WORDS[digit])",
        "    for times in most..0:",
        "        count -= word * times",
        "        found = search(digit + 1, picked + [digit] * times)",
        "        count += word * times        # undo on failure",
        "        if found: return found",
        "    return None",
        "return sorted(search(0, []))",
      ],
      code: `from collections import Counter

WORDS = "zero one two three four five six seven eight nine".split()

def original_digits(s):
    count = Counter(s)

    def search(digit, picked):
        if digit == 10:
            return picked if not +count else None
        word = Counter(WORDS[digit])
        for times in range(min(count[c] // word[c] for c in word), -1, -1):
            used = {c: word[c] * times for c in word}
            count.subtract(used)
            found = search(digit + 1, picked + [digit] * times)
            count.update(used)
            if found is not None:
                return found
        return None

    return "".join(map(str, sorted(search(0, []))))`,
      steps: [
        {
          title: "Count the scrambled letters",
          body:
            "Every digit contributes the letters of its English word, shuffled together. `\"owoztneoer\"` has 10 letters - exactly `zero` + `one` + `two` - but nothing tells us which letter belongs to which word.\n\nSo first count every letter, then let a search try digit `0`, digit `1`, ... and decide how many copies of each word fit.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "w", "o", "z", "t", "n", "e", "o", "e", "r"],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2" },
                { key: "n", value: "1" },
                { key: "o", value: "3" },
                { key: "r", value: "1" },
                { key: "t", value: "1" },
                { key: "w", value: "1" },
                { key: "z", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Digit 0: how many zeros fit?",
          body:
            "One `\"zero\"` needs one `z`, one `e`, one `r` and one `o`. With counts z 1, e 2, r 1, o 3 the scarcest letters allow only one copy: `min(1, 2, 1, 3) = 1`.\n\nThat minimum is computed *before* any decision - it is the most zeros we could possibly take.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: '"zero" letters in count',
              entries: [
                { key: "z", value: "1", state: "found" },
                { key: "e", value: "2", state: "active" },
                { key: "r", value: "1", state: "found" },
                { key: "o", value: "3", state: "active" },
              ],
            },
            {
              kind: "vars",
              label: "most zeros",
              items: [{ name: "min(z, e, r, o)", value: "min(1, 2, 1, 3) = 1", state: "found" }],
            },
          ],
        },
        {
          title: "Take one zero: subtract z e r o",
          body:
            "One copy of `zero` is consumed: `z` and `r` disappear, `e` and `o` each drop by one. `picked` becomes `[0]`, and the search recurses into digit `1`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count after −zero",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "n", value: "1" },
                { key: "o", value: "2", state: "active" },
                { key: "t", value: "1" },
                { key: "w", value: "1" },
              ],
            },
            { kind: "vars", label: "picked", items: [{ name: "digits", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "Digit 1: one fits once",
          body:
            "`\"one\"` needs `o`, `n` and `e`. The remaining counts are o 2, n 1, e 1, so the minimum is 1 - at most one `one` can be taken.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: '"one" letters in count',
              entries: [
                { key: "o", value: "2", state: "active" },
                { key: "n", value: "1", state: "found" },
                { key: "e", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              label: "most ones",
              items: [{ name: "min(o, n, e)", value: "min(2, 1, 1) = 1", state: "found" }],
            },
          ],
        },
        {
          title: "Take one one: subtract o n e",
          body:
            "`n` and `e` hit zero and `o` drops to 1. Only `o`, `t`, `w` remain - exactly the letters of `\"two\"`. `picked` is now `[0, 1]`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count after −one",
              entries: [
                { key: "o", value: "1", state: "active" },
                { key: "t", value: "1" },
                { key: "w", value: "1" },
              ],
            },
            { kind: "vars", label: "picked", items: [{ name: "digits", value: "[0, 1]", state: "new" }] },
          ],
        },
        {
          title: "Digit 2: two fits once",
          body:
            "`\"two\"` needs `t`, `w`, `o` - all exactly 1. `min(1, 1, 1) = 1`, so one more copy can be taken.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: '"two" letters in count',
              entries: [
                { key: "t", value: "1", state: "found" },
                { key: "w", value: "1", state: "found" },
                { key: "o", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              label: "most twos",
              items: [{ name: "min(t, w, o)", value: "min(1, 1, 1) = 1", state: "found" }],
            },
          ],
        },
        {
          title: "Take one two → letters empty",
          body:
            "Subtracting `t`, `w`, `o` empties the counter. Every letter of the input is now explained, and `picked` is `[0, 1, 2]`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "count after −two", entries: [], emptyHint: "all counts zero" },
            { kind: "vars", label: "picked", items: [{ name: "digits", value: "[0, 1, 2]", state: "new" }] },
          ],
        },
        {
          title: "Digits 3-9 have nothing left",
          body:
            "For every remaining digit the minimum is 0, so the loop only tries `times = 0` and the search walks straight to digit `10`.\n\nIf a choice had failed earlier, the undo line would add the letters back and try one fewer copy - that undo is what makes the search exhaustive.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "count", entries: [], emptyHint: "all counts zero" },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "3 … 9" },
                { name: "most", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Base case: return the digits",
          body:
            "At `digit == 10` the counter is empty, so `picked = [0, 1, 2]` is returned. Sorting and joining gives `\"012\"`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "picked",
              values: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"012"', sub: "digits sorted ascending" },
          ],
        },
      ],
    },
    {
      id: "unique-letter-order",
      name: "Unique-letter ordering",
      tagline: "Remove digits in an order where each one still owns a letter nobody else uses.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = Counter(s); digits = []",
        "order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9]",
        "marker = [z, o, w, t, u, f, x, s, g, n]   # marker[digit]",
        "for digit in order:",
        "    while count[marker[digit]] > 0:",
        "        digits.append(digit)",
        "        count -= Counter(WORDS[digit])",
        'return "".join(sorted digits)',
      ],
      code: `from collections import Counter

def original_digits(s):
    count = Counter(s)
    order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9]
    marker = ["z", "o", "w", "t", "u", "f", "x", "s", "g", "n"]
    words = "zero one two three four five six seven eight nine".split()
    digits = []
    for digit in order:
        while count[marker[digit]] > 0:
            digits.append(digit)
            count -= Counter(words[digit])
    return "".join(map(str, sorted(digits)))`,
      steps: [
        {
          title: "A letter that points at each digit",
          body:
            "Instead of searching, notice that some letters belong to very few words: `z` only appears in `zero`, `w` only in `two`, `u` only in `four`.\n\nCount the letters first, then use those marker letters to peel digits off one by one.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "w", "o", "z", "t", "n", "e", "o", "e", "r"],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2" },
                { key: "n", value: "1" },
                { key: "o", value: "3" },
                { key: "r", value: "1" },
                { key: "t", value: "1" },
                { key: "w", value: "1" },
                { key: "z", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pick an order where each marker is unique",
          body:
            "`z` is unique to 0 right away. `w` (2), `u` (4), `x` (6), `g` (8) are unique too. After those digits are gone, `o` only remains in `one`, then `t` only in `three`, `f` only in `five`, `s` only in `seven`, `n` only in `nine`.\n\nThe array shows the removal order; the label under each digit is its marker letter.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "removal order",
              values: [0, 2, 4, 6, 8, 1, 3, 5, 7, 9],
              indexLabels: ["z", "w", "u", "x", "g", "o", "t", "f", "s", "n"],
              caption: "each digit with the marker letter that is unique when its turn comes",
            },
          ],
        },
        {
          title: "0 first: z = 1 → one zero",
          body:
            "Check the marker for digit 0, which is `z`: the count is 1. Since `1 > 0`, exactly one `zero` must be in the answer.\n\nThe count is read *before* anything is removed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "z", value: "1", state: "found" },
                { key: "e", value: "2" },
                { key: "o", value: "3" },
                { key: "w", value: "1" },
                { key: "t", value: "1" },
                { key: "n", value: "1" },
                { key: "r", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "0" },
                { name: "marker", value: '"z"' },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Remove zero: subtract its letters",
          body:
            "Record `0` and subtract one `z`, `e`, `r`, `o`. Now `z` and `r` are gone, and `o` has 2 left.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count after −zero",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "o", value: "2", state: "active" },
                { key: "w", value: "1" },
                { key: "t", value: "1" },
                { key: "n", value: "1" },
              ],
            },
            { kind: "vars", label: "digits", items: [{ name: "found", value: "[0]", state: "new" }] },
          ],
        },
        {
          title: "2 next: w = 1 → one two",
          body:
            "The next marker is `w` for digit 2. The count is 1, so one `two` is present. `w` appears in no other word, so this reading is exact.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "w", value: "1", state: "found" },
                { key: "t", value: "1" },
                { key: "o", value: "2" },
                { key: "e", value: "1" },
                { key: "n", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "2" },
                { name: "marker", value: '"w"' },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Remove two: subtract t w o",
          body:
            "Subtracting `t`, `w`, `o` leaves only `e` and `n` - one each. `digits` is `[0, 2]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count after −two",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "n", value: "1", state: "active" },
                { key: "o", value: "1", state: "active" },
              ],
            },
            { kind: "vars", label: "digits", items: [{ name: "found", value: "[0, 2]", state: "new" }] },
          ],
        },
        {
          title: "4, 6, 8: u, x, g are all 0",
          body:
            "For digits 4, 6 and 8 the markers are `u`, `x`, `g` - every one has count 0, so the while loop never runs and nothing is removed.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "u", value: "0", state: "muted" },
                { key: "x", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
                { key: "e", value: "1" },
                { key: "n", value: "1" },
                { key: "o", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "skipped", value: "4, 6, 8" },
                { name: "removed", value: "nothing", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 next: o = 1 → one one",
          body:
            "Now the marker for digit 1 is `o`, and all earlier digits that contained `o` (0, 2, 4) have been removed. The remaining `o` count is 1, so one `one` is present.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "o", value: "1", state: "found" },
                { key: "e", value: "1" },
                { key: "n", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "1" },
                { name: "marker", value: '"o"' },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Remove one: subtract o n e",
          body:
            "Subtracting `o`, `n`, `e` empties the counter. `digits` is `[0, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "count after −one", entries: [], emptyHint: "all counts zero" },
            { kind: "vars", label: "digits", items: [{ name: "found", value: "[0, 2, 1]", state: "new" }] },
          ],
        },
        {
          title: "Rest are 0 → sort and join",
          body:
            "The markers `t`, `f`, `s`, `n` for digits 3, 5, 7, 9 are all 0 now, so nothing else is added. Sorting `[0, 2, 1]` gives `[0, 1, 2]`, joined as `\"012\"`.\n\nEach letter is counted once and each digit subtracted at most once per copy - O(n) time.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted digits",
              values: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"012"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "letter-equations",
      name: "Letter-count equations",
      tagline: "Each digit is a formula over the letter counts - solve the system directly.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "c = Counter(s)",
        "d = [0] * 10",
        "d[0], d[2], d[4] = c['z'], c['w'], c['u']",
        "d[6], d[8] = c['x'], c['g']",
        "d[3] = c['h'] - d[8]",
        "d[5] = c['f'] - d[4]",
        "d[7] = c['s'] - d[6]",
        "d[1] = c['o'] - d[0] - d[2] - d[4]",
        "d[9] = c['i'] - d[5] - d[6] - d[8]",
        'return "".join(str(i) * d[i] for i in range(10))',
      ],
      code: `from collections import Counter

def original_digits(s):
    c = Counter(s)
    d = [0] * 10
    d[0], d[2], d[4] = c['z'], c['w'], c['u']
    d[6], d[8] = c['x'], c['g']
    d[3] = c['h'] - d[8]
    d[5] = c['f'] - d[4]
    d[7] = c['s'] - d[6]
    d[1] = c['o'] - d[0] - d[2] - d[4]
    d[9] = c['i'] - d[5] - d[6] - d[8]
    return "".join(str(i) * d[i] for i in range(10))`,
      steps: [
        {
          title: "Every letter count is a small sum",
          body:
            "Look at `o`: it appears in `zero`, `one`, `two` and `four`, so `count('o') = d0 + d1 + d2 + d4` where `dN` is how many times digit N occurs. The same is true for every letter.\n\nThat is a system of 10 equations. Instead of guessing, solve it letter by letter.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "c = count of each letter",
              entries: [
                { key: "e", value: "2" },
                { key: "n", value: "1" },
                { key: "o", value: "3" },
                { key: "r", value: "1" },
                { key: "t", value: "1" },
                { key: "w", value: "1" },
                { key: "z", value: "1" },
                { key: "h", value: "0", state: "muted" },
                { key: "f", value: "0", state: "muted" },
                { key: "s", value: "0", state: "muted" },
                { key: "i", value: "0", state: "muted" },
                { key: "u", value: "0", state: "muted" },
                { key: "x", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", label: "unknowns", items: [{ name: "d", value: "[d0 … d9]" }] },
          ],
        },
        {
          title: "z, w, u set d[0], d[2], d[4]",
          body:
            "`z` is only in `zero`, `w` only in `two`, `u` only in `four` - three direct reads. The counts are z 1, w 1, u 0, so `d[0] = 1`, `d[2] = 1`, `d[4] = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "c",
              entries: [
                { key: "z", value: "1", state: "found" },
                { key: "w", value: "1", state: "found" },
                { key: "u", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              label: "d",
              items: [
                { name: "d[0]", value: "1", state: "found" },
                { name: "d[2]", value: "1", state: "found" },
                { name: "d[4]", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "x, g are 0 → d[6], d[8] = 0",
          body:
            "`x` belongs only to `six` and `g` only to `eight`. Both counts are 0, so there is no six and no eight.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "c",
              entries: [
                { key: "x", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              label: "d",
              items: [
                { name: "d[6]", value: "0", state: "muted" },
                { name: "d[8]", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "three: d[3] = h − d[8]",
          body:
            "`h` appears in `three` and `eight` only, so `c['h'] = d3 + d8` and therefore `d3 = c['h'] - d8`. Compute it: `0 - 0 = 0`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "c",
              entries: [
                { key: "h", value: "0", state: "muted" },
                { key: "g", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "d[3] = h − d[8]", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", label: "d", items: [{ name: "d[3]", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "five: d[5] = f − d[4]",
          body:
            "`f` appears in `four` and `five`, so `d5 = c['f'] - d4 = 0 - 0 = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "f", value: "0", state: "muted" }] },
            { kind: "calc", label: "d[5] = f − d[4]", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", label: "d", items: [{ name: "d[5]", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "seven: d[7] = s − d[6]",
          body:
            "`s` appears in `six` and `seven`, so `d7 = c['s'] - d6 = 0 - 0 = 0`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "s", value: "0", state: "muted" }] },
            { kind: "calc", label: "d[7] = s − d[6]", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", label: "d", items: [{ name: "d[7]", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "one: d[1] = o − d[0] − d[2] − d[4]",
          body:
            "`o` appears in `zero`, `one`, `two` and `four`, so `d1 = c['o'] - d0 - d2 - d4`. Compute: `3 - 1 - 1 - 0 = 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "o", value: "3", state: "found" }] },
            {
              kind: "calc",
              label: "d[1] = o − d[0] − d[2] − d[4]",
              left: "3",
              op: "−",
              right: "1 + 1 + 0",
              result: "1",
              verdict: "match",
              verdictText: "one 1",
            },
            { kind: "vars", label: "d", items: [{ name: "d[1]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "nine: d[9] = i − d[5] − d[6] − d[8]",
          body:
            "`i` appears in `five`, `six`, `eight` and `nine`, so `d9 = c['i'] - d5 - d6 - d8 = 0 - 0 - 0 - 0 = 0`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "i", value: "0", state: "muted" }] },
            {
              kind: "calc",
              label: "d[9] = i − d[5] − d[6] − d[8]",
              left: "0",
              op: "−",
              right: "0 + 0 + 0",
              result: "0",
            },
          ],
        },
        {
          title: "Assemble the answer",
          body:
            "All ten counts are known: `[1, 1, 1, 0, 0, 0, 0, 0, 0, 0]`. For each digit i, `str(i) * d[i]` repeats it, giving `\"012\"`.\n\nOne pass to count, ten constant-time formulas - O(n) time and O(1) extra space.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              label: "d",
              items: [
                { name: "0", value: "1", state: "found" },
                { name: "1", value: "1", state: "found" },
                { name: "2", value: "1", state: "found" },
                { name: "3..9", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '"012"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
