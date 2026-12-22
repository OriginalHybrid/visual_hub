import type { Lesson } from "../../lib/types";

export const designCompressedStringIterator: Lesson = {
  question: 604,
  statement:
    "Design an iterator over a run-length encoded string: each run is a letter followed by its positive digit count, like `\"L1e2t1C1o1d1e1\"`. Implement the `StringIterator` class with `next()` - return the next character, or `' '` when exhausted - and `hasNext()` - return whether characters remain.",
  example: {
    input: 'compressedString = "L1e2t1C1o1d1e1"',
    output: 'next() → "L", "e", "e", "t", "C", "o", "d", "e"; hasNext() → false',
    explanation: 'The runs spell "LeetCode": L×1, e×2, t×1, C×1, o×1, d×1, e×1.',
  },
  tags: ["String", "Design", "Iterator"],
  approaches: [
    {
      id: "decode-everything",
      name: "Decode everything first",
      tagline: "Expand the compressed string into a plain list of characters, then iterate with a single index.",
      time: "O(N) setup, O(1) per call",
      space: "O(N)",
      pseudocode: [
        "chars = []",
        "i = 0",
        "while i < len(s):",
        "    ch = s[i]; i += 1",
        "    num = 0",
        "    while i < len(s) and s[i].isdigit():",
        "        num = num * 10 + int(s[i]); i += 1",
        "    chars.extend(ch * num)",
        "pos = 0",
        'next(): return chars[pos] then pos += 1, or " " if exhausted',
        "hasNext(): return pos < len(chars)",
      ],
      code: `class StringIterator:
    def __init__(self, compressed):
        self.chars = []
        i = 0
        while i < len(compressed):
            ch = compressed[i]
            i += 1
            num = 0
            while i < len(compressed) and compressed[i].isdigit():
                num = num * 10 + int(compressed[i])
                i += 1
            self.chars.extend(ch * num)
        self.pos = 0
    def next(self):
        if not self.hasNext():
            return " "
        ch = self.chars[self.pos]
        self.pos += 1
        return ch
    def hasNext(self):
        return self.pos < len(self.chars)`,
      steps: [
        {
          title: "Decode while reading",
          body:
            "The simplest design: expand the compressed string into a plain list of characters once. After that `next()` is just `chars[pos]` followed by `pos += 1`.\n\nWalk the string with `i`: first a letter, then its digits. Start with an empty list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "compressed",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "chars", chars: true, values: [], caption: "nothing decoded yet" },
          ],
        },
        {
          title: "Run 'L1' → one 'L'",
          body:
            "`ch = 'L'`, then `i` moves to 1. The digit loop reads `'1'`: `num = 0 * 10 + 1 = 1`, and `i` moves to 2.\n\nRepeat the character `num` times: `'L' * 1 = 'L'`, appended to `chars`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "compressed",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "'L'", op: "×", right: "1", result: "'L'" },
            { kind: "array", label: "chars", chars: true, values: ["L"] },
          ],
        },
        {
          title: "Run 'e2' → two e's",
          body:
            "Next letter `'e'` at index 2, then digit `'2'`: `num = 2`. `'e' * 2` appends `e` twice - the duplicate that a naive iterator would lose.\n\n`chars = ['L', 'e', 'e']`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "compressed",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "'e'", op: "×", right: "2", result: "'ee'" },
            { kind: "array", label: "chars", chars: true, values: ["L", "e", "e"] },
          ],
        },
        {
          title: "The rest: 8 characters total",
          body:
            "The remaining runs `t1 C1 o1 d1 e1` append `t`, `C`, `o`, `d`, `e`. The final list is `LeetCode`, length 8, and `pos = 0`.\n\nFrom here the iterator is trivial - but we paid O(N) memory up front for a string we might never read fully.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "pos", value: "0" }, { name: "len(chars)", value: "8" }] },
          ],
        },
        {
          title: "next() → 'L'",
          body:
            "`hasNext()` is `0 < 8` → True, so read `chars[0]` and advance: `pos = 1`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "pos", value: "1", state: "active" }] },
          ],
        },
        {
          title: "next() → 'e'",
          body:
            "Read `chars[1] = 'e'`, `pos = 2`. The second `e` is already materialized in the list - no decoding logic is left at call time.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "vars", items: [{ name: "pos", value: "2", state: "active" }] },
          ],
        },
        {
          title: "After 8 nexts: hasNext() → False",
          body:
            "Eight calls consume the whole list: `pos = 8`, so `hasNext()` is `8 < 8` → False and `next()` returns `' '`.\n\nThe sequence was L, e, e, t, C, o, d, e - correct, at the price of storing all of it.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "pos", value: "8" }, { name: "hasNext()", value: "False" }] },
            { kind: "answer", label: "output", value: "LeetCode", sub: '8 characters · then " " forever' },
          ],
        },
      ],
    },
    {
      id: "runs-with-remaining",
      name: "Runs + remaining count",
      tagline: "Store each (letter, count) run once; hand out characters until the count hits 0, then load the next run.",
      time: "O(r) setup, O(1) per call",
      space: "O(r)",
      pseudocode: [
        "runs = all (letter, count) pairs",
        'index, remaining, ch = 0, 0, " "',
        "next():",
        '    if not hasNext(): return " "',
        "    if remaining == 0:",
        "        ch, count = runs[index]",
        "        remaining = int(count)",
        "        index += 1",
        "    remaining -= 1",
        "    return ch",
        "hasNext():",
        "    return index < len(runs) or remaining > 0",
      ],
      code: `import re

class StringIterator:
    def __init__(self, compressed):
        self.runs = re.findall(r"([A-Za-z])(\\d+)", compressed)
        self.index, self.remaining, self.ch = 0, 0, " "
    def next(self):
        if not self.hasNext():
            return " "
        if self.remaining == 0:
            self.ch, count = self.runs[self.index]
            self.remaining = int(count)
            self.index += 1
        self.remaining -= 1
        return self.ch
    def hasNext(self):
        return self.index < len(self.runs) or self.remaining > 0`,
      steps: [
        {
          title: "Split into runs",
          body:
            "`re.findall` turns the string into `(letter, count)` pairs - one entry per run: `L1 e2 t1 C1 o1 d1 e1`.\n\nState: `index` points at the next unloaded run, `remaining` counts characters left in the current one, `ch` is the current character.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: ["L1", "e2", "t1", "C1", "o1", "d1", "e1"],
              pointers: [{ name: "index", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "0" },
                { name: "remaining", value: "0" },
                { name: "ch", value: "' '" },
              ],
            },
          ],
        },
        {
          title: "next() #1: remaining 0 → load 'L1'",
          body:
            "`next()` first checks `hasNext()`: `index 0 < 7` → True. Then `remaining == 0` is True, so the next run is loaded: `ch = 'L'`, `remaining = 1`, `index = 1`.\n\nOnly now can a character be handed out.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: ["L1", "e2", "t1", "C1", "o1", "d1", "e1"],
              states: { 0: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "remaining", value: "1", state: "active" },
                { name: "ch", value: "'L'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Spend it: 1 - 1 = 0 → 'L'",
          body:
            "Decrement first: `remaining = 1 - 1 = 0`, then return `ch = 'L'`.\n\nAfter this call the run is used up, so the next call will load again.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "output", chars: true, values: ["L"], states: { 0: "found" } },
          ],
        },
        {
          title: "next() #2: load 'e2'",
          body:
            "`remaining` is 0 again → load run 1: `ch = 'e'`, `remaining = 2`, `index = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: ["L1", "e2", "t1", "C1", "o1", "d1", "e1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "2" },
                { name: "remaining", value: "2", state: "active" },
                { name: "ch", value: "'e'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Spend: 2 - 1 = 1 → 'e'",
          body:
            "`2 - 1 = 1` remains. Return `'e'` - and the count remembers there is one more of them.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "array", label: "output", chars: true, values: ["L", "e"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "next() #3: no load, 'e' again",
          body:
            "Check first: `remaining == 0` is `1 == 0` → False, so the load block is skipped - `index` and `ch` stay put. Then `1 - 1 = 0` and return `'e'`.\n\nThis second `e` comes from the count, not from a second stored character.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "remaining", op: "==", right: "0", result: "False" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "output", chars: true, values: ["L", "e", "e"], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "Drain the rest: t, C, o, d, e",
          body:
            "Runs 2 to 6 all have count 1, so each `next()` loads one run and immediately spends it. After eight calls: `index = 7`, `remaining = 0`, output `LeetCode`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: ["L1", "e2", "t1", "C1", "o1", "d1", "e1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "output",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
            },
            { kind: "vars", items: [{ name: "index", value: "7" }, { name: "remaining", value: "0" }] },
          ],
        },
        {
          title: "hasNext() → False",
          body:
            "`index < len(runs)` is `7 < 7` → False and `remaining > 0` is `0 > 0` → False, so the iterator is empty: `next()` would return `' '`.\n\nMemory is O(number of runs), not O(decoded length) - and each call is O(1).",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "index < 7", value: "False" },
                { name: "remaining > 0", value: "False" },
                { name: "hasNext()", value: "False", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "output",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
            },
            { kind: "answer", label: "output", value: "LeetCode", sub: "O(r) memory · O(1) per call" },
          ],
        },
      ],
    },
    {
      id: "on-demand-parse",
      name: "Parse on demand",
      tagline: "No runs list at all: keep an index into the compressed string and parse the next run only when the count hits 0.",
      time: "O(1) amortized per call",
      space: "O(1) extra",
      pseudocode: [
        's, pos, remaining, ch = compressed, 0, 0, " "',
        "next():",
        '    if not hasNext(): return " "',
        "    if remaining == 0:",
        "        ch = s[pos]; pos += 1",
        "        count = 0",
        "        while pos < len(s) and s[pos].isdigit():",
        "            count = count * 10 + int(s[pos]); pos += 1",
        "        remaining = count",
        "    remaining -= 1",
        "    return ch",
        "hasNext():",
        "    return pos < len(s) or remaining > 0",
      ],
      code: `class StringIterator:
    def __init__(self, compressed):
        self.s = compressed
        self.pos = 0
        self.remaining = 0
        self.ch = " "
    def next(self):
        if not self.hasNext():
            return " "
        if self.remaining == 0:
            self.ch = self.s[self.pos]
            self.pos += 1
            count = 0
            while self.pos < len(self.s) and self.s[self.pos].isdigit():
                count = count * 10 + int(self.s[self.pos])
                self.pos += 1
            self.remaining = count
        self.remaining -= 1
        return self.ch
    def hasNext(self):
        return self.pos < len(self.s) or self.remaining > 0`,
      steps: [
        {
          title: "No pre-parsing at all",
          body:
            "Keep the compressed string itself plus `pos` (where the next run starts), `remaining` (characters left in the current run) and `ch`.\n\nNothing is expanded until a character is actually asked for.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              pointers: [{ name: "pos", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "remaining", value: "0" },
                { name: "ch", value: "' '" },
              ],
            },
          ],
        },
        {
          title: "next(): read 'L', pos 0 → 1",
          body:
            "`hasNext()`: `pos 0 < 14` → True. Then `remaining == 0` → read the letter at `pos`: `ch = 'L'`, `pos = 1`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "1" }, { name: "ch", value: "'L'", state: "new" }] },
          ],
        },
        {
          title: "Parse the count: '1' → remaining = 1",
          body:
            "The digit loop starts at `pos = 1`: `count = 0 * 10 + 1 = 1`, and `pos` moves to 2. Store it: `remaining = 1`.\n\nThe `count * 10 + digit` formula is why a run like `a12` works too.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 1: "compare" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "remaining", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Spend: 1 - 1 = 0 → 'L'",
          body: "Decrement and return: `1 - 1 = 0`, output `'L'`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "output", chars: true, values: ["L"], states: { 0: "found" } },
          ],
        },
        {
          title: "next(): load 'e', pos 2 → 3",
          body:
            "`remaining` is 0 → `ch = s[2] = 'e'`, `pos = 3`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 2: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "3" }, { name: "ch", value: "'e'", state: "new" }] },
          ],
        },
        {
          title: "Parse '2': remaining = 2",
          body: "At `pos = 3` the digit `'2'` is read: `0 * 10 + 2 = 2`, `pos = 4`, `remaining = 2`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 3: "compare" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "remaining", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Spend: 2 - 1 = 1 → 'e'",
          body: "`2 - 1 = 1`, return `'e'`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "array", label: "output", chars: true, values: ["L", "e"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "next(): remaining 1 → no parse",
          body:
            "Check `remaining == 0`: `1 == 0` → False, so `pos` stays 4 - the run is reused. Decrement: `1 - 1 = 0`, return `'e'` again.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 2: "visited", 3: "visited" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "calc", left: "remaining", op: "==", right: "0", result: "False" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "output", chars: true, values: ["L", "e", "e"], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "Last run at pos 12, then hasNext() → False",
          body:
            "By the time `d` is spent, `pos = 12`. `next()` reads `'e'` at 12 and parses `'1'` at 13, so `pos = 14 = len(s)` and `remaining` goes 1 → 0.\n\n`hasNext()`: `14 < 14` is False and `0 > 0` is False → False; `next()` returns `' '`. Each character of `s` was read once - O(1) extra memory.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "1", "e", "2", "t", "1", "C", "1", "o", "1", "d", "1", "e", "1"],
              states: { 12: "visited", 13: "visited" },
            },
            { kind: "vars", items: [{ name: "pos", value: "14" }, { name: "remaining", value: "0" }, { name: "hasNext()", value: "False", state: "found" }] },
            {
              kind: "array",
              label: "output",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
            },
            { kind: "answer", label: "output", value: "LeetCode", sub: "O(1) extra space · O(1) amortized per call" },
          ],
        },
      ],
    },
  ],
};
