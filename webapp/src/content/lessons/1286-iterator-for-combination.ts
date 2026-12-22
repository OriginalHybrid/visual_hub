import type { Lesson } from "../../lib/types";

export const combinationIterator: Lesson = {
  question: 1286,
  statement:
    "Design a `CombinationIterator` over a sorted string of distinct `characters`: `next()` returns the next combination of length `combinationLength` in lexicographic order, and `hasNext()` tells whether another combination remains.",
  example: {
    input:
      'characters = "abc", combinationLength = 2 · calls: next, hasNext, next, hasNext, next, hasNext',
    output: '"ab", true, "ac", true, "bc", false',
    explanation: "C(3, 2) = 3 combinations of abc taken 2 at a time.",
  },
  tags: ["String", "Backtracking", "Design", "Iterator"],
  approaches: [
    {
      id: "precompute-all",
      name: "Precompute all combinations",
      tagline: "Build the whole list up front, then hand out entries by index.",
      time: "O(C(n, k) · k) build, O(k) per next",
      space: "O(C(n, k) · k)",
      pseudocode: [
        "combos = every k-length combination of characters, in order",
        "i = 0                      # index of the next one to hand out",
        "def next():",
        "    combo = combos[i]",
        "    i += 1",
        "    return combo",
        "def hasNext():",
        "    return i < len(combos)",
      ],
      code: `from itertools import combinations

class CombinationIterator:
    def __init__(self, characters, combinationLength):
        self.combos = ["".join(c) for c in combinations(characters, combinationLength)]
        self.i = 0

    def next(self):
        combo = self.combos[self.i]
        self.i += 1
        return combo

    def hasNext(self):
        return self.i < len(self.combos)`,
      steps: [
        {
          title: "Build the full list",
          body:
            "`combinations('abc', 2)` yields `('a','b')`, `('a','c')`, `('b','c')` - already in lexicographic order. Join each tuple into a string and keep them all.\n\nAfter that the iterator is trivial: only the index `i` matters.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
              caption: "all combinations, precomputed in order",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "2" },
                { name: "total", value: "C(3, 2) = 3" },
              ],
            },
          ],
        },
        {
          title: "hasNext: 0 < 3 → true",
          body:
            "`hasNext()` only compares the pointer with the list length - nothing is consumed yet.\n\nWith `i = 0` and 3 stored combinations, there is definitely one to return.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "hasNext",
              left: "0",
              op: "<",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "one combination remains",
            },
          ],
        },
        {
          title: "next → ab",
          body:
            "`next()` reads `combos[0]`, which is `ab`, then increments `i` to 1 and returns the string.\n\nThe chip records both facts: what came back and where `i` lands afterwards.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "ab", state: "found" },
                { name: "i after", value: "1" },
              ],
            },
          ],
        },
        {
          title: "next → ac",
          body:
            "`hasNext()` was true again (`1 < 3`), so `next()` reads `combos[1] = ac` and moves `i` to 2.\n\nThe first entry is muted: it will never be returned again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "ac", state: "found" },
                { name: "i after", value: "2" },
              ],
            },
          ],
        },
        {
          title: "next → bc",
          body:
            "One more time: `2 < 3` is true, so `next()` returns `combos[2] = bc` and sets `i = 3`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "bc", state: "found" },
                { name: "i after", value: "3" },
              ],
            },
          ],
        },
        {
          title: "hasNext: 3 < 3 → false",
          body:
            "The pointer has walked past the end: `3 < 3` is False, so `hasNext()` reports that the iterator is exhausted.\n\nNothing else is stored - the entire answer was materialized in the constructor.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "combos",
              values: ["ab", "ac", "bc"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              label: "hasNext",
              left: "3",
              op: "<",
              right: "3",
              result: "False",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "len(combos)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "All calls done",
          body:
            "The call sequence returned `ab`, `ac`, `bc`, with `hasNext()` giving true, true, false along the way.\n\nSimple and fast per call, but every combination exists in memory at once - for large `n` and `k` that list is huge.",
          visual: [
            {
              kind: "answer",
              label: "returned in order",
              value: '"ab" → "ac" → "bc"',
              sub: "then hasNext() = false · O(C(n,k) · k) memory",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-generator",
      name: "Lazy DFS generator",
      tagline: "Yield combinations from a recursive generator and keep one value in a lookahead buffer.",
      time: "O(k) per next",
      space: "O(k) recursion",
      pseudocode: [
        "gen = DFS generator over (chars, k)",
        "nxt = first value of gen      # lookahead buffer",
        "def next():",
        "    combo = nxt",
        "    nxt = next value of gen   # refill",
        "    return combo",
        "def hasNext():",
        "    return nxt is not None",
      ],
      code: `class CombinationIterator:
    def __init__(self, characters, combinationLength):
        self.gen = self._generate(characters, combinationLength)
        self.nxt = next(self.gen, None)

    def _generate(self, chars, k):
        if k == 0:
            yield ""
            return
        for i in range(len(chars) - k + 1):
            for tail in self._generate(chars[i + 1:], k - 1):
                yield chars[i] + tail

    def next(self):
        combo = self.nxt
        self.nxt = next(self.gen, None)
        return combo

    def hasNext(self):
        return self.nxt is not None`,
      steps: [
        {
          title: "Prime the lookahead",
          body:
            "The generator picks a first character, then recurses on the suffix for `k - 1` more - so every yielded string is a valid combination, in lexicographic order.\n\nA generator produces values one at a time and then pauses. We pull exactly one value into `nxt` so `hasNext()` can inspect it without consuming it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "generator stack at the first yield",
              frames: [
                { name: "_generate", args: "chars='abc' · k=2", state: "active" },
                { name: "_generate", args: "chars='bc' · k=1", state: "waiting" },
                { name: "_generate", args: "chars='c' · k=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "ab", state: "found" },
                { name: "returned", value: "-" },
              ],
            },
          ],
        },
        {
          title: "hasNext → true",
          body:
            "The buffer holds `ab`, which is not `None`, so another combination exists. `hasNext()` never touches the generator - it only inspects the buffer.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              left: "ab",
              op: "is not",
              right: "None",
              result: "True",
              verdict: "match",
              verdictText: "buffer is full",
            },
          ],
        },
        {
          title: "next → ab, refill ac",
          body:
            "`next()` hands back the buffered `ab`, then immediately resumes the generator to refill the buffer: the middle call moves to its next character and the outer call yields `a` + `c` = `ac`.\n\nAfter every `next()` the buffer is ready again - that is what keeps `hasNext()` O(1).",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "ab", state: "found" },
                { name: "nxt", value: "ac", state: "new" },
              ],
            },
          ],
        },
        {
          title: "next → ac, refill bc",
          body:
            "The suffix generator for 'bc' is exhausted after `ac`, so the outer call advances to its second starting character: `b`, then the suffix yields `c` → `bc`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "muted", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "ac", state: "found" },
                { name: "nxt", value: "bc", state: "new" },
              ],
            },
          ],
        },
        {
          title: "next → bc, refill None",
          body:
            "`next()` returns `bc` and the refill resumes the generator one last time. Every loop is finished, so the generator ends and `next(gen, None)` returns the default `None`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "muted", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "returned", value: "bc", state: "found" },
                { name: "nxt", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "hasNext → false",
          body:
            "The buffer is `None`: no combination is left. `hasNext()` correctly returns False and the iterator stops.\n\nEach value is produced once, lazily - only `k` characters of recursion state exist at any moment.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              left: "None",
              op: "is not",
              right: "None",
              result: "False",
            },
            {
              kind: "answer",
              label: "returned in order",
              value: '"ab" → "ac" → "bc"',
              sub: "then hasNext() = false · O(k) space",
            },
          ],
        },
      ],
    },
    {
      id: "index-vector",
      name: "Index vector (odometer)",
      tagline: "Track k positions into the string and roll them forward like an odometer. No precomputation.",
      time: "O(k) per next",
      space: "O(k)",
      pseudocode: [
        "idx = [0, 1, ..., k-1]        # positions into characters",
        "done = False",
        "def next():",
        "    combo = ''.join(characters[i] for i in idx)",
        "    i = k - 1",
        "    while i >= 0 and idx[i] == n - k + i:",
        "        i -= 1",
        "    if i < 0: done = True",
        "    else:",
        "        idx[i] += 1",
        "        for j in i+1 .. k-1: idx[j] = idx[j-1] + 1",
        "    return combo",
        "def hasNext():",
        "    return not done",
      ],
      code: `class CombinationIterator:
    def __init__(self, characters, combinationLength):
        self.chars = characters
        self.k = combinationLength
        self.idx = list(range(combinationLength))
        self.done = False

    def next(self):
        combo = "".join(self.chars[i] for i in self.idx)
        i = self.k - 1
        while i >= 0 and self.idx[i] == len(self.chars) - self.k + i:
            i -= 1
        if i < 0:
            self.done = True
        else:
            self.idx[i] += 1
            for j in range(i + 1, self.k):
                self.idx[j] = self.idx[j - 1] + 1
        return combo

    def hasNext(self):
        return not self.done`,
      steps: [
        {
          title: "Start: idx = [0, 1]",
          body:
            "`idx` holds `k` positions into `characters`, always increasing: `[0, 1]` means the first combination is `characters[0] + characters[1] = ab`.\n\n`done` stays False until the odometer has no position left to grow.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "idx[0]", index: 0 },
                { name: "idx[1]", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "done", value: "False" },
              ],
            },
          ],
        },
        {
          title: "next(): read → ab",
          body:
            "Join the characters at the stored positions: `characters[0] + characters[1] = ab`.\n\nThen the odometer must advance before the next call.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "idx[0]", index: 0 },
                { name: "idx[1]", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "combo", value: "ab", state: "found" }],
            },
          ],
        },
        {
          title: "Position 1 ceiling: 3 − 2 + 1 = 2",
          body:
            "How large can `idx[i]` get? It must leave room for the `k - i - 1` positions after it, so the ceiling is `n - k + i`. For `i = 1`: `3 - 2 + 1 = 2`.\n\nCompute the ceiling first - the next step compares against it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "ceiling at i = 1",
              left: "n − k + i",
              op: "=",
              right: "3 − 2 + 1",
              result: "2",
            },
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "1 < 2 → idx[1] = 2",
          body:
            "`idx[1] = 1` is below the ceiling 2, so the rightmost position can grow: increment it. `idx` becomes `[0, 2]` and the next combination will read `a` and `c`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 2: "active" },
              pointers: [
                { name: "idx[0]", index: 0 },
                { name: "idx[1]", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "idx", value: "[0, 2]", state: "new" }],
            },
          ],
        },
        {
          title: "next(): read → ac",
          body:
            "`characters[0] + characters[2] = ac`. The odometer is asked to advance again.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 2: "found" },
              pointers: [
                { name: "idx[0]", index: 0 },
                { name: "idx[1]", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "combo", value: "ac", state: "found" }],
            },
          ],
        },
        {
          title: "2 = 2 → carry left",
          body:
            "Position 1 sits exactly on its ceiling, so the while loop decrements `i` to 0 - the carry, like a digit 9 rolling over to 0.\n\nPosition 0 has ceiling `3 - 2 + 0 = 1`, and `idx[0] = 0` is below it, so the loop stops there.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "position 1 check",
              left: "idx[1]",
              op: "=",
              right: "max = 2",
              result: "2 = 2",
              verdict: "match",
              verdictText: "maxed → i = 0",
            },
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Grow to [1, 2]",
          body:
            "`idx[0]` increments `0 → 1`, then the reset loop refills the positions after it: `idx[1] = idx[0] + 1 = 2`.\n\nThe odometer now reads `[1, 2]` - the final combination.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 1: "active", 2: "found" },
              pointers: [
                { name: "idx[0]", index: 1 },
                { name: "idx[1]", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "idx", value: "[1, 2]", state: "new" }],
            },
          ],
        },
        {
          title: "next(): read → bc",
          body: "`characters[1] + characters[2] = bc`. After returning it, the odometer runs out of room.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "idx[0]", index: 1 },
                { name: "idx[1]", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "combo", value: "bc", state: "found" }],
            },
          ],
        },
        {
          title: "Both maxed → done = True",
          body:
            "The carry walks over position 1 (`2 = 2`) and position 0 (`1 = 1`), so `i` reaches -1. With no position left to grow, `done` becomes True.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "characters",
              values: ["a", "b", "c"],
              chars: true,
              states: { 1: "out", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "−1", state: "active" },
                { name: "done", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hasNext → False",
          body:
            "`hasNext()` is simply `not done`, so it reports False. The iterator produced exactly the 3 combinations and stored only `k` integers.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "done", value: "True" },
                { name: "hasNext", value: "False", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "returned in order",
              value: '"ab" → "ac" → "bc"',
              sub: "then hasNext() = false · O(k) space",
            },
          ],
        },
      ],
    },
  ],
};
